import { useState, useRef, useEffect } from 'react';
import { ArrowUturnLeftIcon as Icon } from '@heroicons/react/24/outline';

import { HexGrid } from './HexGrid.jsx';
import { Card, EmptyCard, CardSpaces, PlayerCards } from './Card.jsx';
import { TilesRemaining, TileSpaces, PlayerTiles } from './Tile.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { Board } from './Board.jsx';

import { loadAssets } from './assets.js';
import { Game } from './game.js';
import { useLocalStorage } from './storage.js';
import { shuffle, choice, sample } from './utils.js';


function Page({game, update}) {

  const handleUndo = () => {
    game.undo();
    update();
  };

  const handleEndTurn = () => {
    game.nextTurn();
    update();
  };

  return (
    <div className="flex flex-col justify-center items-center bg-[#dfcaaf] min-h-screen">
      <div className="flex flex-grow self-stretch bg-[#3c3523] " />

      <div className="flex self-stretch bg-[#3c3523] justify-center items-center p-2">
        <SelectablePanel
          message="Select tiles or one card"
          selectable={!game.state.tileschosen && !game.state.cardchosen && false}
        >
          <div className="relative flex flex-col justify-center items-center">
            <CardSpaces game={game} update={update} />
            <TileSpaces game={game} update={update} />
          </div>
        </SelectablePanel>
      </div>

      <div className="flex justify-center items-center gap-4 my-2">
        <PlayerCards game={game} update={update} />
        <Board game={game} update={update} />
      </div>

      <div className="flex justify-center items-center gap-10">
        <Button label="Undo" disabled={!game.state.actions.length} onClick={handleUndo} Icon={Icon} />
        <PlayerTiles game={game} update={update} />
        <Button label="End turn" disabled={!game.isTurnFinished()} onClick={handleEndTurn} />
      </div>

      <div className="flex flex-grow self-stretch" />
    </div>
  );
}


export default function App() {
  const [assets, setAssets] = useState();
  const [game, setGame] = useState();
  const [data, setData] = useLocalStorage('game-data');

  useEffect(() => {
    loadAssets().then(assets => setAssets(assets));
  }, []);

  useEffect(() => {
    if (!assets) return;
    const game = new Game(assets, data);
    if (!game.data) {
      game.newGame(); // create internal data
      setData(game.exportData());
    } else {
      setGame(game);
    }
  }, [data, assets]);

  const update = () => setData(game.exportData());

  return (
    <div className="flex flex-col items-stretch w-full bg-[#dfcaaf]">
      {game?.assets && game?.data ? (
        <Page game={game} update={update} />
      ) : null}
    </div>
  );
}
