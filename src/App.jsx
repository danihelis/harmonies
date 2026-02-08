import { useState, useRef, useEffect } from 'react';
import { shuffle, choice } from './utils.js';
import { HexGrid } from './HexGrid.jsx';
import { Card } from './Card.jsx';
import { loadAssets } from './Assets.js';


import cards from './data/cards.js';


function Header({}) {
  return null;
}


function Page({tiles}) {
  if (!tiles) return null;

  const choices = [];
  for (let i = 0; i < 5; i++) {
    choices.push(
      <div key={i} className="">
        <HexGrid rows={3} columns={2} fill tiles={tiles} radius={35} />
      </div>
    );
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
    <div className="flex flex-col flex-grow justify-center items-center gap-5">
      <div className="flex gap-2">
        {randomCards}
      </div>
      <div className="flex gap-5">
        {choices}
      </div>
      <HexGrid rows={9} columns={5} tiles={tiles} radius={40} randomize />
    </div>
  );
}


export default function App() {
  const [tiles, setTiles] = useState(null);

  useEffect(() => {
    loadAssets().then(tiles => setTiles(tiles));
  }, []);

  return (
    <div className="flex justify-center bg-gray-100">
      <div className="flex-grow flex flex-col max-w-[1024px] max-h-dvh h-dvh bg-white">
        <Header />
        {tiles && <Page tiles={tiles} />}
      </div>
    </div>
  );
}
