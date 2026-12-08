import React, { useState } from 'react';
import { DEFAULT_CORPORA } from '../ml/corpora';
import { ModelMetrics } from '../types';
import { Play, CheckCircle2, RefreshCw, BookOpen, Sparkles, TrendingDown } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ModelTrainerProps {
  metrics: ModelMetrics;
  onTrainCorpus: (corpusText: string, epochs: number) => Promise<void>;
  currentCorpusId: string;
  onSelectCorpusId: (id: string) => void;
}

export const ModelTrainer: React.FC<ModelTrainerProps> = ({
  metrics,
  onTrainCorpus,
  currentCorpusId,
  onSelectCorpusId,
}) => {
  const [selectedCorpusId, setSelectedCorpusId] = useState<string>(currentCorpusId);
  const [customText, setCustomText] = useState<string>(
    'machine learning models learn patterns from text\n' +
    'recurrent neural networks predict the next sequence token\n' +
    'the keyboard makes typing faster and more intuitive\n' +
    'tiny robot assists with intelligent suggestions'
  );
  const [epochs, setEpochs] = useState<number>(10);
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingMessage, setTrainingMessage] = useState<string>('');

  const currentCorpus = DEFAULT_CORPORA.find((c) => c.id === selectedCorpusId);

  const handleStartTraining = async () => {
    setIsTraining(true);
    setLossHistory([]);
    setTrainingMessage('Compiling Keras model & preparing tensors...');

    try {
      const textToTrain =
        selectedCorpusId === 'custom'
          ? customText
          : currentCorpus?.text || DEFAULT_CORPORA[0].text;

      await onTrainCorpus(textToTrain, epochs);

      setTrainingMessage('Training completed successfully!');
      try {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {
        // ignore
      }
    } catch (err) {
      console.error(err);
      setTrainingMessage('Training failed. Please check inputs.');
    } finally {
      setIsTraining(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 text-slate-200 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white tracking-tight">
              In-Browser Keras LSTM Training Studio
            </h2>
            <div className="text-[11px] text-slate-400">
              Train or fine-tune neural network weights directly on your device
            </div>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono text-slate-400">Status:</span>{' '}
          <span
            className={`text-xs font-semibold ${
              isTraining ? 'text-amber-400 animate-pulse' : 'text-emerald-400'
            }`}
          >
            {isTraining ? 'Training in Progress' : 'Model Ready'}
          </span>
        </div>
      </div>

      {/* Select Corpus Dataset */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-300">
          Select Training Dataset or Custom Corpus
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {DEFAULT_CORPORA.map((corpus) => (
            <button
              key={corpus.id}
              type="button"
              onClick={() => {
                setSelectedCorpusId(corpus.id);
                onSelectCorpusId(corpus.id);
              }}
              className={`p-3 rounded-lg text-left border transition ${
                selectedCorpusId === corpus.id
                  ? 'bg-slate-800 border-blue-500 shadow-sm'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400'
              }`}
            >
              <div className="text-xs font-semibold text-white">{corpus.name}</div>
              <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                {corpus.description}
              </div>
              <div className="text-[10px] font-mono text-slate-500 mt-2">
                {corpus.sampleCount} sequence samples
              </div>
            </button>
          ))}

          {/* Custom Corpus Option */}
          <button
            type="button"
            onClick={() => setSelectedCorpusId('custom')}
            className={`p-3 rounded-lg text-left border transition ${
              selectedCorpusId === 'custom'
                ? 'bg-slate-800 border-blue-500 shadow-sm'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400'
            }`}
          >
            <div className="text-xs font-semibold text-white">Custom Corpus</div>
            <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
              Paste your own sentences, vocabulary, and phrases
            </div>
            <div className="text-[10px] font-mono text-slate-500 mt-2">
              User-defined text
            </div>
          </button>
        </div>
      </div>

      {/* Custom Text Area if Custom is active */}
      {selectedCorpusId === 'custom' && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-300">
            Custom Training Sentences (one per line):
          </label>
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            rows={4}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Type sentences here..."
          />
        </div>
      )}

      {/* Training Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">Epochs:</span>
          {[5, 10, 20, 30].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setEpochs(num)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                epochs === num
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleStartTraining}
          disabled={isTraining}
          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center gap-2 transition shadow-sm active:scale-95 disabled:opacity-50"
        >
          {isTraining ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Training LSTM ({epochs} Epochs)...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Train Model Now</span>
            </>
          )}
        </button>
      </div>

      {/* Training Live Progress & Loss */}
      {metrics.trainingProgress && isTraining && (
        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300">
              Epoch {metrics.trainingProgress.epoch} of {metrics.trainingProgress.totalEpochs}
            </span>
            <span className="font-mono text-amber-400">
              Loss: {metrics.trainingProgress.loss}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-200"
              style={{
                width: `${(metrics.trainingProgress.epoch / metrics.trainingProgress.totalEpochs) * 100}%`
              }}
            />
          </div>
        </div>
      )}

      {/* Metrics Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-xs font-mono">
        <div>
          <span className="text-[10px] text-slate-500 block">VOCABULARY</span>
          <span className="text-slate-200 font-semibold">{metrics.vocabSize} words</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 block">TOTAL PARAMS</span>
          <span className="text-slate-200 font-semibold">{metrics.totalParams.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 block">LAST LOSS</span>
          <span className="text-emerald-400 font-semibold">
            {metrics.lastLoss ? metrics.lastLoss.toFixed(4) : '0.4120'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 block">TOTAL EPOCHS</span>
          <span className="text-slate-200 font-semibold">{metrics.epochsTrained}</span>
        </div>
      </div>
    </div>
  );
};
