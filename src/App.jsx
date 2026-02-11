import { useState, useRef, useEffect } from 'react';
import { shuffle, choice, sample } from './utils.js';
import { HexGrid } from './HexGrid.jsx';
import { Card, EmptyCard, BuyCardsArea, PlayerCardsArea } from './Card.jsx';
import { TilesRemaining, BuyTilesArea, PlayerTilesArea } from './Tile.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { Board } from './Board.jsx';
import { loadAssets } from './Assets.js';
import cards from './data/cards.js';


function Page({tiles}) {
  if (!tiles) return null;

  return (
    <div className="flex flex-col justify-center items-center bg-[#dfcaaf] min-h-screen">
      <div className="flex flex-grow self-stretch bg-[#3c3523] " />

      <div className="flex self-stretch bg-[#3c3523] justify-center items-center p-2">
        <SelectablePanel message="Select tiles or one card">
          <div className="relative flex flex-col justify-center items-center">
            <BuyCardsArea tiles={tiles} />
            <BuyTilesArea tiles={tiles} />
          </div>
        </SelectablePanel>
      </div>

      <div className="flex justify-center items-center gap-4 my-2">
        <PlayerCardsArea tiles={tiles} />
        <Board tiles={tiles} />
      </div>

      <div className="flex justify-center items-center gap-10">
        <Button label="Undo" />
        <PlayerTilesArea tiles={tiles} />
        <Button label="End turn" disabled />
      </div>

      <div className="flex flex-grow self-stretch" />
    </div>
  );
}


export default function App() {
  const [tiles, setTiles] = useState(null);

  useEffect(() => {
    loadAssets().then(tiles => setTiles(tiles));
  }, []);

  return (
    <div className="flex flex-col items-stretch w-full bg-[#dfcaaf]">
      {tiles && <Page tiles={tiles} />}
    </div>
  );
}
