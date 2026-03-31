import { useState, useRef, useEffect } from 'react';
import { ArrowUturnLeftIcon as Undo } from '@heroicons/react/24/outline';
import { ChevronDoubleLeftIcon as Left } from '@heroicons/react/24/outline';
import { ChevronDoubleRightIcon as Right } from '@heroicons/react/24/outline';
import { StarIcon as Score } from '@heroicons/react/24/solid';
import { ClockIcon as Time } from '@heroicons/react/24/solid';

import { HexGrid } from './HexGrid.jsx';
import { Card, EmptyCard, CardSpaces, PlayerCards } from './Card.jsx';
import { TilesRemaining, TileSpaces, PlayerTiles } from './Tile.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { Board, getBoardColor } from './Board.jsx';
import { Points } from './Points.jsx';

import { loadAssets } from './assets.js';
import { Game } from './game.js';
import { useLocalStorage } from './storage.js';
import { shuffle, choice, sample } from './utils.js';
import backgroundImg from './data/images/background.png';


function Information({game, Icon, value, title, right, className}) {
  const [color, accent] = getBoardColor(game);

  const detail = (
    <div
      className="flex items-center justify-center p-3 -m-4 rounded-full"
      style={{background: color, color: accent}}
    >
      <Icon className="size-8" />
    </div>
  );

  return (
    <div
      className={`flex items-center justify-center bg-[#c8ae9b] p-1 px-2 rounded-lg gap-5 ${className}`}
      title={title}
    >
      {!right ? detail : null}
      <span className="flex justify-center items-center w-20 h-10">
        {value}
      </span>
      {right ? detail : null}
    </div>
  );
}


function Page({game, update}) {
  const [showPoints, setShowPoints] = useState(false);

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
        {showPoints ? (
          <Button
            label="Cards"
            rotate="left"
            className="-mr-2"
            Icon={Right}
            onClick={() => setShowPoints(false)}
          />
        ) : (
          <PlayerCards game={game} update={update} />
        )}
        <Board game={game} update={update} />
        {showPoints ? (
          <Points game={game} />
        ) : (
          <Button
            label="Scores"
            rotate="right"
            className="-ml-2"
            Icon={Left}
            onClick={() => setShowPoints(true)}
          />
        )}
      </div>

      <div className="flex justify-center items-center gap-5">
        <Information
          game={game}
          Icon={Time}
          title="Turn"
          value={`TURN ${game.data.round}`}
          className="self-start mt-1 mr-8 text-lg uppercase"
        />
        <Button label="Undo" disabled={!game.state.actions.length} onClick={handleUndo} Icon={Undo} />
        <PlayerTiles game={game} update={update} />
        <Button label="End turn" disabled={!game.isTurnFinished()} onClick={handleEndTurn} />
        <Information
          game={game}
          Icon={Score}
          title="Score"
          value={game.getPoints()}
          right
          className="self-start mt-1 ml-8 text-3xl"
        />
      </div>

      <div className="flex flex-grow self-stretch" />
    </div>
  );
}

function Intro({assets, data, onStart, onContinue}) {

  return (
    <div className="flex flex-col items-stretch bg-[#dfcaaf] h-screen">

      <div className="flex bg-[#3c3523] justify-center items-end h-1/3">
        <span className="text-white text-[48pt] font-bold p-10">
          HARMONIES
        </span>
      </div>

      <div className="flex flex-col items-center justify-between h-2/3 p-10">
        <div className="flex flex-col items-stretch gap-5">
          <Button
            label="Continue"
            disabled={!data}
            onClick={onContinue}
            />
          <Button
            label="Start new game"
            onClick={onStart}
            />
          <a
            className="mt-5 flex justify-center items-center gap-2 rounded text-lg uppercase shadow-md/15 cursor-pointer active:bg-[#897243] bg-[#3c3523] text-white p-2 px-4"
            href="https://cdn.svc.asmodee.net/production-libellud/uploads/2024/12/HARMONIES_Rules_EN.pdf"
            target="_blank"
            >
            PDF rules
          </a>
        </div>
        <p className="">
          A game designed by Johan Benvenuto.
          Check the <a href="#" className="underline">original board game here</a>.
        </p>
      </div>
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

  const handleContinue = () => {
    const game = new Game(assets, data);
    setGame(game);
  };

  const handleStart = () => {
    const game = new Game(assets, data);
    game.newGame();
    setData(game.exportData());
    setGame(game);
  };

  const update = () => {
    const newData = game.exportData();
    const newGame = new Game(assets, newData);
    setData(newData);
    setGame(newGame);
  };

  return (
    <div className="flex flex-col items-stretch bg-[#dfcaaf]">
      {!game && assets ? (
        <Intro assets={assets} data={data} onContinue={handleContinue} onStart={handleStart} />
      ) : game?.assets && game?.data ? (
        <Page game={game} update={update} />
      ) : null}
    </div>
  );
}
