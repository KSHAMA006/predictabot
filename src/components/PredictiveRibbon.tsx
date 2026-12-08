import React from 'react';
import { WordPrediction } from '../types';
import { soundService } from '../audio/sound';
import { ChevronRight, Sparkles } from 'lucide-react';

interface PredictiveRibbonProps {
  predictions: WordPrediction[];
  onSelectWord: (word: string) => void;
  isLoading?: boolean;
  activePrefix?: string;
  onShowMore?: () => void;
  showAllSuggestions?: boolean;
}

export const PredictiveRibbon: React.FC<PredictiveRibbonProps> = ({
  predictions,
  onSelectWord,
  isLoading = false,
  activePrefix = '',
  onShowMore,
  showAllSuggestions = false,
}) => {
  // If no predictions, provide gentle empty hints
  const displayPredictions = predictions.length > 0 ? predictions : [
    { word: 'the', probability: 0.35, rank: 1, confidence: 'medium' as const },
    { word: 'i', probability: 0.28, rank: 2, confidence: 'medium' as const },
    { word: 'to', probability: 0.21, rank: 3, confidence: 'low' as const },
  ];

  const handleWordClick = (word: string) => {
    soundService.playKeyClick('prediction');
    onSelectWord(word);
  };

  // Modern phone keyboards display 3 primary candidate slots:
  // Slot 0 (Left: Alternate 1)
  // Slot 1 (Center: Highest confidence / Top 1 - often quoted or highlighted)
  // Slot 2 (Right: Alternate 2)
  const top1 = displayPredictions[0];
  const top2 = displayPredictions[1] || displayPredictions[0];
  const top3 = displayPredictions[2] || (displayPredictions.length > 1 ? displayPredictions[1] : displayPredictions[0]);

  return (
    <div className="w-full bg-slate-900/95 border-b border-slate-800 text-slate-100 select-none">
      {/* 3-Slot Predictive Suggestion Bar */}
      <div className="flex items-center justify-between h-11 px-2 gap-1.5 font-sans">
        {/* Slot 1: Left Alternate */}
        <button
          type="button"
          onClick={() => handleWordClick(top2.word)}
          className="flex-1 min-w-0 h-8 px-2 flex items-center justify-center gap-1 rounded bg-slate-800/60 hover:bg-slate-700/80 active:scale-95 transition text-xs font-medium text-slate-300 truncate"
          title={`Probability: ${(top2.probability * 100).toFixed(1)}%`}
        >
          <span className="truncate">{top2.word}</span>
          <span className="text-[10px] text-slate-500 font-mono">
            {Math.round(top2.probability * 100)}%
          </span>
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-slate-800" />

        {/* Slot 2: Top Prediction (Center / Prominent) */}
        <button
          type="button"
          onClick={() => handleWordClick(top1.word)}
          className={`flex-[1.2] min-w-0 h-9 px-3 flex items-center justify-center gap-1.5 rounded-md active:scale-95 transition text-sm font-semibold truncate shadow-sm ${
            top1.confidence === 'high'
              ? 'bg-blue-600 text-white hover:bg-blue-500'
              : 'bg-slate-700 text-white hover:bg-slate-600'
          }`}
          title={`Top prediction: ${(top1.probability * 100).toFixed(1)}%`}
        >
          {top1.confidence === 'high' && (
            <Sparkles className="w-3 h-3 text-blue-200 shrink-0 animate-pulse" />
          )}
          <span className="truncate">"{top1.word}"</span>
          <span className="text-[10px] font-mono opacity-80 shrink-0">
            {Math.round(top1.probability * 100)}%
          </span>
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-slate-800" />

        {/* Slot 3: Right Alternate */}
        <button
          type="button"
          onClick={() => handleWordClick(top3.word)}
          className="flex-1 min-w-0 h-8 px-2 flex items-center justify-center gap-1 rounded bg-slate-800/60 hover:bg-slate-700/80 active:scale-95 transition text-xs font-medium text-slate-300 truncate"
          title={`Probability: ${(top3.probability * 100).toFixed(1)}%`}
        >
          <span className="truncate">{top3.word}</span>
          <span className="text-[10px] text-slate-500 font-mono">
            {Math.round(top3.probability * 100)}%
          </span>
        </button>

        {/* More suggestions drawer toggle */}
        {onShowMore && (
          <button
            type="button"
            onClick={onShowMore}
            className="w-7 h-8 flex items-center justify-center rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
            title="Show more predictions"
          >
            <ChevronRight
              className={`w-4 h-4 transition-transform ${showAllSuggestions ? 'rotate-90' : ''}`}
            />
          </button>
        )}
      </div>

      {/* Expanded Predictions Strip (Rank 4 to 8) */}
      {showAllSuggestions && predictions.length > 3 && (
        <div className="flex items-center gap-1 px-2 pb-2 overflow-x-auto scrollbar-none border-t border-slate-800/60 pt-1.5 bg-slate-950/40">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono mr-1 shrink-0">
            Next:
          </span>
          {predictions.slice(3).map((pred) => (
            <button
              key={`${pred.word}-${pred.rank}`}
              type="button"
              onClick={() => handleWordClick(pred.word)}
              className="px-2.5 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 shrink-0 active:scale-95"
              title={`Probability: ${(pred.probability * 100).toFixed(1)}% ${pred.partOfSpeech ? `(${pred.partOfSpeech})` : ''}`}
            >
              <span>{pred.word}</span>
              {pred.partOfSpeech && (
                <span className="text-[9px] text-blue-400/80 font-mono">
                  {pred.partOfSpeech}
                </span>
              )}
              <span className="text-[9px] text-slate-500 font-mono">
                {Math.round(pred.probability * 100)}%
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
