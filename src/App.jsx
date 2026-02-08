import { useState, useRef, useEffect } from 'react';
import { shuffle, choice } from './utils.js';
import { HexGrid } from './HexGrid.jsx';
import { Card } from './Card.jsx';
import { loadAssets } from './Assets.js';


import cards from './data/cards.js';


function Header({}) {
  return null;
}


function TileSpace({tiles}) {

  return (
    <div className="flex justify-center items-center bg-[#897243] rounded-full w-32 h-32">
      <HexGrid rows={3} columns={2} tiles={tiles} radius={32} fill noBackground className="-mt-4 ml-3" />
    </div>
  );
}


function Board({tiles}) {

  const landBoard = !true;

  let rows = landBoard ? 9 : 7;
  let columns = landBoard ? 5 : 7;
  let boardColor = landBoard ? '#a7865b' : '#649083';
  let gridCellColor = landBoard ? '#ebcb9a' : '#faebce';

  return (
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
  );
}


function Page({tiles}) {
  if (!tiles) return null;

  const spaces = [];
  for (let i = 0; i < 5; i++) {
    spaces.push(<TileSpace key={i} tiles={tiles} />);
  }

  const randomCards = [];
  const randomCardsArray = shuffle(Object.values(cards)).slice(0, 5);
  // const randomCardsArray = Object.values(cards).slice(-5);
  for (const card of randomCardsArray) {
    randomCards.push(
      <Card key={card.name} tiles={tiles} card={card} />
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-col self-stretch bg-[#3c3523] justify-center items-center gap-4 py-4">
        <div className="flex gap-2">
          {randomCards}
        </div>

        <div className="flex gap-5">
          {spaces}
        </div>
      </div>

      <div className="flex justify-center bg-[#dfcaaf] py-4">
        <Board tiles={tiles} />
      </div>
    </div>
  );
}


export default function App() {
  const [tiles, setTiles] = useState(null);

  useEffect(() => {
    loadAssets().then(tiles => setTiles(tiles));
  }, []);

  return (
    <div className="flex flex-col items-stretch w-full">
      {tiles && <Page tiles={tiles} />}
    </div>
  );
}
