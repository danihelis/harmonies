import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';


export function Board({tiles}) {

  const landBoard = true;

  let rows = landBoard ? 9 : 7;
  let columns = landBoard ? 5 : 7;
  let boardColor = landBoard ? '#a7865b' : '#649083';
  let gridCellColor = landBoard ? '#ebcb9a' : '#faebce';

  return (
    <SelectablePanel dark message="Place tile on board" cancellable>
      <div
        className="flex justify-center items-center w-120 h-100 rounded-4xl shadow-lg"
        style={{background: boardColor}}
      >
        <HexGrid
          rows={rows}
          columns={columns}
          tiles={tiles}
          radius={40}
          gridColor={boardColor}
          gridBackground={gridCellColor}
          className="-mt-4"
          norandomize
        />
      </div>
    </SelectablePanel>
  );
}
