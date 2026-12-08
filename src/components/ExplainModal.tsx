import React from 'react';
import { X, Cpu, GitCommit, ArrowRight, BrainCircuit } from 'lucide-react';
import { WordPrediction, LstmGateState } from '../types';

interface ExplainModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputText: string;
  topPrediction?: WordPrediction;
  gateState: LstmGateState;
}

export const ExplainModal: React.FC<ExplainModalProps> = ({
  isOpen,
  onClose,
  inputText,
  topPrediction,
  gateState,
}) => {
  if (!isOpen) return null;

  const tokens = inputText.trim().split(/\s+/).filter(Boolean);
  const recentContext = tokens.slice(-3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 text-slate-200 shadow-2xl relative">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <span>🤖</span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">
              Byte's Neural Explanation: Why "{topPrediction?.word || '...'}"?
            </h3>
            <p className="text-[11px] text-slate-400">
              Inside the Keras LSTM Recurrent Cell
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="py-4 space-y-4 text-xs leading-relaxed">
          {/* Step 1: Input Sequence */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase font-mono text-slate-500 mb-1">
              1. Sequential Context Window
            </div>
            <div className="flex items-center gap-1.5 flex-wrap font-mono text-xs">
              {recentContext.length > 0 ? (
                recentContext.map((tok, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-slate-800 text-blue-300 border border-slate-700"
                  >
                    "{tok}"
                  </span>
                ))
              ) : (
                <span className="text-slate-500 italic">No preceding tokens (&lt;START&gt;)</span>
              )}
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 mx-1" />
              <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-semibold">
                Predicts: "{topPrediction?.word}" ({Math.round((topPrediction?.probability || 0) * 100)}%)
              </span>
            </div>
          </div>

          {/* Step 2: Gate Mechanics */}
          <div className="space-y-2">
            <div className="text-[10px] uppercase font-mono text-slate-500">
              2. Active Recurrent Gate Decisions
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                <span className="font-semibold text-amber-400 block">Forget Gate: {Math.round(gateState.forgetGateAvg * 100)}%</span>
                <span className="text-slate-400 text-[10px]">
                  Decides which prior tokens to preserve in memory cell C<sub>t</sub>.
                </span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                <span className="font-semibold text-cyan-400 block">Input Gate: {Math.round(gateState.inputGateAvg * 100)}%</span>
                <span className="text-slate-400 text-[10px]">
                  Assimilates new semantic features from the current token embedding.
                </span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                <span className="font-semibold text-emerald-400 block">Output Gate: {Math.round(gateState.outputGateAvg * 100)}%</span>
                <span className="text-slate-400 text-[10px]">
                  Filters cell state into the hidden vector h<sub>t</sub> passed to Softmax.
                </span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded border border-slate-800">
                <span className="font-semibold text-violet-400 block">Cell State: {gateState.cellStateNorm}</span>
                <span className="text-slate-400 text-[10px]">
                  Continuous highway allowing gradient flow without vanishing.
                </span>
              </div>
            </div>
          </div>

          {/* Step 3: Grammar Engine & LSTM Synergy */}
          <div className="p-3 bg-blue-950/30 rounded-lg border border-blue-900/40 text-[11px] text-blue-200">
            <span className="font-semibold text-white block mb-0.5">
              Why Keras LSTM + Grammar Engine delivers superior predictions:
            </span>
            Raw language models can occasionally predict grammatically mismatched tokens. This engine uses an integrated Syntactic Grammar Layer that validates Part-of-Speech transitions (e.g. auxiliary verbs preceding gerunds or adjectives, modals preceding base verbs) blended with recurrent LSTM temporal memory for fluent, human-like sentences!
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-2 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition"
          >
            Got it, thanks Byte!
          </button>
        </div>
      </div>
    </div>
  );
};
