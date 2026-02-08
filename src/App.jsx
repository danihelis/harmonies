import { useState, useRef, useEffect } from 'react';
import { shuffle, choice, sample } from './utils.js';
import { HexGrid } from './HexGrid.jsx';
import { Card, EmptyCard } from './Card.jsx';
import { loadAssets } from './Assets.js';


import cards from './data/cards.js';


function Header({}) {
  return null;
}


function CardArea({tiles}) {
  const randomCards = [];
  const randomCardsArray = sample(Object.values(cards), 5);
  for (const card of randomCardsArray) {
    randomCards.push(
      <Card key={card.name} tiles={tiles} card={card} />
    );
  }

  const selectable = !true;
  let extraStyle = '';
  if (selectable) {
    extraStyle = 'border border-2 border-white border-dashed';
  }

  return (
    <div className={`relative flex gap-2 p-2 ${extraStyle}`}>
      {randomCards}
      {selectable ? (
        <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-2 z-1">
          Select up to one card
        </p>
      ) : null}
    </div>
  );
}


function TileSpace({tiles}) {

  return (
    <div className="flex justify-center items-center bg-[#897243] rounded-full w-25 h-25 m-1">
      <HexGrid rows={3} columns={2} tiles={tiles} radius={30} fill className="-mt-4 ml-4" />
    </div>
  );
}


function TilesRemaining({tiles}) {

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


function TileArea({tiles}) {

  const spaces = [];
  for (let i = 0; i < 5; i++) {
    spaces.push(<TileSpace key={i} tiles={tiles} />);
  }

  const selectable = !true;
  let extraStyle = '';
  if (selectable) {
    extraStyle = 'border border-2 border-white border-dashed';
  }

  return (
    <div className="flex gap-4 items-center justify-center">
      <TilesRemaining tiles={tiles} />
      <div className={`relative flex gap-2 p-2 ${extraStyle}`}>
        {spaces}
        {selectable ? (
          <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-2">
            Select one group
          </p>
        ) : null}
      </div>
    </div>
  );
}


function TileSet({tiles}) {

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
    <div className="flex justify-center items-center gap-4 p-2 bg-[#c4af99] rounded-xl">
      {content}
    </div>
  );
}


function CardSet({tiles}) {

  const set = sample(Object.values(cards), Math.floor(Math.random() * 5));
  const content = [];
  for (let i = 0; i < 4; i++) {
    let card = set[i];
    card = null; // XXX
    content.push(
      <div key={i} className="">
        {card ? <Card tiles={tiles} card={card} /> : <EmptyCard message="Card slot available" white />}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 justify-center items-center gap-4 p-4 bg-[#c4af99] rounded-xl">
      {content}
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

  return (
    <div className="flex flex-col bg-[#dfcaaf]">
      <div className="flex flex-col self-stretch bg-[#3c3523] justify-center items-center gap-1 py-2">
        <CardArea tiles={tiles} />
        <TileArea tiles={tiles} />
      </div>

      <div className="flex justify-center items-center py-4 gap-4">
        <CardSet tiles={tiles} />
        <Board tiles={tiles} />
      </div>

      <div className="flex justify-center">
        <TileSet tiles={tiles} />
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
