import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';


function TileSpace({tiles}) {

  return (
    <div className="flex justify-center items-center bg-[#897243] rounded-full w-25 h-25 m-1">
      <HexGrid rows={3} columns={2} tiles={tiles} radius={30} fill className="-mt-4 ml-4" />
    </div>
  );
}


export function TilesRemaining({tiles}) {

  const content = [];
  for (const t of Object.values(tiles)) {
    let amount = Math.floor(Math.random() * 24);
    content.push(
      <div key={t.name} className="w-15 h-5 flex items-center">
        <div className="">
          <HexGrid rows={1} columns={1} tiles={tiles} radius={18} tile={t} className="-mt-2" />
        </div>
        <span className="font-bold" style={{color: t.color}}>
          {amount}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap w-32 items-center justify-between mr-4 gap-y-3">
      {content}
    </div>
  );
}


export function BuyTilesArea({tiles}) {

  const spaces = [];
  for (let i = 0; i < 5; i++) {
    spaces.push(<TileSpace key={i} tiles={tiles} />);
  }

  return (
    <div className="flex gap-4 items-center justify-center">
      <TilesRemaining tiles={tiles} />
      <SelectablePanel message="Select one group">
        <div className="flex gap-2">
          {spaces}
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
          <HexGrid rows={1} columns={1} tiles={tiles} radius={35} fill className="-mt-6 -ml-2" />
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
