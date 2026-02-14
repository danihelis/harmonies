import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';


export function Board({game, update}) {
  const landBoard = game.data.board === 'A';
  const boardColor = landBoard ? '#a7865b' : '#649083';
  const gridCellColor = landBoard ? '#ebcb9a' : '#faebce';

  const handleClick = (position) => {
    if (game.state.activetile) {
      const success = game.placeTile(position);
      if (success) update();
    } else if (game.state.activecard) {
      const success = game.placeAnimal(position);
      if (success) update();
    }
  };

  return (
    <SelectablePanel dark message="Place tile on board" cancellable>
      <div
        className="flex justify-center items-center w-120 h-100 rounded-4xl shadow-lg"
        style={{background: boardColor}}
      >
        <HexGrid
          assets={game.assets}
          rows={game.rows}
          columns={game.columns}
          radius={40}
          gridColor={boardColor}
          gridBackground={gridCellColor}
          className="-mt-4"
          selectable={game.state.activetile || game.state.activecard}
          onClick={handleClick}
          board={game.player.board}
        />
      </div>
    </SelectablePanel>
  );
}
