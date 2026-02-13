import { useState, useRef, useEffect } from 'react';
import { shuffle, choice } from './utils.js';


export function HexGrid({assets, rows, columns, radius = 40, className,
    gridBackground, gridColor, tile, tiles, card, randomize}) {

  const ref = useRef(null);

  if (tile) {
    tiles = [tile];
    rows = 1;
    columns = 1;
  } else if (tiles) {
    rows = 3;
    columns = 2;
  } else if (card) {
    rows = card.rows;
    columns = card.columns;
  }

  const shortRadius = Math.sqrt(3) / 2 * radius;
  const deltaX = radius * 3 / 2;
  const deltaY = shortRadius;

  const tileRadius = 0.9 * shortRadius;
  const tileHeight = 0.3 * tileRadius;

  const border = 5;
  let spaceUp = 3 * tileHeight;
  if (card && !card.grid.some(g => g.row === 0)) spaceUp = 0;

  const width = deltaX * (columns - 1) + 2 * radius + border;
  const height = deltaY * (rows - 1) + 2 * shortRadius + border + spaceUp;

  const originX = (width - (columns - 1) * deltaX) / 2;
  const originY = (height - (rows - 1) * deltaY - spaceUp) / 2 + spaceUp;

  const getContext = () => ref.current?.getContext("2d");

  const getCellCenter = ({row, column}) => {
    if (row % 2 !== column % 2) {
      throw new Error(`Invalid coordenate: {row: ${row}, column: ${column}}`);
    }
    return {x: originX + column * deltaX, y: originY + row * deltaY};
  };

  const drawCell = (cell) => {
    if (!(gridBackground || gridColor)) return;

    const center = getCellCenter(cell);
    const polygon = [
      {x: center.x - radius / 2, y: center.y - shortRadius},
      {x: center.x + radius / 2, y: center.y - shortRadius},
      {x: center.x + radius / 1, y: center.y},
      {x: center.x + radius / 2, y: center.y + shortRadius},
      {x: center.x - radius / 2, y: center.y + shortRadius},
      {x: center.x - radius / 1, y: center.y},
    ];

    const ctx = getContext();
    ctx.beginPath();
    ctx.moveTo(polygon.at(-1).x, polygon.at(-1).y);
    for (const {x, y} of polygon) {
      ctx.lineTo(x, y);
    }

    if (gridBackground) {
      ctx.fillStyle = gridBackground;
      ctx.fill();
    }

    ctx.strokeStyle = gridColor || gridBackground;
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const drawTile = ({tile, row, column, height = 0, aligned = false}) => {
    const center = getCellCenter({row, column});

    const dy = height * (tileHeight + 0.5 * tileHeight) * -1;
    let dx = height * (Math.random() - 0.5) * 0.2 * radius;
    if (aligned) dx = 0;

    if (!(tile in assets.tiles)) throw new Error(`tile not found: ${tile}`);
    tile = assets.tiles[tile];

    const ctx = getContext();
    ctx.beginPath();
    ctx.fillStyle = tile.color;
    ctx.ellipse(center.x + dx, center.y + dy, tileRadius, 0.9 * tileRadius,
      0, 0, 2 * Math.PI);
    ctx.fill();

    const gradient = ctx.createLinearGradient(center.x - tileRadius, 0,
      center.x + tileRadius, 0);
    for (const [step, alpha] of [[0, '80'], [0.8, '20'], [1, '80']]) {
      gradient.addColorStop(step, `${tile.shade}${alpha}`);
    }
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.fillRect(center.x + dx - tileRadius, center.y + dy - tileHeight,
      2 * tileRadius, tileHeight);
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = tile.color;
    ctx.ellipse(center.x + dx, center.y + dy - tileHeight,
      tileRadius, 0.9 * tileRadius, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = `${tile.shade}30`;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (tile.image) {
      const imageSize = tileRadius * 2 * 0.7;
      ctx.drawImage(tile.image,
        center.x + dx - imageSize / 2,
        center.y + dy - tileHeight - imageSize / 2,
        imageSize, imageSize * 0.9);
    }
  };

  const drawAnimal = ({row, column, height = 0, aligned = false}) => {
    const center = getCellCenter({row, column});

    const factor = 0.45;
    const polygon = [
      {y: center.y, x: center.x},
      {y: center.y - factor * radius / 2, x: center.x - factor * shortRadius},
      {y: center.y - factor * radius / 1, x: center.x},
      {y: center.y - factor * radius / 2, x: center.x + factor * shortRadius},
      {y: center.y + factor * radius / 2, x: center.x + factor * shortRadius},
      {y: center.y + factor * radius / 1, x: center.x},
      {y: center.y + factor * radius / 2, x: center.x - factor * shortRadius},
    ];

    let dy = -height * (tileHeight + 0.5 * tileHeight) - 1.6 * tileHeight;
    if (!aligned) dy += (Math.random() - 0.5) * 0.2 * radius;
    let dx = (Math.random() - 0.5) * 0.2 * radius;
    if (aligned) dx = 0;

    const ctx = getContext();

    ctx.beginPath();
    ctx.fillStyle = '#00000050';
    ctx.ellipse(polygon[0].x + dx - radius * 0,
      polygon[0].y + dy + shortRadius * 0.2,
      factor * radius * 1.1, shortRadius * factor * 0.7,
      0, Math.PI / 2, Math.PI * 3 / 2);
    ctx.fill();

    const fillFace = (points, color) => {
      ctx.beginPath();
      ctx.fillStyle = color;
      for (const i of points) {
        let {x, y} = polygon[i];
        x += dx;
        y += dy;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

     fillFace([0, 1, 2, 3], '#c26426');
     fillFace([0, 5, 6, 1], '#9e430b');
    fillFace([0, 3, 4, 5], '#ec8546');
  };

  const randomizeGrid = (positions) => {
    const array = shuffle(positions).slice(0,
      positions.length - Math.floor(Math.random() * 3));
    array.sort((a, b) => a.row - b.row);

    for (const p of array) {
      const type = Math.floor(Math.random() * Object.keys(assets.tiles).length);

      let height = Math.floor(Math.random() * 3);
      if (type == 0 || type == 3) height = 0;
      else if (type == 1 || type == 5) height = Math.min(height, 1);

      for (let h = 0; h <= height; h++) {
        let tile = assets.tiles.field;
        switch (type) {
          case 1: tile = assets.tiles.wood; break;
          case 2: tile = (h < height ? assets.tiles.wood : assets.tiles.tree); break;
          case 3: tile = assets.tiles.water; break;
          case 4: tile = assets.tiles.mountain; break;
          case 5:
            tile = assets.tiles.building;
            if (h < height) {
              let sec = Math.floor(Math.random() * 3);
              tile = sec == 0 ? assets.tiles.mountain : sec == 1 ? assets.tiles.wood : tile;
            }
            break;
        }
        drawTile({tile: tile, height: h, ...p});
      }

      if (type !== 1 && Math.random() < 0.5) drawAnimal({height: height, ...p});
    }
  };

  const drawGrid = () => {
    const ctx = getContext();

    ctx.clearRect(0, 0, width, height);

    const positions = [];
    for (let c = 0; c < columns; c++) {
      for (let r = c % 2; r < rows; r += 2) {
        const pos = {row: r, column: c};
        positions.push(pos);
        if (card && !card.grid.some(g => g.row === r && g.column === c)) {
          continue;
        }
        drawCell(pos);
      }
    }

    if (tiles) {
      for (const [index, tile] of tiles.entries()) {
        drawTile({tile: tile, ...positions[index]});
      }
    } else if (card) {
      for (const g of card.grid) {
        drawTile({...g, aligned: true});
      }
      drawAnimal({...card.animal, aligned: true});
    } else if (randomize) {
      randomizeGrid(positions);
    }
  };

  useEffect(() => {
    if (assets) drawGrid();
  }, [assets, rows, columns, radius, className]);

  return (
    <canvas
      ref={ref}
      className={className}
      width={width}
      height={height}
    />
  );
}
