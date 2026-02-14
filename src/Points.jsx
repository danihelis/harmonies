import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Card } from './Card.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { getBoardColor } from './Board.jsx';
import { shuffle, choice, sample } from './utils.js';

import { LinkIcon as Link } from '@heroicons/react/24/outline';
import { LinkSlashIcon as NoLink } from '@heroicons/react/24/outline';
import { StarIcon as Score } from '@heroicons/react/24/solid';


function PointBoard({game, tile, Widget, points, value}) {
  const tiledata = game.assets.tiles[tile];

  return (
    <div className="flex items-stretch">
      <div className={`w-3 rounded-l-lg`} style={{background: tiledata.color}} />

      <div className={`flex w-65 items-stretch justify-evenly rounded-r-lgx bg-[#3e3525]`}>
        {points.map((value) => (
          <div key={value} className="flex flex-col justify-between gap-1 -mt-1">
            <Widget assets={game.assets} value={value} />
            <div className="flex gap-1 items-center justify-center -mb-2">
              {(typeof value === 'object' ? value : [value]).map((number) => (
                <div
                  key={number}
                  className="flex items-center justify-center text-black w-6 h-6 rounded-lg font-bold"
                  style={{background: tiledata.accent}}
                >
                  {number}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="flex items-center justify-center w-12 rounded-r-lg text-black text-2xl"
        style={{background: tiledata.accent}}
      >
        {game.getTileScore(tile)}
      </div>
    </div>
  );
}


function Trees({assets, value}) {
  const board = {tiles: {'0,0': []}};
  switch (value) {
    case 7: board.tiles['0,0'].push('wood');
    case 3: board.tiles['0,0'].push('wood');
    case 1: board.tiles['0,0'].push('tree');
  }
  if (value === 0) board.tiles['0,0'].push('wood');

  return (
    <HexGrid
      assets={assets}
      rows={1}
      columns={1}
      board={board}
      radius={18}
      gridBackground="#ffffff"
    />
  );
}


function Mountains({assets, value}) {
  const board = {tiles: {'0,0': []}};
  const height = {3: 2, 7: 3};
  for (let i = 0; i < (height[value] ?? 1); i++) {
    board.tiles['0,0'].push('mountain');
  }
  const Icon = value ? Link : NoLink;

  return (
    <div className="flex gap-0 items-end justify-center">
      <div
        className="flex items-center justify-center rounded-full text-white w-5 h-5 -mr-2 -ml-0 -mb-2"
        style={{background: assets.tiles.mountain.color}}
      >
        <Icon className="size-5" />
      </div>
      <HexGrid
        assets={assets}
        rows={1}
        columns={1}
        board={board}
        radius={18}
        gridBackground="#ffffff"
      />
    </div>
  );
}


function Fields({assets, value}) {
  const card = {grid: []};
  if (!value) {
    card.grid.push({row: 0, column: 0, tile: 'field', height: 0});
    card.rows = card.columns = 1;
  } else {
    card.grid.push({row: 2, column: 0, tile: 'field', height: 0});
    card.grid.push({row: 1, column: 1, tile: 'field', height: 0});
    card.grid.push({row: 2, column: 2, tile: 'plus', height: 0});
    card.rows = card.columns = 3;
    card.className = "-mt-2";
  }
  const Icon = value ? Link : NoLink;

  return (
    <div className="flex gap-0 items-end justify-center">
      <div
        className="flex items-center justify-center rounded-full text-white w-5 h-5 -mr-2 -ml-0 -mb-2"
        style={{background: assets.tiles.field.color}}
      >
        <Icon className="size-5" />
      </div>
      <HexGrid
        assets={assets}
        card={card}
        radius={18}
        gridBackground="#ffffff"
        className={card.className}
      />
    </div>
  );
}


function Waters({assets}) {
  const card = {grid: [], rows: 3, columns: 7};
  for (let i = 0; i < card.columns; i++) {
    card.grid.push({
      row: 2 - (i % 2),
      column: i,
      tile: i === card.columns - 1 ? 'plus' : 'water',
      height: 0,
    });
  }

  return (
    <div className="flex gap-0 items-end justify-center -ml-3">
      <div
        className="flex items-center justify-center rounded-full text-white w-5 h-5 -mr-2 -ml-0 -mb-2"
        style={{background: assets.tiles.water.color}}
      >
        <Link className="size-5" />
      </div>
      <HexGrid
        assets={assets}
        card={card}
        radius={18}
        gridBackground="#ffffff"
        className="-mt-2"
      />
    </div>
  );
}


function Neighbour({assets, size, className}) {
  const ref = useRef(null);

  const radius = size / 2;
  const getContext = () => ref.current?.getContext("2d");

  const draw = () => {
    const ctx = getContext();
    ctx.clearRect(0, 0, size, size);

    const array = Object.values(assets.tiles);
    for (const [index, {color}] of array.entries()) {
      const a0 = Math.PI * 2 * (index / array.length);
      const a1 =  Math.PI * 2 * ((index + 1) / array.length);

      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.moveTo(radius, radius);
      ctx.arc(radius, radius, radius, a0, a1);
      ctx.lineTo(radius, radius);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.fillStyle = '#3e3525';
    ctx.arc(radius, radius, radius * 0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `${Math.floor(radius * 0.9)}px sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('≠', radius, radius);
  };

  useEffect(() => {
    if (assets) draw();
  }, [assets, size]);

  return (
    <canvas
      ref={ref}
      className={className}
      width={size}
      height={size}
    />
  );
}


function Buildings({assets, value}) {
  const board = {tiles: {'0,0': ['wood', 'building']}};

  // {value ? "≥3" : "≤2"}
  return (
    <div className="flex items-end justify-center">
      <Neighbour assets={assets} size={40} />
      <div className="flex items-center justify-center bg-white text-black w-6 h-5 rounded-lg font-bold -ml-1 self-start mt-2">
        {value ? "3+" : "2-"}
      </div>
      <HexGrid
        assets={assets}
        rows={1}
        columns={1}
        board={board}
        radius={18}
        gridBackground="#ffffff"
      />
    </div>
  );
}


function TilePoints({game}) {
  const landBoard = game.data.board === 'A';

  const pontuation = [
    {tile: 'tree', Widget: Trees, points: [0, 1, 3, 7], gap: ''},
    {tile: 'mountain', Widget: Mountains, points: [0, 1, 3, 7], gap: ''},
    {tile: 'field', Widget: Fields, points: [0, 5], gap: ''},
    {tile: 'building', Widget: Buildings, points: [0, 5], gap: ''},
    {tile: 'water', Widget: Waters, points: [[0, 2, 5, 8, 11, 15, '+4']], gap: ''},
  ];

  return (
    <div className="flex flex-col justify-center items-center gap-3 rounded-xl">
      {pontuation.map(({tile, Widget, points, gap}) => (
        <PointBoard
          key={tile}
          tile={tile}
          game={game}
          Widget={Widget}
          points={points}
          gap={gap}
        />
      ))}
    </div>
  );
}


function AnimalPoints({game}) {
  const [color, accent] = getBoardColor(game);

  const spaces = [];
  const scoredata = game.getAnimalScoreData();
  for (let i = 0; i < 8; i++) {
    const data = scoredata[i];
    const carddata = game.assets.cards[data?.card];
    const tiledata = game.assets.tiles[carddata?.tile];
    let extraStyle = data ? ' group relative cursor-pointer hover:bg-[var(--bg-accent)] ' : '';
    spaces.push(
      <div
        key={`${i}-${data?.score ?? 'empty'}`}
        className={`flex items-center justify-center w-9 h-9 rounded-lg font-bold bg-[var(--bg-base)] ${extraStyle}`}
        style={{'--bg-base': accent, '--bg-accent': tiledata?.accent ?? 'none'}}
      >
        <span>
          {data?.score ?? ''}
        </span>
        {data ? (
          <div className="absolute top-1/2 -left-2 flex flex-row-reverse items-center justify-center opacity-0 -translate-x-full -translate-y-1/2 pointer-events-none group-hover:opacity-100">
            <div className="-ml-2 h-4 w-4 rotate-45 shadow-lg" style={{background: tiledata.color}}></div>
            <Card assets={game.assets} card={data.card} />
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="self-stretch flex flex-col items-center justify-evenly gap-2 p-3 rounded-lg" style={{background: color}}>
      <div className="w-9 h-9 rounded flex justify-center items-center -mt-4 ">
        <HexGrid assets={game.assets} animal radius={35} className="" />
      </div>
      {spaces}
    </div>
  );
}


export function Points({game}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <TilePoints game={game} />
      <AnimalPoints game={game} />
    </div>
  );
}
