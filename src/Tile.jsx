import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';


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


function EachTileSpace({assets, tiles}) {

  return (
    <div className="flex justify-center items-center bg-[#897243] rounded-full w-25 h-25 m-1">
      <HexGrid assets={assets} tiles={tiles} radius={30} className="-mt-4 ml-4" />
    </div>
  );
}


export function TileSpaces({game}) {

  const selectable = !game.state.tileschosen;

  return (
    <div className="flex gap-4 items-center justify-center">
      <TilesRemaining game={game} />
      <SelectablePanel
        message="Select one group"
        selectable={selectable && game.state.cardchosen && false}
      >
        <div className="flex gap-2">
          {game.data.tilespaces.map((tiles, index) => (
            <EachTileSpace key={index} assets={game.assets} tiles={tiles} />
          ))}
        </div>
      </SelectablePanel>
    </div>
  );
}


export function PlayerTilesArea({tiles}) {

  const set = sample(Object.values(tiles), 3, true);
  const content = [];
  for (let i = 0; i < 3; i++) {
    let tile = set[i];
    if (Math.random() < 0.5) tile = null;
    tile = null; // XXX
    content.push(
      <div key={i} className="w-15 h-15">
        {tile ? (
          <HexGrid assets={tiles} radius={35} fill className="-mt-6 -ml-2" />
        ) : (
          <div className="w-full h-full p-1">
            <div className="w-full h-full rounded-full border border-dashed border-white" />
          </div>
        )}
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
