import { useState, useRef, useEffect } from 'react';
import { shuffle, choice, sample, draw, pick } from './utils.js';

/** The board hex grid uses the following coordinate scheme:
  * - even columns have only even rows
  * - odd columns have only odd rows
  *
  * Therefore, a coordinate (X,Y) is valid only is X % 2 == Y % 2.
  *
  * The adjacent coordinates of (X,Y) are:
  *     (X, Y ± 2)
  *     (X ± 1, Y ± 1)
  *
  * The number of cells in a X by Y hex grid is:
  *     ceil(X * Y / 2)
  */

const BOARD_DIMENSION = {
  A: [9, 5],
  B: [7, 7],
};


export function positionObjToStr({row, column}) {
  return `${row},${column}`;
}

export function positionStrToObj(position) {
  const parts = position.split(',');
  if (parts.length !== 2) throw new Error(`invalid position: ${position}`);
  return {row: parseInt(parts[0]), column: parseInt(parts[1])};
}


export class Game {

  constructor(assets, data) {
    this.assets = assets;
    this.data = data;
  }

  exportData() {
    return structuredClone(this.data);
  }

  get state() {
    return this.data?.state;
  }

  get player() {
    return this.data?.players?.[this.data?.currentplayer];
  }

  iterateGrid(method) {
    for (let column = 0; column < this.columns; column++) {
      for (let row = column % 2; row < this.rows; row += 2) {
        let position = {row: row, column: column};
        let coord = positionObjToStr(position);
        method(position, coord);
      }
    }
  }

  newGame() {
    this.data = {};
    this.data.board = 'A';

    this.data.pouch = Object.entries(this.assets.tiles).reduce(
      (obj, [key, tile]) => ({...obj, [key]: tile.count}), {});
    this.data.tilespaces = [];
    for (let i = 0; i < 5; i++) {
      this.fillTileSpace(i);
    }

    this.data.drawpile = Object.keys(this.assets.cards);
    this.data.cardspaces = draw(this.data.drawpile, 5);

    this.data.numberplayers = 1;
    this.data.players = [];
    for (let i = 0; i < this.data.numberplayers; i++) {
      this.data.players.push({board: this.createBoard(), cards: []});
    }
    this.data.currentplayer = 0;

    this.resetState();
  }

  resetState() {
    this.data.state = {
      tileschosen: null,
      cardchosen: null,
      tiles: [],
      activetile: null,
      actions: [],
    };
  }

  drawTile() {
    const available = Object.values(this.data.pouch).reduce((a, v) => a + v, 0);
    if (!available) throw new Error('no tile available to draw');

    let index = Math.floor(Math.random() * available);
    for (const [tile, count] of Object.entries(this.data.pouch)) {
      if (index < count) {
        this.data.pouch[tile]--;
        return tile;
      }
      index -= count;
    }
    throw new Error('no tile has been drawn');
  }

  fillTileSpace(index) {
    if (index < 0 || index >= 5) throw new Error('invalid tilespace index');
    if (this.data.tilespaces[index]?.length) {
      throw new Error('tilespace is not empty');
    }

    this.data.tilespaces[index] = [];
    for (let i = 0; i < 3; i++) {
      this.data.tilespaces[index].push(this.drawTile());
    }
  }

  get rows() {
    if (!(this.data.board in BOARD_DIMENSION)) {
      throw new Error('board is not defined');
    }
    return BOARD_DIMENSION[this.data.board][0];
  }

  get columns() {
    if (!(this.data.board in BOARD_DIMENSION)) {
      throw new Error('board is not defined');
    }
    return BOARD_DIMENSION[this.data.board][1];
  }

  createBoard() {
    const board = {tiles: {}, animals: []};
    this.iterateGrid((pos, coord) => board.tiles[coord] = []);
    return board;
  }

  undo() {
    if (!this.state.actions.length) throw new Error('action stack is empty');

    const last = this.state.actions.pop();
    for (const [key, value] of Object.entries(last)) {
      switch (key) {
        case 'cardspace':
          const [card, cardIndex] = value;
          this.state.cardchosen = null;
          this.player.cards.pop();
          this.data.cardspaces[cardIndex] = card;
          break;

        case 'tilespace':
          const [tiles, tileIndex] = value;
          this.state.tileschosen = null;
          this.state.tiles = [];
          this.data.tilespaces[tileIndex] = tiles;
          this.state.activetile = null;
          break;

        case 'board':
          this.state.tiles[value.activetile.index] = value.activetile.tile;
          this.state.activetile = null;
          this.player.board.tiles[value.coord].pop();
          break;
      }
    }
  }

  selectCardSpace(card) {
    let index = this.data.cardspaces.indexOf(card);
    if (index < 0) throw new Error(`invalid card: ${card}`);
    if (this.state.cardchosen) throw new Error('player already got a card');
    if (this.player.cards.length >= 4) throw new Error('player has 4 cards');

    this.state.actions.push({cardspace: [card, index]});
    this.state.cardchosen = card;
    this.player.cards.push(card);
    this.data.cardspaces[index] = null;
  }

  selectTileSpace(index) {
    let tiles = this.data.tilespaces[index];
    if (!tiles?.length) throw new Error(`invalid tile space: ${index}`);
    if (this.state.tileschosen) throw new Error('player already got tiles');

    this.state.actions.push({tilespace: [tiles, index]});
    this.state.tileschosen = tiles;
    this.state.tiles = [...tiles];
    this.data.tilespaces[index] = [];
  }

  selectActiveTile(index) {
    if (this.state.activetile) this.state.activetile = null;
    else {
      let tile = this.state.tiles?.[index];
      if (!tile) throw new Error(`invalid tile: ${index}`);
      this.state.activetile = {tile: tile, index: index};
    }
  }

  validateTilePosition(board, tile, position) {
    const coord = typeof position === 'string' ? position :
      positionObjToStr(position);

    const stack = board.tiles[coord];
    if (!stack) return false;
    if (board.animals.includes(coord)) return false;
    if (stack.length === 0) return true;

    if (tile === 'water' || tile === 'field') return false;
    if (tile === 'building') {
      return stack.length === 1 &&
          ['building', 'mountain', 'wood'].includes(stack[0]);
    }
    if (tile === 'mountain') {
      return stack.length <= 2 && stack.every(t => t === tile);
    }
    if (tile === 'wood') return stack.length === 1 && stack[0] === tile;
    if (tile === 'tree') {
      return stack.length <= 2 && stack.every(t => t === 'wood');
    }
    return false;
  }

  placeTile(position) {
    const coord = positionObjToStr(position);
    const board = this.player.board;
    if (!this.state.activetile) throw new Error('no tile is selected');
    if (!(coord in board.tiles)) throw new Error(`invalid position: ${coord}`);

    if (!this.validateTilePosition(board, this.state.activetile.tile, coord)) {
      return false;
    }

    this.state.actions.push({
      board: {activetile: this.state.activetile, coord: coord},
    });
    this.state.tiles[this.state.activetile.index] = null;
    board.tiles[coord].push(this.state.activetile.tile);
    this.state.activetile = null;
    return true;
  }

  isTurnFinished() {
    return this.state.tileschosen && this.state.tiles.every(t => t === null);
  }

  nextTurn() {
    if (!this.isTurnFinished()) throw new Error('turn has not finished yet');

    for (const [index, card] of this.data.cardspaces.entries()) {
      if (!card) this.data.cardspaces[index] = pick(this.data.drawpile);
    }

    for (const [index, tiles] of this.data.tilespaces.entries()) {
      if (!tiles || !tiles.length) this.fillTileSpace(index);
    }

    this.data.currentplayer = (this.data.currentplayer + 1) %
      this.data.numberplayers;

    this.resetState();
  }

  matchPattern(pattern, board, previous) {
    const matches = previous || new Set();

    this.iterateGrid((pos, coord) => {
      let drow = pos.row - pattern.animal.row;
      let dcolumn = pos.column - pattern.animal.column;

      if (board.animals.includes(coord)) return;
      if (matches.has(coord)) return;

      for (const [coord, {tile, height}] of Object.entries(pattern.tiles)) {
        const ppos = positionStrToObj(coord);
        const pcoord = positionObjToStr({
          row: ppos.row + drow,
          column: ppos.column + dcolumn,
        });

        if (!(pcoord in board.tiles)) return;
        const stack = board.tiles[pcoord];

        if (stack.length - 1 !== height || stack.at(-1) !== tile) return;
      }

      matches.add(coord);
    });

    return matches;
  }

  /** Let O be the origin, and (R,C) the hex coordinate of a hex in relation
    * to O. The new coordinate after 60º clockwise rotation is:
    *   ( 1/2·R + 3/2·C,  -1/2·R + 1/2·C )
    */
  rotatePattern(pattern) {
    const rotation = {tiles: {}, animal: pattern.animal};
    const center = pattern.animal;

    for (const [coord, piece] of Object.entries(pattern.tiles)) {
      const pos = positionStrToObj(coord);
      let drow = pos.row - center.row;
      let dcolumn = pos.column - center.column;

      const rcoord = positionObjToStr({
        row: center.row + ((drow + 3 * dcolumn) >> 1),
        column: center.column + ((-drow + dcolumn) >> 1),
      });
      rotation.tiles[rcoord] = piece;
    }
    return rotation;
  }

  stringifyPatternTiles(pattern) {
    const tiles = Object.entries(pattern.tiles).map(
      ([coord, {tile, height}]) => `${coord}-${tile}-${height}`);
    return tiles.sort().join(':');
  }

  matchCard(card, board) {
    const cardcontent = this.assets.cards[card];

    let pattern = {tiles: {}, animal: cardcontent.animal};
    for (const hex of cardcontent.grid) {
      const coord = positionObjToStr(hex);
      pattern.tiles[coord] = {tile: hex.tile, height: hex.height};
    }

    let matches = new Set();
    let processed = new Set();

    for (let r = 0; r < 6; r++) {
      if (r) pattern = this.rotatePattern(pattern);

      const hash = this.stringifyPatternTiles(pattern);
      if (processed.has(hash)) continue;
      processed.add(hash);

      matches = this.matchPattern(pattern, board, matches);
    }

    return matches;
  }

  hasCardAnyMatch(card, board) {
    const matches = this.matchCard(card, board);
    console.log('card matches', card, matches);
    return matches && matches.size > 0;
  }
}
