import { useState, useRef, useEffect } from 'react';
import { HexGrid } from './HexGrid.jsx';
import { Button, SelectablePanel } from './Reusable.jsx';
import { shuffle, choice, sample } from './utils.js';

import { TrashIcon as Remove } from '@heroicons/react/24/solid';

import cards from './data/cards.js'; // TODO add to assets instead


const blurClass = ' opacity-40 ';


export function EmptyCard({message, white, className, blurred}) {

  let extraStyle = '';
  if (white) extraStyle += ' border-white text-white';
  if (blurred) extraStyle += blurClass;

  return (
    <div className={`flex flex-col justify-center items-center w-45 h-46 border border-dashed relative rounded rounded-lg ${extraStyle} ${className}`}>
      <p>{message}</p>
    </div>
  );
}

export function Card({assets, card, selectable, onClick, blurred, available}) {
  const content = assets.cards[card];
  const tile = assets.tiles[content.tile];
  const topBarGradient = `linear-gradient(to right, ${tile.color}, ${tile.shade})`;
  const cardGradient = `linear-gradient(to bottom, #ffffff, #c4af99)`;

  const pointItems = [];
  for (const [index, p] of content.points.entries()) {
    let showAnimal = index + (available ?? 0) >= content.points.length;
    pointItems.push(
      <div key={p} className="flex flex-col w-7 justify-center items-center -mt-3">
        <div
          className="text-sm font-bold flex justify-center items-center self-stretch rounded"
          style={{background: tile.accent, color: tile.shade}}
        >
          <span>{p}</span>
        </div>
        <div className="w-5 h-5 rounded flex justify-center items-center" style={{background: tile.shade}}>
          {showAnimal ? (
            <HexGrid assets={assets} animal radius={35} className="" />
          ) : null}
        </div>
      </div>
    );
  }

  let extraStyle = '';
  if (selectable) extraStyle = 'cursor-pointer'
  else if (blurred) extraStyle = blurClass;

  return (
    <div
      className={`group relative flex flex-col justify-center items-center w-45 rounded rounded-lg shadow-sm ${extraStyle}`}
      style={{background: cardGradient}}
      onClick={onClick}
    >
      <div
        className="self-stretch p-1 flex rounded-t-lg items-center justify-between"
        style={{background: topBarGradient}}
      >
        <p className="text-md text-white font-bold ml-2">{content.name}</p>
        <img className="flex-shrink w-[20px] h-[18px] mr-1" src={tile.imageSrc} />
      </div>

      <div className="h-28 -mt-1 p-1 flex items-center justify-center">
        <HexGrid assets={assets} radius={20} card={content} gridBackground={'#ffffff'} />
      </div>

      <div className="flex justify-end gap-2 self-stretch rounded-b-lg pb-2 pr-1 mt-2" style={{background: tile.color}}>
        {pointItems}
      </div>

      {selectable ? (
        <div className="absolute top-0 left-0 w-full h-full rounded-lg bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-30" />
      ) : null}
    </div>
  );
}


export function CardSpaces({game, update}) {

  const selectable = !game.state.cardchosen && game.player.cards.length < 4 &&
    !game.state.cardremoved;

  const handleClick = (card) => {
    game.selectCardSpace(card);
    update();
  };

  const removeCard = (card) => {
    game.removeCard(card);
    update();
  };

  return (
    <SelectablePanel
      message="Select up to one card"
      selectable={selectable && game.state.tileschosen && false}
    >
      <div className="relative flex gap-2 gap-x-8">
        {game.data.cardspaces.map((card, index) => card ? (
          <div key={card} className="relative">
            <Card
              key={card}
              assets={game.assets}
              card={card}
              selectable={selectable}
              onClick={() => selectable && handleClick(card)}
              blurred
            />
            {selectable && game.soloMode ? (
              <button
                className={`absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 bg-[#dfcaaf] active:bg-[#897243] active:text-white p-1 rounded-lg shadow-lg cursor-pointer`}
                onClick={() => removeCard(card)}
              >
                <Remove className="size-7" />
              </button>
            ) : null}
          </div>
        ) : (
          <EmptyCard key={index} message="" white blurred />
        ))}
      </div>
    </SelectablePanel>
  );
}


export function PlayerCards({game, update}) {

  const selectCard = (card) => {
    game.selectActiveCard(card);
    update();
  };

  const content = [];
  for (let i = 0; i < 4; i++) {
    const card = game.player.cards[i];
    const selectable = card && !game.state.activetile &&
      game.getAnimalsAvailable(card) > 0 &&
      (!game.state.activecard || game.state.activecard === card);

    let extraStyle = selectable ? ' cursor-pointer ' : blurClass;

    content.push(
      <div
        key={`${i}-${card || 'empty'}`}
        className={`relative ${extraStyle}`}
        onClick={() => selectable && selectCard(card)}
      >
        {card ? (
          <Card
            key={card}
            assets={game.assets}
            card={card}
            selectable={false}
            onClick={() => null}
            available={game.getAnimalsAvailable(card)}
          />
        ) : (
          <EmptyCard key={i} message="" white />
        )}
        {card && game.state.activecard === card ? (
          <div className="absolute -top-1 -left-1 w-47 h-48 border-2 border-white rounded-md" />
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 justify-center items-center gap-3 p-3 bg-[#c4af99] rounded-xl">
      {content}
    </div>
  );
}
