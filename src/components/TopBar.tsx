import React from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Cpu, RefreshCw } from 'lucide-react';
import { soundService } from '../audio/sound';

interface TopBarProps {
  activeView: 'app' | 'visualizer' | 'training';
  onViewChange: (view: 'app' | 'visualizer' | 'training') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReset: () => void;
  isGrammarCorrectionEnabled: boolean;
  onToggleGrammarCorrection: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onViewChange,
  soundEnabled,
  onToggleSound,
  onReset,
  isGrammarCorrectionEnabled,
  onToggleGrammarCorrection,
}) => {
  return (
    <header className="w-full bg-slate-950/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <div className="flex items-center gap-2">
          <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
            <span className="text-blue-500">KerasLSTM</span>
            <span className="text-slate-400 font-normal">NextWord</span>
          </span>
        </div>

        {/* Zone 2: Clean Navigation Links (Interactive tabs) */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => onViewChange('app')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
              activeView === 'app'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Predictive Keyboard
          </button>
          <button
            type="button"
            onClick={() => onViewChange('visualizer')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
              activeView === 'visualizer'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Neural Visualizer</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('training')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
              activeView === 'training'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Model Training</span>
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-2">
          {/* Grammar Correction Layer Toggle */}
          <button
            type="button"
            onClick={onToggleGrammarCorrection}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
              isGrammarCorrectionEnabled
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50 hover:bg-emerald-900/50'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title={
              isGrammarCorrectionEnabled
                ? 'Grammar Correction Layer: ENABLED (Lightweight rule-based post-processor active)'
                : 'Grammar Correction Layer: DISABLED (Raw uncorrected model probabilities)'
            }
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isGrammarCorrectionEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
              }`}
            />
            <span className="hidden md:inline">Grammar Layer:</span>
            <span className={`font-bold ${isGrammarCorrectionEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
              {isGrammarCorrectionEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className={`p-2 rounded-lg border transition ${
              soundEnabled
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-blue-500'
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title={soundEnabled ? 'Mute keyboard clicks' : 'Enable audio haptics'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-blue-400" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Reset App */}
          <button
            type="button"
            onClick={onReset}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition"
            title="Reset text and conversation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
