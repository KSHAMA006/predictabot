import React, { useState, useEffect, useCallback } from 'react';
import { soundService } from '../audio/sound';
import { Delete, ArrowBigUp, Globe, CornerDownLeft, Smile } from 'lucide-react';
import { KeyboardLayout, KeyboardTheme } from '../types';

interface VirtualKeyboardProps {
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
  onReturn: () => void;
  theme?: KeyboardTheme;
  activeKeyHighlight?: string | null;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onSpace,
  onReturn,
  theme = 'ios',
  activeKeyHighlight,
}) => {
  const [layout, setLayout] = useState<KeyboardLayout>('letters');
  const [isShiftActive, setIsShiftActive] = useState<boolean>(true); // start capitalized
  const [isCapsLock, setIsCapsLock] = useState<boolean>(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState<boolean>(false);

  // Rows for letter layout
  const letterRow1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const letterRow2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const letterRow3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

  // Rows for number layout
  const numberRow1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const numberRow2 = ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'];
  const numberRow3 = ['.', ',', '?', '!', "'", '#', '%'];

  // Rows for symbols layout
  const symbolRow1 = ['[', ']', '{', '}', '#', '%', '^', '*', '+', '='];
  const symbolRow2 = ['_', '\\', '|', '~', '<', '>', '€', '£', '¥', '•'];
  const symbolRow3 = ['.', ',', '?', '!', "'", '-', '/'];

  const emojis = ['😊', '🤖', '👍', '❤️', '🔥', '✨', '💡', '🚀', '🧠', '🎉', '☕', '🙌'];

  const handleKeyTap = (char: string) => {
    soundService.playKeyClick('char');
    setPressedKey(char);
    setTimeout(() => setPressedKey(null), 120);

    const outputChar = (isShiftActive || isCapsLock) ? char.toUpperCase() : char.toLowerCase();
    onKeyPress(outputChar);

    if (isShiftActive && !isCapsLock) {
      setIsShiftActive(false);
    }
  };

  const handleBackspaceTap = () => {
    soundService.playKeyClick('backspace');
    setPressedKey('backspace');
    setTimeout(() => setPressedKey(null), 120);
    onBackspace();
  };

  const handleSpaceTap = () => {
    soundService.playKeyClick('space');
    setPressedKey('space');
    setTimeout(() => setPressedKey(null), 120);
    onSpace();
  };

  const handleReturnTap = () => {
    soundService.playKeyClick('char');
    setPressedKey('return');
    setTimeout(() => setPressedKey(null), 120);
    onReturn();
  };

  const toggleShift = () => {
    soundService.playKeyClick('char');
    if (isShiftActive) {
      if (!isCapsLock) {
        setIsCapsLock(true);
      } else {
        setIsShiftActive(false);
        setIsCapsLock(false);
      }
    } else {
      setIsShiftActive(true);
      setIsCapsLock(false);
    }
  };

  return (
    <div className="w-full bg-slate-900/95 border-t border-slate-800 p-1.5 pb-3 select-none flex flex-col gap-1.5">
      {/* Quick Emoji Strip (when opened) */}
      {showEmojiPicker && (
        <div className="flex items-center gap-2 p-1.5 bg-slate-800/90 rounded-lg overflow-x-auto scrollbar-none mb-1 border border-slate-700/60">
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                soundService.playKeyClick('char');
                onKeyPress(emoji);
                setShowEmojiPicker(false);
              }}
              className="text-lg p-1 hover:scale-125 transition-transform"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Row 1 */}
      <div className="flex justify-center gap-1 w-full">
        {(layout === 'letters' ? letterRow1 : layout === 'numbers' ? numberRow1 : symbolRow1).map(
          (char) => {
            const display = (isShiftActive || isCapsLock) && layout === 'letters' ? char.toUpperCase() : char;
            const isPressed = pressedKey === char || activeKeyHighlight?.toLowerCase() === char.toLowerCase();
            return (
              <button
                key={char}
                type="button"
                onClick={() => handleKeyTap(char)}
                className={`flex-1 max-w-[42px] h-10 rounded-md font-medium text-sm transition-all duration-75 flex items-center justify-center shadow-sm ${
                  isPressed
                    ? 'bg-blue-600 text-white scale-95'
                    : 'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-600'
                }`}
              >
                {display}
              </button>
            );
          }
        )}
      </div>

      {/* Row 2 */}
      <div className="flex justify-center gap-1 w-full px-2 sm:px-4">
        {(layout === 'letters' ? letterRow2 : layout === 'numbers' ? numberRow2 : symbolRow2).map(
          (char) => {
            const display = (isShiftActive || isCapsLock) && layout === 'letters' ? char.toUpperCase() : char;
            const isPressed = pressedKey === char || activeKeyHighlight?.toLowerCase() === char.toLowerCase();
            return (
              <button
                key={char}
                type="button"
                onClick={() => handleKeyTap(char)}
                className={`flex-1 max-w-[42px] h-10 rounded-md font-medium text-sm transition-all duration-75 flex items-center justify-center shadow-sm ${
                  isPressed
                    ? 'bg-blue-600 text-white scale-95'
                    : 'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-600'
                }`}
              >
                {display}
              </button>
            );
          }
        )}
      </div>

      {/* Row 3 (Shift + Row 3 + Backspace) */}
      <div className="flex justify-center gap-1 w-full">
        {/* Shift or #+= Toggle */}
        {layout === 'letters' ? (
          <button
            type="button"
            onClick={toggleShift}
            className={`w-11 h-10 rounded-md flex items-center justify-center transition-all ${
              isCapsLock
                ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                : isShiftActive
                ? 'bg-slate-600 text-white'
                : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
            }`}
            title="Shift / Caps Lock"
          >
            <ArrowBigUp className={`w-4 h-4 ${isCapsLock ? 'fill-current' : ''}`} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setLayout((l) => (l === 'numbers' ? 'symbols' : 'numbers'))}
            className="w-11 h-10 rounded-md bg-slate-700/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center"
          >
            {layout === 'numbers' ? '#+=' : '123'}
          </button>
        )}

        {/* Row 3 Keys */}
        {(layout === 'letters' ? letterRow3 : layout === 'numbers' ? numberRow3 : symbolRow3).map(
          (char) => {
            const display = (isShiftActive || isCapsLock) && layout === 'letters' ? char.toUpperCase() : char;
            const isPressed = pressedKey === char || activeKeyHighlight?.toLowerCase() === char.toLowerCase();
            return (
              <button
                key={char}
                type="button"
                onClick={() => handleKeyTap(char)}
                className={`flex-1 max-w-[42px] h-10 rounded-md font-medium text-sm transition-all duration-75 flex items-center justify-center shadow-sm ${
                  isPressed
                    ? 'bg-blue-600 text-white scale-95'
                    : 'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-600'
                }`}
              >
                {display}
              </button>
            );
          }
        )}

        {/* Backspace Button */}
        {(() => {
          const isBsActive = pressedKey === 'backspace' || activeKeyHighlight?.toLowerCase() === 'backspace';
          return (
            <button
              type="button"
              onClick={handleBackspaceTap}
              className={`w-11 h-10 rounded-md flex items-center justify-center transition-all shadow-sm ${
                isBsActive
                  ? 'bg-red-600 text-white scale-95 ring-2 ring-red-400'
                  : 'bg-slate-700/80 hover:bg-slate-700 text-slate-200'
              }`}
              title="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>
          );
        })()}
      </div>

      {/* Row 4 (123 / Emoji / Space Bar / Period / Return) */}
      <div className="flex justify-center gap-1.5 w-full">
        {/* Layout Switcher (123 / ABC) */}
        <button
          type="button"
          onClick={() => {
            soundService.playKeyClick('char');
            setLayout((l) => (l === 'letters' ? 'numbers' : 'letters'));
          }}
          className="w-12 h-10 rounded-md bg-slate-700/90 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center"
        >
          {layout === 'letters' ? '123' : 'ABC'}
        </button>

        {/* Emoji Button */}
        <button
          type="button"
          onClick={() => {
            soundService.playKeyClick('char');
            setShowEmojiPicker((p) => !p);
          }}
          className={`w-9 h-10 rounded-md flex items-center justify-center transition ${
            showEmojiPicker ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700'
          }`}
          title="Emojis"
        >
          <Smile className="w-4 h-4" />
        </button>

        {/* Space Bar */}
        {(() => {
          const isSpaceActive =
            pressedKey === 'space' ||
            activeKeyHighlight === ' ' ||
            activeKeyHighlight?.toLowerCase() === 'space';
          return (
            <button
              type="button"
              onClick={handleSpaceTap}
              className={`flex-1 h-10 rounded-md font-medium text-xs transition-all duration-75 flex items-center justify-center shadow-sm ${
                isSpaceActive
                  ? 'bg-blue-600 text-white scale-[0.98] ring-2 ring-blue-400'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <span className="text-[11px] font-mono tracking-wide text-slate-300">
                space · Keras LSTM
              </span>
            </button>
          );
        })()}

        {/* Quick Period (.) Button */}
        {(() => {
          const isPeriodActive = pressedKey === '.' || activeKeyHighlight === '.';
          return (
            <button
              type="button"
              onClick={() => handleKeyTap('.')}
              className={`w-9 h-10 rounded-md font-bold text-base flex items-center justify-center transition-all ${
                isPeriodActive
                  ? 'bg-blue-600 text-white scale-95 ring-2 ring-blue-400'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
              }`}
            >
              .
            </button>
          );
        })()}

        {/* Return / Send Button */}
        {(() => {
          const isReturnActive =
            pressedKey === 'return' ||
            activeKeyHighlight?.toLowerCase() === 'enter' ||
            activeKeyHighlight?.toLowerCase() === 'return';
          return (
            <button
              type="button"
              onClick={handleReturnTap}
              className={`w-14 h-10 rounded-md font-semibold text-xs flex items-center justify-center transition-all shadow-sm ${
                isReturnActive
                  ? 'bg-emerald-500 text-white scale-95 ring-2 ring-emerald-300'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
              title="Return / Send"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          );
        })()}
      </div>
    </div>
  );
};
