import React, { useState } from 'react';
import { WordPrediction } from '../types';
import { soundService } from '../audio/sound';
import { Sparkles, Bot, Zap, HelpCircle, MessageSquareText, ChevronUp, ChevronDown } from 'lucide-react';

interface RobotAssistantProps {
  predictions: WordPrediction[];
  onSelectWord: (word: string) => void;
  inputText: string;
  onAutoCompleteSequence: () => void;
  onExplainPrediction?: () => void;
  onOpenChat?: () => void;
  isGeneratingSequence?: boolean;
  isGrammarCorrectionEnabled?: boolean;
}

export const RobotAssistant: React.FC<RobotAssistantProps> = ({
  predictions,
  onSelectWord,
  inputText,
  onAutoCompleteSequence,
  onExplainPrediction,
  onOpenChat,
  isGeneratingSequence = false,
  isGrammarCorrectionEnabled = true,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [robotMood, setRobotMood] = useState<'happy' | 'thinking' | 'excited'>('happy');

  const topWord = predictions[0]?.word;
  const topProb = predictions[0] ? Math.round(predictions[0].probability * 100) : 0;
  const tokens = inputText.trim().split(/\s+/).filter(Boolean);
  const hasText = tokens.length > 0;

  const handleWordClick = (word: string) => {
    soundService.playKeyClick('prediction');
    setRobotMood('excited');
    setTimeout(() => setRobotMood('happy'), 1000);
    onSelectWord(word);
  };

  const getRobotMessage = () => {
    if (isGeneratingSequence) {
      return '🤖 Generating grammatically sound LSTM sequence tokens...';
    }
    if (!hasText) {
      return isGrammarCorrectionEnabled
        ? "Hi there! I'm Byte 🤖. Grammar correction layer is ON — type to see natural predictions!"
        : "Hi there! I'm Byte 🤖. Grammar correction layer is OFF — showing raw model probabilities!";
    }
    const topPos = predictions[0]?.partOfSpeech;
    const lastTok = tokens[tokens.length - 1];

    if (!isGrammarCorrectionEnabled) {
      return `Raw Model: Following "${lastTok}", top uncorrected token is "${topWord}" (${topProb}%)`;
    }

    if (topWord && topPos) {
      return `Grammar: After "${lastTok}", expecting [${topPos}]: "${topWord}" (${topProb}%)`;
    }
    if (topProb >= 40) {
      return `I'm ${topProb}% confident your next word is "${topWord}"!`;
    }
    if (topWord) {
      return `Based on "${lastTok}", my Keras LSTM neural network suggests:`;
    }
    return 'Listening to your input tokens...';
  };

  return (
    <div className="w-full bg-slate-950/80 border-t border-slate-800/80 px-3 py-2 text-slate-200 select-none backdrop-blur-sm transition-all">
      <div className="flex items-center justify-between gap-2">
        {/* Tiny Robot Avatar & Dynamic Speech Bubble */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {/* Animated Tiny Robot Emoji */}
          <div
            className="relative cursor-pointer group flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 border border-slate-700 hover:border-blue-500 shadow-sm shrink-0 transition"
            onClick={() => {
              soundService.playRobotChirp();
              setRobotMood((m) => (m === 'happy' ? 'excited' : 'happy'));
            }}
            title="Click Byte for a chirp!"
          >
            <span
              className={`text-lg transition-transform duration-300 ${
                isGeneratingSequence ? 'animate-bounce' : 'group-hover:scale-110'
              }`}
            >
              🤖
            </span>
            {topProb >= 40 && !isGeneratingSequence && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping" />
            )}
          </div>

          {/* Speech Bubble */}
          <div className="min-w-0 flex-1">
            <div className="text-xs text-slate-300 leading-snug truncate flex items-center gap-1.5">
              <span className="font-semibold text-blue-400 shrink-0">Byte:</span>
              <span className="truncate">{getRobotMessage()}</span>
              {predictions[0]?.grammarTip && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-900/40 text-blue-300 font-mono shrink-0 hidden sm:inline">
                  {predictions[0].grammarTip}
                </span>
              )}
            </div>

            {/* In-Bubble Quick Word Suggestions */}
            {hasText && predictions.length > 0 && !isGeneratingSequence && (
              <div className="flex items-center gap-1.5 mt-1 overflow-x-auto scrollbar-none">
                {predictions.slice(0, 3).map((pred) => (
                  <button
                    key={`robot-${pred.word}`}
                    type="button"
                    onClick={() => handleWordClick(pred.word)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-300 border border-slate-700/80 transition active:scale-95 shrink-0"
                    title={pred.grammarTip || pred.partOfSpeech}
                  >
                    <span>{pred.word}</span>
                    <span className="text-[9px] font-mono opacity-70">
                      {Math.round(pred.probability * 100)}%
                    </span>
                  </button>
                ))}
                {/* Multi-word smart phrase shortcut */}
                {predictions.length >= 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playKeyClick('prediction');
                      onSelectWord(predictions[0].word);
                      setTimeout(() => {
                        if (predictions[1]) onSelectWord(predictions[1].word);
                      }, 100);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-900/40 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-700/60 transition active:scale-95 shrink-0"
                    title="Insert two-word phrase"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>"{predictions[0].word} {predictions[1]?.word}"</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Auto-Complete Sequence Button */}
          <button
            type="button"
            onClick={onAutoCompleteSequence}
            disabled={isGeneratingSequence}
            className="px-2 py-1 rounded text-[11px] font-medium bg-blue-600/90 hover:bg-blue-600 text-white flex items-center gap-1 transition active:scale-95 disabled:opacity-50"
            title="Auto-complete next 5 words using LSTM model"
          >
            <Zap className="w-3 h-3" />
            <span className="hidden sm:inline">Auto-Type</span>
          </button>

          {/* Explain Prediction Button */}
          {onExplainPrediction && (
            <button
              type="button"
              onClick={onExplainPrediction}
              className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
              title="Explain why the LSTM model predicted this"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Chat with Byte trigger */}
          {onOpenChat && (
            <button
              type="button"
              onClick={onOpenChat}
              className="p-1 rounded text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition"
              title="Chat with Byte"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
