import { useState, useEffect, useCallback } from 'react';
import { lstmPredictor } from './ml/lstmModel';
import { soundService } from './audio/sound';
import { TopBar } from './components/TopBar';
import { PredictiveWorkspace } from './components/PredictiveWorkspace';
import { LstmVisualizer } from './components/LstmVisualizer';
import { ModelTrainer } from './components/ModelTrainer';
import { ExplainModal } from './components/ExplainModal';
import { Sparkles, Cpu, Layers, HelpCircle, Terminal, Bot } from 'lucide-react';

export default function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  const [inputText, setInputText] = useState('How are you doing');
  const [predictions, setPredictions] = useState([]);
  const [gateState, setGateState] = useState({
    forgetGateAvg: 0.65,
    inputGateAvg: 0.72,
    outputGateAvg: 0.68,
    cellStateNorm: 1.15,
    hiddenStateNorm: 0.88,
  });
  const [metrics, setMetrics] = useState(lstmPredictor.getMetrics());
  const [temperature, setTemperature] = useState(0.7);
  const [currentCorpusId, setCurrentCorpusId] = useState('daily_chat');
  const [activeView, setActiveView] = useState('app');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isGeneratingSequence, setIsGeneratingSequence] = useState(false);
  const [isExplainModalOpen, setIsExplainModalOpen] = useState(false);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [isGrammarCorrectionEnabled, setIsGrammarCorrectionEnabled] = useState(true);

  // Chat message history
  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      sender: 'robot',
      text: "Hello! I'm Byte 🤖, your Keras LSTM typing companion. Start typing or tap words in the predictive bar!",
      timestamp: '10:00 AM'
    },
    {
      id: 'msg-2',
      sender: 'user',
      text: 'How does next word prediction work?',
      timestamp: '10:01 AM'
    },
    {
      id: 'msg-3',
      sender: 'robot',
      text: 'My LSTM neural network processes sequential token vectors through recurrent memory gates, then softmax predicts the most probable next word!',
      timestamp: '10:01 AM'
    }
  ]);

  // Track initialization
  useEffect(() => {
    let isMounted = true;
    const initModel = async () => {
      try {
        await lstmPredictor.initialize('daily_chat');
        if (isMounted) {
          setMetrics(lstmPredictor.getMetrics());
          setIsInitializing(false);
          updatePredictions('How are you doing');
        }
      } catch (err) {
        console.error('Failed to initialize LSTM model:', err);
        if (isMounted) {
          setIsInitializing(false);
          updatePredictions('How are you doing');
        }
      }
    };
    initModel();
    return () => {
      isMounted = false;
    };
  }, []);

  // Update predictions based on current input text
  const updatePredictions = useCallback(
    async (text) => {
      const endsWithSpace = text.endsWith(' ');
      const trimmed = text.trim();

      let contextText = trimmed;
      let prefix = '';

      if (!endsWithSpace && trimmed.length > 0) {
        const lastSpaceIdx = text.lastIndexOf(' ');
        if (lastSpaceIdx === -1) {
          prefix = text;
          contextText = '';
        } else {
          prefix = text.slice(lastSpaceIdx + 1);
          contextText = text.slice(0, lastSpaceIdx);
        }
      }

      const preds = await lstmPredictor.predictNextWords(contextText, prefix, 8);
      const gates = lstmPredictor.getGateInspection(contextText || prefix);

      setPredictions(preds);
      setGateState(gates);
    },
    []
  );

  // Re-predict when input changes
  const handleInputChange = (newText) => {
    setInputText(newText);
    updatePredictions(newText);
  };

  // User taps a predicted word
  const handleSelectWord = (word) => {
    const endsWithSpace = inputText.endsWith(' ');
    let nextText = '';

    if (inputText.length === 0) {
      nextText = word + ' ';
    } else if (endsWithSpace) {
      nextText = inputText + word + ' ';
    } else {
      const lastSpaceIdx = inputText.lastIndexOf(' ');
      if (lastSpaceIdx === -1) {
        nextText = word + ' ';
      } else {
        nextText = inputText.slice(0, lastSpaceIdx + 1) + word + ' ';
      }
    }

    setInputText(nextText);
    updatePredictions(nextText);
  };

  // Temperature update
  const handleTemperatureChange = (temp) => {
    setTemperature(temp);
    lstmPredictor.temperature = temp;
    updatePredictions(inputText);
  };

  // Auto-complete multi-step continuation using LSTM
  const handleAutoCompleteSequence = async () => {
    if (isGeneratingSequence) return;
    setIsGeneratingSequence(true);

    try {
      let currentSeq = inputText;
      if (!currentSeq.endsWith(' ') && currentSeq.length > 0) {
        currentSeq += ' ';
      }

      const stepsToGenerate = 5;
      for (let i = 0; i < stepsToGenerate; i++) {
        const preds = await lstmPredictor.predictNextWords(currentSeq.trim(), '', 3);
        if (preds.length === 0) break;

        // Pick top predicted word
        const nextWord = preds[0].word;
        currentSeq = currentSeq + nextWord + ' ';
        setInputText(currentSeq);
        setPredictions(preds);
        soundService.playKeyClick('prediction');

        // Delay for typing animation effect
        await new Promise((r) => setTimeout(r, 220));
      }

      soundService.playRobotChirp();
      updatePredictions(currentSeq);
    } finally {
      setIsGeneratingSequence(false);
    }
  };

  // Train on corpus
  const handleTrainCorpus = async (corpusText, epochs) => {
    await lstmPredictor.trainOnCorpus(corpusText, epochs, (progress) => {
      setMetrics({
        ...lstmPredictor.getMetrics(),
        trainingProgress: progress,
      });
    });
    setMetrics(lstmPredictor.getMetrics());
    updatePredictions(inputText);
  };

  // Send message in chat
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsgText = inputText.trim();
    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    updatePredictions('');

    // Robot generates reply
    setIsBotTyping(true);
    setTimeout(async () => {
      try {
        // Generate simulated LSTM continuation or conversational response
        const preds = await lstmPredictor.predictNextWords(userMsgText, '', 5);
        const topWords = preds.map((p) => p.word).join(', ');

        let botReply = '';
        if (userMsgText.toLowerCase().includes('hello') || userMsgText.toLowerCase().includes('hi')) {
          botReply = "Hello! I am ready to assist your typing. What would you like to write about?";
        } else if (userMsgText.toLowerCase().includes('lstm') || userMsgText.toLowerCase().includes('model')) {
          botReply = `My Keras LSTM has ${metrics.totalParams} weights! Given "${userMsgText}", my top predicted next tokens were: [${topWords}].`;
        } else if (userMsgText.toLowerCase().includes('help')) {
          botReply = "Tap any of the 3 predictive words above the keyboard to auto-insert them, or tap 'Auto-Type' to let me finish the sentence!";
        } else {
          const continuation = preds.length > 0 ? `I predict your next thought might be: "${preds[0].word} ${preds[1]?.word || ''}".` : "Interesting thought!";
          botReply = `Received! ${continuation}`;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-bot`,
            sender: 'robot',
            text: botReply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        soundService.playRobotChirp();
      } catch (err) {
        console.warn('Bot reply generation error:', err);
      } finally {
        setIsBotTyping(false);
      }
    }, 800);
  };

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundService.setEnabled(nextState);
  };

  const handleToggleGrammarCorrection = () => {
    const nextState = !isGrammarCorrectionEnabled;
    setIsGrammarCorrectionEnabled(nextState);
    lstmPredictor.isGrammarCorrectionEnabled = nextState;
    soundService.playKeyClick('prediction');
    updatePredictions(inputText);
  };

  const handleReset = () => {
    setInputText('I am going to');
    updatePredictions('I am going to');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Bar Navigation */}
      <TopBar
        activeView={activeView}
        onViewChange={setActiveView}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReset={handleReset}
        isGrammarCorrectionEnabled={isGrammarCorrectionEnabled}
        onToggleGrammarCorrection={handleToggleGrammarCorrection}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col">
        {/* Loading Indicator for Neural Network Initializing */}
        {isInitializing ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-2xl animate-bounce">
              🤖
            </div>
            <div className="text-sm font-medium text-slate-200">
              Initializing Keras LSTM Recurrent Model...
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Compiling TensorFlow.js layers & embedding vocabulary
            </div>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Primary Column: Predictive Keyboard Workspace (Responsive, No mobile frame) */}
            <div className={`${activeView === 'app' ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col gap-4`}>
              <PredictiveWorkspace
                inputText={inputText}
                onInputChange={handleInputChange}
                predictions={predictions}
                onSelectWord={handleSelectWord}
                onAutoCompleteSequence={handleAutoCompleteSequence}
                onExplainPrediction={() => setIsExplainModalOpen(true)}
                isGeneratingSequence={isGeneratingSequence}
                messages={messages}
                onSendMessage={handleSendMessage}
                isBotTyping={isBotTyping}
                isGrammarCorrectionEnabled={isGrammarCorrectionEnabled}
                onToggleGrammarCorrection={handleToggleGrammarCorrection}
              />
            </div>

            {/* Secondary Column: Keras LSTM Neural Workbench & Training Studio */}
            <div className={`${activeView === 'app' ? 'lg:col-span-5' : 'lg:col-span-12'} flex flex-col gap-6`}>
              {/* Feature Banner / Quick Switcher */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                    K
                  </div>
                  <div>
                    <h1 className="text-sm font-bold text-white tracking-tight">
                      Keras LSTM Predictive Text Engine
                    </h1>
                    <p className="text-xs text-slate-400">
                      Sequential recurrent model with input/forget/output gates
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveView('app')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${activeView === 'app'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                  >
                    All Panels
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('visualizer')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${activeView === 'visualizer'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                  >
                    Gates & Softmax
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('training')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${activeView === 'training'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                  >
                    Train Model
                  </button>
                </div>
              </div>

              {/* View Panel 1: Lstm Visualizer (Probabilities & Gate States) */}
              {(activeView === 'app' || activeView === 'visualizer') && (
                <LstmVisualizer
                  predictions={predictions}
                  metrics={metrics}
                  gateState={gateState}
                  temperature={temperature}
                  onTemperatureChange={handleTemperatureChange}
                  inputText={inputText}
                  isGrammarCorrectionEnabled={isGrammarCorrectionEnabled}
                  onToggleGrammarCorrection={handleToggleGrammarCorrection}
                />
              )}

              {/* View Panel 2: Model Trainer (Live Browser Training) */}
              {(activeView === 'app' || activeView === 'training') && (
                <ModelTrainer
                  metrics={metrics}
                  onTrainCorpus={handleTrainCorpus}
                  currentCorpusId={currentCorpusId}
                  onSelectCorpusId={async (id) => {
                    setCurrentCorpusId(id);
                    try {
                      await lstmPredictor.initialize(id);
                      setMetrics(lstmPredictor.getMetrics());
                      updatePredictions(inputText);
                    } catch (err) {
                      console.warn('Corpus switch warning:', err);
                    }
                  }}
                />
              )}

              {/* Educational Card: How Phone Predictive Text Works */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 text-xs text-slate-300 leading-relaxed">
                <div className="font-semibold text-white mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>How Modern Smartphone Keyboards Use LSTMs</span>
                </div>
                <p className="text-slate-400 text-[11px] mb-2">
                  When you type on iOS QuickType or Android Gboard, an embedded recurrent neural network processes your token sequence. The <strong>LSTM forget gate</strong> regulates how much historical context to keep, while the <strong>input gate</strong> reads the latest word. Finally, the <strong>softmax output layer</strong> calculates probabilities across the entire vocabulary, placing the top 3 most probable words right above your keyboard for one-tap entry.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 font-mono">
                  <span>· Real-time inference</span>
                  <span>· Zero server latency</span>
                  <span>· In-browser WebGL acceleration</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Explanation Modal */}
      <ExplainModal
        isOpen={isExplainModalOpen}
        onClose={() => setIsExplainModalOpen(false)}
        inputText={inputText}
        topPrediction={predictions[0]}
        gateState={gateState}
      />
    </div>
  );
}
