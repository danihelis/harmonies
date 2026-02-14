import { useState, useRef, useEffect } from 'react';


export function Button({label, onClick, disabled, className, Icon, rotate}) {

  let extraStyle = '';
  if (disabled && label != 'sUndo') extraStyle = 'bg-[#c4af99] text-[#dfcaaf]';
  else extraStyle = 'cursor-pointer active:bg-[#897243] bg-[#3c3523] text-white';

  if (rotate === 'left' || rotate === 'right') extraStyle += ' flex-col p-4 px-2 ';
  else extraStyle += ' p-2 px-4 ';

  let textClass = rotate === 'right' ? '[writing-mode:vertical-lr]' :
    rotate === 'left' ? '[writing-mode:sideways-lr]' : '';

  return (
    <button
      className={`flex justify-center items-center gap-2 rounded text-lg uppercase shadow-md/15 ${extraStyle} ${className}`}
      onClick={() => !disabled && onClick && onClick()}
      disabled={disabled}
    >
      {Icon ? <Icon className="size-5" /> : null}
      <span className={textClass}>{label}</span>
    </button>
  );
}


export function SelectablePanel({children, selectable, message, cancellable,
    onCancel, dark}) {

  const extraStyle = !selectable ? '' :
    `border border-dashed border-2 ${dark ? 'border-black' : 'border-white'}`;

  return (
    <div className={`relative p-2 ${extraStyle}`}>
      {children}
      {selectable && message ? (
        <p className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-2 z-1 ${dark ? 'bg-black text-white' : 'bg-white text-black'}`}>
          {message}
        </p>
      ) : null}
      {selectable && cancellable ? (
        <div
          className="absolute right-0 top-0 flex justify-center items-center bg-red-500 translate-x-1/2 -translate-y-1/2 text-white text-2xl rounded-full w-10 h-10 cursor-pointer"
          onClick={() => onCancel && onCancel()}
          title="Cancel"
        >
          ❌︎
        </div>
      ) : null}
    </div>
  );
}
