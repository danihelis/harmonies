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

  get soloMode() {
    return this.data?.numberplayers === 1;
  }

  get spaceSize() {
    return this.soloMode ? 3 : 5;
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
    this.data.round = 1;

    this.data.numberplayers = 1;
    this.data.players = [];
    for (let i = 0; i < this.data.numberplayers; i++) {
      this.data.players.push({
        board: this.createBoard(),
        cards: [],
        animals: {},
      });
    }
    this.data.currentplayer = 0;

    this.data.pouch = Object.entries(this.assets.tiles).reduce(
      (obj, [key, tile]) => ({...obj, [key]: tile.count}), {});
    this.data.tilespaces = [];
    for (let i = 0; i < this.spaceSize; i++) {
      this.fillTileSpace(i);
    }

    this.data.drawpile = Object.keys(this.assets.cards);
    this.data.cardspaces = draw(this.data.drawpile, this.spaceSize);

    this.resetState();
  }

  resetState() {
    this.data.state = {
      tileschosen: null,
      cardchosen: null,
      cardremoved: null,
      tiles: [],
      activetile: null,
      activecard: null,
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
    if (index < 0 || index >= this.spaceSize) {
      throw new Error('invalid tilespace index');
    }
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

        case 'cardremoved':
          this.state.cardremoved = null;
          this.data.cardspaces[value.index] = value.card;
          break;

        case 'tilespace':
          const [tiles, tileIndex] = value;
          this.state.tileschosen = null;
          this.state.tiles = [];
          this.data.tilespaces[tileIndex] = tiles;
          break;

        case 'board':
          this.state.tiles[value.activetile.index] = value.activetile.tile;
          this.player.board.tiles[value.coord].pop();
          break;

        case 'animal':
          this.player.board.animals.pop();
          this.player.animals[value.card]--;
          if (!this.player.cards.includes(value.card)) {
            this.player.cards.splice(value.index, 0, value.card);
          }
          break;
      }
    }

    this.state.activetile = null;
    this.state.activecard = null;
  }

  selectCardSpace(card) {
    let index = this.data.cardspaces.indexOf(card);
    if (index < 0) throw new Error(`invalid card: ${card}`);
    if (this.state.cardchosen) throw new Error('player already got a card');
    if (this.state.cardremoved) throw new Error('player has removed a card');
    if (this.player.cards.length >= 4) throw new Error('player has 4 cards');

    this.state.actions.push({cardspace: [card, index]});
    this.state.cardchosen = card;
    this.player.cards.push(card);
    this.data.cardspaces[index] = null;
  }

  removeCard(card) {
    let index = this.data.cardspaces.indexOf(card);
    if (index < 0) throw new Error(`invalid card: ${card}`);
    if (!this.soloMode) throw new Error('can only remove in solo mode');
    if (this.state.cardchosen) throw new Error('player already got a card');
    if (this.state.cardremoved) throw new Error('a card was already removed');
    if (this.player.cards.length >= 4) throw new Error('player has 4 cards');

    this.state.actions.push({cardremoved: {card: card, index: index}});
    this.state.cardremoved = card;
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
    if (this.state.activecard) throw new Error('cannot select while card is active');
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

    if (this.soloMode) {
      this.data.tilespaces = this.data.tilespaces.map(() => null);
    }

    for (const [index, tiles] of this.data.tilespaces.entries()) {
      if (!tiles || !tiles.length) this.fillTileSpace(index);
    }

    this.data.currentplayer = (this.data.currentplayer + 1) %
      this.data.numberplayers;
    if (this.data.currentplayer === 0) this.data.round++;

    this.resetState();
  }

  doesPatternMatchAt(pattern, board, position, coord) {
    coord = coord || positionObjToStr(position);
    if (board.animals.includes(coord)) return false;

    const drow = position.row - pattern.animal.row;
    const dcolumn = position.column - pattern.animal.column;

    for (const [coord, {tile, height}] of Object.entries(pattern.tiles)) {
      const ppos = positionStrToObj(coord);
      const pcoord = positionObjToStr({
        row: ppos.row + drow,
        column: ppos.column + dcolumn,
      });

      if (!(pcoord in board.tiles)) return false;
      const stack = board.tiles[pcoord];

      if (stack.length - 1 !== height || stack.at(-1) !== tile) return false;
    }
    return true;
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

  createPatternFromCard(card) {
    const cardcontent = this.assets.cards[card];
    const pattern = {tiles: {}, animal: cardcontent.animal};
    for (const hex of cardcontent.grid) {
      const coord = positionObjToStr(hex);
      pattern.tiles[coord] = {tile: hex.tile, height: hex.height};
    }
    return pattern;
  }

  stringifyPatternTiles(pattern) {
    const tiles = Object.entries(pattern.tiles).map(
      ([coord, {tile, height}]) => `${coord}-${tile}-${height}`);
    return tiles.sort().join(':');
  }

  doesCardMatchAt(card, board, position) {
    let pattern = this.createPatternFromCard(card);
    const rotations = new Set();

    for (let r = 0; r < 6; r++) {
      if (r) pattern = this.rotatePattern(pattern);

      const hash = this.stringifyPatternTiles(pattern);
      if (rotations.has(hash)) continue;
      rotations.add(hash);

      if (this.doesPatternMatchAt(pattern, board, position)) return true;
    }
    return false;
  }

  findCardMatches(card, board) {
    let pattern = this.createPatternFromCard(card);
    const rotations = new Set();
    const matches = new Set();

    for (let r = 0; r < 6; r++) {
      if (r) pattern = this.rotatePattern(pattern);

      const hash = this.stringifyPatternTiles(pattern);
      if (rotations.has(hash)) continue;
      rotations.add(hash);

      this.iterateGrid((pos, coord) => {
        if (matches.has(coord)) return;
        if (this.doesPatternMatchAt(pattern, board, position, coord)) {
          matches.add(coord);
        }
      });
    }
    return matches;
  }

  hasCardAnyMatch(card, board) {
    const matches = this.findCardMatches(card, board);
    return matches?.size > 0;
  }

  selectActiveCard(card) {
    if (this.state.activetile) throw new Error('cannot select while tile is active');
    if (!this.player.cards.includes(card)) throw new Error(`invalid card: ${card}`);
    if (this.getAnimalsAvailable(card) <= 0) throw new Error('no animals available');

    this.state.activecard = this.state.activecard ? null : card;
  }

  placeAnimal(position) {
    const coord = positionObjToStr(position);
    const board = this.player.board;
    const card = this.state.activecard;
    if (!card) throw new Error('no card is selected');
    if (!(coord in board.tiles)) throw new Error(`invalid position: ${coord}`);

    if (!this.doesCardMatchAt(card, board, position)) return false;

    const index = this.player.cards.indexOf(card);
    this.state.actions.push({animal: {card: card, coord: coord, index: index}});
    board.animals.push(coord);
    this.player.animals[card] = (this.player.animals[card] ?? 0) + 1;
    this.state.activecard = null;

    if (!this.getAnimalsAvailable(card)) this.player.cards.splice(index, 1);
    return true;
  }

  getAnimalsAvailable(card) {
    if (!this.player.cards.includes(card)) throw new Error(`not a player card: ${card}`);
    return this.assets.cards[card].points.length -
        (this.player.animals[card] ?? 0);
  }

  findConnectedTiles(tile, board) {
    const tilesets = new Map();
    this.iterateGrid((pos, coord) => {
      let stack = board.tiles[coord];
      if (stack && stack.at(-1) === tile) {
        tilesets.set(coord, {pos: pos, set: coord});
      }
    });

    function getSet(coord) {
      const tile = tilesets.get(coord);
      if (!tile) throw new Error(`invalid coord: ${coord}`);
      if (tile.set !== coord) {
        tile.set = getSet(tile.set);
      }
      return tile.set;
    }

    function joinSets(coord1, coord2) {
      const tile = tilesets.get(getSet(coord1))
      tile.set = getSet(coord2);
    }

    const deltas = [
      {drow: -1, dcolumn: 1},
      {drow: 1, dcolumn: 1},
      {drow: 2, dcolumn: 0},
    ];
    tilesets.forEach(({pos}, coord) => {
      for (const {drow, dcolumn} of deltas) {
        const ncoord = positionObjToStr({
          row: pos.row + drow,
          column: pos.column + dcolumn,
        });
        if (tilesets.has(ncoord)) joinSets(coord, ncoord);
      }
    });

    const sets = {};
    tilesets.forEach(({pos}, coord) => {
      const set = getSet(coord);
      if (!(set in sets)) sets[set] = [];
      sets[set].push({...pos, coord: coord});
    });
    return Object.values(sets);
  }

  getTreeScore(board) {
    const values = {1: 1, 2: 3, 3: 7};
    let points = 0;
    this.iterateGrid((pos, coord) => {
      let stack = board.tiles[coord];
      if (stack && stack.at(-1) === 'tree') points += values[stack.length] ?? 0;
    });
    return points;
  }

  getMountainScore(board) {
    const values = {1: 1, 2: 3, 3: 7};
    const groups = this.findConnectedTiles('mountain', board);
    let points = 0;
    groups.forEach(group => {
      if (group.length <= 1) return;
      group.forEach(({coord}) => {
        const stack = board.tiles[coord];
        points += values[stack.length] ?? 0;
      });
    });
    return points;
  }

  getFieldScore(board) {
    const groups = this.findConnectedTiles('field', board);
    return groups.reduce(
      (points, group) => points + (group.length >= 2 ? 5 : 0),
      0,
    );
  }

  getBuildingScore(board) {
    const deltas = [
      {drow: -1, dcolumn: 1},
      {drow: 1, dcolumn: 1},
      {drow: 2, dcolumn: 0},
      {drow: -1, dcolumn: -1},
      {drow: 1, dcolumn: -1},
      {drow: -2, dcolumn: 0},
    ];
    let points = 0;

    this.iterateGrid((pos, coord) => {
      let stack = board.tiles[coord];
      if (stack && stack.length === 2 && stack[1] === 'building') {
        const neighbours = new Set();

        for (const {drow, dcolumn} of deltas) {
          const ncoord = positionObjToStr({
            row: pos.row + drow,
            column: pos.column + dcolumn,
          });
          let tile = board.tiles[ncoord]?.at(-1);
          if (tile) neighbours.add(tile);
        }

        if (neighbours.size >= 3) points += 5;
      }
    });
    return points;
  }

  getWaterScore(board) {
    const deltas = [
      {drow: -1, dcolumn: 1},
      {drow: 1, dcolumn: 1},
      {drow: 2, dcolumn: 0},
      {drow: -1, dcolumn: -1},
      {drow: 1, dcolumn: -1},
      {drow: -2, dcolumn: 0},
    ];

    function getLongestDistances(vertices) {
      const distance = {};

      vertices.forEach(v => {
        const pos = positionStrToObj(v);
        const edges = new Set();

        for (const {drow, dcolumn} of deltas) {
          const ncoord = positionObjToStr({
            row: pos.row + drow,
            column: pos.column + dcolumn,
          });
          if (vertices.includes(ncoord)) edges.add(ncoord);
        }

        distance[v] = {};
        vertices.forEach(u => {
          distance[v][u] = u === v ? 0 : edges.has(u) ? 1 : Infinity;
        });
      });

      for (const k of vertices) {
        for (const v of vertices) {
          const dkv = distance[v][k];
          for (const u of vertices) {
            const dku = distance[k][u];
            distance[v][u] = Math.min(dkv + dku, distance[v][u]);
          }
        }
      }

      return Object.values(distance).reduce(
        (max, dist) => Math.max(max, Object.values(dist).reduce(
          (a, b) => Math.max(a, b + 1), 0)),
        0);
    }

    const groups = this.findConnectedTiles('water', board);
    const values = {1: 0, 2: 2, 3: 5, 4: 8, 5: 11, 6: 15};
    let points = 0;

    groups.forEach(group => {
      const vertices = group.map(({coord}) => coord);
      const dist = getLongestDistances(vertices);

      let thispoints = 0;
      if (dist <= 6) thispoints = values[dist];
      else if (dist == Infinity) throw new Error('infinity distance');
      else thispoints = values[6] + (dist - 6) * 4;

      points = Math.max(points, thispoints);
    });
    return points;
  }

  getTileScore(tile, board) {
    board = board ?? this.player.board;
    switch (tile) {
      case 'tree': return this.getTreeScore(board);
      case 'mountain': return this.getMountainScore(board);
      case 'field': return this.getFieldScore(board);
      case 'building': return this.getBuildingScore(board);
      case 'water': return this.getWaterScore(board);
    }
    throw new Error(`invalid scoring tile: ${tile}`);
  }

  getAnimalScoreData(player) {
    player = player ?? this.player;
    const animals = [];
    for (const [card, count] of Object.entries(player.animals)) {
      const carddata = this.assets.cards[card];
      animals.push({
        card: card,
        count: count,
        score: count > 0 ? carddata.points[count - 1] : 0,
      });
    }
    return animals;
  }

  getPoints(board) {
    let points = ['tree', 'mountain', 'field', 'building', 'water'].reduce(
      (p, tile) => p + this.getTileScore(tile, board), 0);
    points += this.getAnimalScoreData().reduce(
      (p, {score}) => p + score, 0);
    return points;
  }
}
