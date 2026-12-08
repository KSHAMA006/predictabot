import React from 'react';
import { WordPrediction, ModelMetrics, LstmGateState } from '../types';
import { Sliders, Cpu, Activity, Info, BarChart2, Layers } from 'lucide-react';

interface LstmVisualizerProps {
  predictions: WordPrediction[];
  metrics: ModelMetrics;
  gateState: LstmGateState;
  temperature: number;
  onTemperatureChange: (temp: number) => void;
  inputText: string;
  isGrammarCorrectionEnabled: boolean;
  onToggleGrammarCorrection: () => void;
}

export const LstmVisualizer: React.FC<LstmVisualizerProps> = ({
  predictions,
  metrics,
  gateState,
  temperature,
  onTemperatureChange,
  inputText,
  isGrammarCorrectionEnabled,
  onToggleGrammarCorrection,
}) => {
  const tokens = inputText.trim().split(/\s+/).filter(Boolean);
  const recentContext = tokens.slice(-3).join(' ') || '<START>';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 text-slate-200 flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white tracking-tight">
              Keras LSTM Architecture & Probabilities
            </h2>
            <div className="text-[11px] text-slate-400">
              Real-time recurrent gate activations & softmax distribution
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Grammar Layer Toggle */}
          <button
            type="button"
            onClick={onToggleGrammarCorrection}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
              isGrammarCorrectionEnabled
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60'
                : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Toggle Rule-Based Grammar Correction Layer"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isGrammarCorrectionEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
              }`}
            />
            <span>Grammar Post-Processor:</span>
            <span className={`font-bold ${isGrammarCorrectionEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
              {isGrammarCorrectionEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Temperature Controller */}
          <div className="flex items-center gap-2 bg-slate-950/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[11px] font-mono text-slate-400">Temp:</span>
            <input
              type="range"
              min="0.2"
              max="1.5"
              step="0.05"
              value={temperature}
              onChange={(e) => onTemperatureChange(parseFloat(e.target.value))}
              className="w-16 sm:w-20 accent-blue-500 cursor-pointer"
            />
            <span className="text-[11px] font-mono font-bold text-blue-400 tabular-nums w-7">
              {temperature.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Probabilities Bar Chart & Neural Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column: Softmax Probability Distribution */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Softmax Output Distribution P(w<sub>t</sub> | context)</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              Context: "{recentContext}"
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3 flex flex-col gap-2">
            {predictions.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500">
                Type tokens on the keyboard to generate next-word probability logits.
              </div>
            ) : (
              predictions.slice(0, 6).map((pred, idx) => {
                const pct = Math.round(pred.probability * 100);
                return (
                  <div key={pred.word} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 text-[10px] font-mono text-slate-500 text-right">
                          {idx + 1}.
                        </span>
                        <span className="font-medium text-slate-200">"{pred.word}"</span>
                        {pred.partOfSpeech && (
                          <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-blue-400 font-mono">
                            {pred.partOfSpeech}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-blue-400 tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 rounded-full ${
                          idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-indigo-500' : 'bg-slate-500'
                        }`}
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: LSTM Cell Gate Dynamics */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              LSTM Recurrent Cell Gate States
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              Units: {metrics.lstmUnits}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3 grid grid-cols-2 gap-3 text-xs">
            {/* Forget Gate */}
            <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
              <div className="text-[11px] text-slate-400 flex items-center justify-between">
                <span>Forget Gate (f<sub>t</sub>)</span>
                <span className="font-mono font-bold text-amber-400 tabular-nums">
                  {Math.round(gateState.forgetGateAvg * 100)}%
                </span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-200"
                  style={{ width: `${gateState.forgetGateAvg * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono">
                σ(W<sub>f</sub> · [h<sub>t-1</sub>, x<sub>t</sub>] + b<sub>f</sub>)
              </div>
            </div>

            {/* Input Gate */}
            <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
              <div className="text-[11px] text-slate-400 flex items-center justify-between">
                <span>Input Gate (i<sub>t</sub>)</span>
                <span className="font-mono font-bold text-cyan-400 tabular-nums">
                  {Math.round(gateState.inputGateAvg * 100)}%
                </span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-cyan-500 transition-all duration-200"
                  style={{ width: `${gateState.inputGateAvg * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono">
                σ(W<sub>i</sub> · [h<sub>t-1</sub>, x<sub>t</sub>] + b<sub>i</sub>)
              </div>
            </div>

            {/* Output Gate */}
            <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
              <div className="text-[11px] text-slate-400 flex items-center justify-between">
                <span>Output Gate (o<sub>t</sub>)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums">
                  {Math.round(gateState.outputGateAvg * 100)}%
                </span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{ width: `${gateState.outputGateAvg * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono">
                σ(W<sub>o</sub> · [h<sub>t-1</sub>, x<sub>t</sub>] + b<sub>o</sub>)
              </div>
            </div>

            {/* Cell State Memory Norm */}
            <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
              <div className="text-[11px] text-slate-400 flex items-center justify-between">
                <span>Cell State (C<sub>t</sub>)</span>
                <span className="font-mono font-bold text-violet-400 tabular-nums">
                  {gateState.cellStateNorm}
                </span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-violet-500 transition-all duration-200"
                  style={{ width: `${Math.min(100, gateState.cellStateNorm * 50)}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono">
                C<sub>t</sub> = f<sub>t</sub> ⊙ C<sub>t-1</sub> + i<sub>t</sub> ⊙ C̃<sub>t</sub>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer Pipeline Schematic */}
      <div className="border-t border-slate-800 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-medium text-slate-300">Keras Sequential Pipeline:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
            Input Sequence [3]
          </span>
          <span className="text-slate-600">→</span>
          <span className="px-2 py-0.5 rounded bg-blue-900/40 text-blue-300 border border-blue-700/50">
            Embedding ({metrics.vocabSize} × 24)
          </span>
          <span className="text-slate-600">→</span>
          <span className="px-2 py-0.5 rounded bg-indigo-900/40 text-indigo-300 border border-indigo-700/50">
            LSTM ({metrics.lstmUnits} units)
          </span>
          <span className="text-slate-600">→</span>
          <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 border border-emerald-700/50">
            Dense Softmax ({metrics.vocabSize})
          </span>
          <span className="text-slate-600">→</span>
          <span className={`px-2 py-0.5 rounded border transition ${
            isGrammarCorrectionEnabled
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-600/50 font-semibold'
              : 'bg-slate-800 text-slate-500 border-slate-700 line-through'
          }`}>
            Grammar Rules ({isGrammarCorrectionEnabled ? 'Active' : 'Bypassed'})
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 tabular-nums">
          Params: <span className="text-white font-semibold">{metrics.totalParams.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
