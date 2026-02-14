import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';

const blurClass = ' opacity-40 ';


export function TilesRemaining({game}) {

  return (
    <div className="flex flex-wrap w-32 items-center justify-between mr-4 gap-y-3">
      {Object.entries(game.data.pouch).map(([tile, count]) => (
        <div key={tile} className="w-15 h-5 flex items-center">
          <div className="">
            <HexGrid assets={game.assets} radius={18} tile={tile} className="-mt-2" />
          </div>
          <span className="font-bold" style={{color: game.assets.tiles[tile].color}}>
            {count}
          </span>
        </div>
      ))}
    </div>
  );
}


function EachTileSpace({assets, tiles, selectable, onClick}) {

  let extraStyle = '';
  if (selectable) extraStyle = ' cursor-pointer transition-bg xduration-300 hover:bg-[#b39980] ';
  else extraStyle = blurClass;

  return (
    <div
      className={`flex justify-center items-center bg-[#897243] rounded-full w-25 h-25 m-1 ${extraStyle}`}
      onClick={onClick}
    >
      <HexGrid assets={assets} tiles={tiles} radius={30} className="-mt-4 ml-4" />
    </div>
  );
}


export function TileSpaces({game, update}) {

  const selectable = !game.state.tileschosen;

  const handleClick = (index) => {
    if (selectable) {
      game.selectTileSpace(index);
      update();
    }
  };

  return (
    <div className="flex gap-4 items-center justify-center">
      <TilesRemaining game={game} />
      <SelectablePanel
        message="Select one group"
        selectable={selectable && game.state.cardchosen && false}
      >
        <div className="flex gap-2">
          {game.data.tilespaces.map((tiles, index) => (
            <EachTileSpace
              key={`${index}:${tiles.join(',')}`}
              assets={game.assets}
              tiles={tiles}
              selectable={selectable}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </SelectablePanel>
    </div>
  );
}


export function PlayerTiles({game, update}) {

  const selectTile = (index) => {
    game.selectActiveTile(index);
    update();
  };

  const content = [];
  for (let i = 0; i < 3; i++) {
    const tile = game.state.tiles?.[i];
    const selectable = tile && !game.state.activecard &&
      (!game.state.activetile || game.state.activetile.index === i);

    let extraStyle = selectable ? ' cursor-pointer ' : blurClass;

    content.push(
      <div
        key={i}
        className={`relative w-15 h-15 ${extraStyle}`}
        onClick={() => selectable && selectTile(i)}
      >
        {tile ? (
          <HexGrid assets={game.assets} radius={35} tile={tile} className="-mt-6 -ml-2" />
        ) : (
          <div className="w-full h-full p-1">
            <div className="w-full h-full rounded-full border border-dashed border-white" />
          </div>
        )}
        {game.state.activetile?.index === i ? (
          <div className="absolute -top-1 -left-1 w-17 h-17 border-2 border-white rounded-xl" />
        ) : null}
      </div>
    );
  }

  return (
    <SelectablePanel dark message="Select a tile">
      <div className="flex justify-center items-center gap-4 p-2 bg-[#c4af99] rounded-xl">
        {content}
      </div>
    </SelectablePanel>
  );
}
