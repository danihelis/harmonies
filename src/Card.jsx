import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';

import cards from './data/cards.js'; // TODO add to assets instead


export function EmptyCard({message, white, className}) {

  let extraStyle = '';
  if (white) {
    extraStyle = 'border-white text-white';
  }

  return (
    <div className={`flex flex-col justify-center items-center w-45 h-46 border border-dashed relative rounded rounded-lg ${extraStyle} ${className}`}>
      <p>{message}</p>
    </div>
  );
}

export function Card({assets, card}) {
  card = assets.cards[card];

  const tile = card.tile;
  const topBarGradient = `linear-gradient(to right, ${tile.color}, ${tile.shade})`;
  const cardGradient = `linear-gradient(to bottom, #ffffff, #c4af99)`;

  const pointItems = [];
  for (const p of card.points) {
    pointItems.push(
      <div key={p} className="flex flex-col w-7 justify-center items-center -mt-3">
        <div
          className="text-sm font-bold flex justify-center items-center self-stretch rounded"
          style={{background: tile.accent, color: tile.shade}}
        >
          <span>{p}</span>
        </div>
        <div className="w-5 h-5 rounded" style={{background: tile.shade}} />
      </div>
    );
  }

  return (
    <div
      className="flex flex-col justify-center items-center w-45 relative rounded rounded-lg shadow-sm"
      style={{background: cardGradient}}
    >
      <div
        className="self-stretch p-1 flex rounded-t-lg items-center justify-between"
        style={{background: topBarGradient}}
      >
        <p className="text-md text-white font-bold ml-2">{card.name}</p>
        <img className="flex-shrink w-[20px] h-[18px] mr-1" src={tile.imageSrc} />
      </div>

      <div className="h-28 -mt-1 p-1 flex items-center justify-center">
        <HexGrid
          rows={card.rows}
          columns={card.columns}
          tiles={assets.tiles}
          radius={20}
          card={card}
          gridBackground={'#ffffff'}
        />
      </div>

      <div className="flex justify-end gap-2 self-stretch rounded-b-lg pb-2 pr-1 mt-2" style={{background: tile.color}}>
        {pointItems}
      </div>
    </div>
  );
}


export function CardSpaces({game, tiles}) {

  return (
    <SelectablePanel message="Select up to one card">
      <div className="relative flex gap-2">
        {game.data.cardspaces.entries().map(([index, card]) => card ? (
          <Card key={card} assets={game.assets} card={card} />
        ) : (
          <EmptyCard key={index} message="" white />
        )).toArray()}
      </div>
    </SelectablePanel>
  );
}


export function PlayerCardsArea({tiles}) {

  const set = sample(Object.values(cards), Math.floor(Math.random() * 5));
  const content = [];
  for (let i = 0; i < 4; i++) {
    let card = set[i];
    card = null; // XXX
    content.push(
      <div key={i} className="">
        {card ? <Card tiles={tiles} card={card} /> : <EmptyCard message="" white />}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 justify-center items-center gap-4 p-4 bg-[#c4af99] rounded-xl">
      {content}
    </div>
  );
}
