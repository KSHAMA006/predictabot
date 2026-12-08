import React, { useState, useRef, useEffect } from 'react';
import { WordPrediction, ChatMessage } from '../types';
import { PredictiveRibbon } from './PredictiveRibbon';
import { RobotAssistant } from './RobotAssistant';
import { VirtualKeyboard } from './VirtualKeyboard';
import { ChatView } from './ChatView';
import { soundService } from '../audio/sound';
import {
  FileText,
  MessageSquare,
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  CornerDownLeft,
  Keyboard as KeyboardIcon
} from 'lucide-react';
import { PROMPT_STARTERS } from '../ml/corpora';

interface PredictiveWorkspaceProps {
  inputText: string;
  onInputChange: (text: string) => void;
  predictions: WordPrediction[];
  onSelectWord: (word: string) => void;
  onAutoCompleteSequence: () => void;
  onExplainPrediction: () => void;
  isGeneratingSequence: boolean;
  messages: ChatMessage[];
  onSendMessage: () => void;
  isBotTyping: boolean;
  isGrammarCorrectionEnabled: boolean;
  onToggleGrammarCorrection: () => void;
}

export const PredictiveWorkspace: React.FC<PredictiveWorkspaceProps> = ({
  inputText,
  onInputChange,
  predictions,
  onSelectWord,
  onAutoCompleteSequence,
  onExplainPrediction,
  isGeneratingSequence,
  messages,
  onSendMessage,
  isBotTyping,
  isGrammarCorrectionEnabled,
  onToggleGrammarCorrection,
}) => {
  const [activeTab, setActiveTab] = useState<'composer' | 'chat'>('composer');
  const [showAllSuggestions, setShowAllSuggestions] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activePressedKey, setActivePressedKey] = useState<string | null>(null);

  const [lastSensedKey, setLastSensedKey] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus composer on load and tab change
  useEffect(() => {
    if (activeTab === 'composer') {
      textareaRef.current?.focus();
    }
  }, [activeTab]);

  // Global physical keyboard listener: senses keystrokes anywhere on the page
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in another input/textarea outside composer
      const target = e.target as HTMLElement | null;
      if (
        target &&
        target !== textareaRef.current &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      // Record sensed key for UI feedback
      const keyDisplay = e.key === ' ' ? 'Space' : e.key;
      setLastSensedKey(keyDisplay);
      setActivePressedKey(e.key.toLowerCase());
      setTimeout(() => {
        setActivePressedKey(null);
      }, 150);

      // 1. Tab key: Auto-insert top predicted word
      if (e.key === 'Tab') {
        e.preventDefault();
        if (predictions.length > 0) {
          soundService.playKeyClick('prediction');
          onSelectWord(predictions[0].word);
        }
        return;
      }

      // If user is not focused on the composer textarea, capture the stroke into composer
      if (target !== textareaRef.current) {
        if (e.key === 'Backspace') {
          e.preventDefault();
          if (inputText.length > 0) {
            soundService.playKeyClick('backspace');
            onInputChange(inputText.slice(0, -1));
          }
          textareaRef.current?.focus();
          return;
        }

        if (e.key === 'Enter') {
          e.preventDefault();
          if (activeTab === 'chat') {
            onSendMessage();
          } else {
            onInputChange(inputText + '\n');
            soundService.playKeyClick('char');
          }
          return;
        }

        if (e.key === ' ') {
          e.preventDefault();
          soundService.playKeyClick('space');
          onInputChange(inputText + ' ');
          textareaRef.current?.focus();
          return;
        }

        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          soundService.playKeyClick('char');
          onInputChange(inputText + e.key);
          textareaRef.current?.focus();
          return;
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [inputText, predictions, activeTab, onInputChange, onSelectWord, onSendMessage]);

  // Handle keystroke directly when textarea has active focus
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const keyDisplay = e.key === ' ' ? 'Space' : e.key;
    setLastSensedKey(keyDisplay);
    setActivePressedKey(e.key.toLowerCase());
    setTimeout(() => setActivePressedKey(null), 150);

    // Play tactile sound
    if (e.key === ' ') {
      soundService.playKeyClick('space');
    } else if (e.key === 'Backspace') {
      soundService.playKeyClick('backspace');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (predictions.length > 0) {
        soundService.playKeyClick('prediction');
        onSelectWord(predictions[0].word);
      }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      soundService.playKeyClick('char');
    }
  };

  // Keyboard clicks from on-screen virtual keyboard
  const handleVirtualKeyPress = (char: string) => {
    onInputChange(inputText + char);
    textareaRef.current?.focus();
  };

  const handleVirtualBackspace = () => {
    if (inputText.length > 0) {
      onInputChange(inputText.slice(0, -1));
    }
    textareaRef.current?.focus();
  };

  const handleVirtualSpace = () => {
    if (inputText.length > 0 && !inputText.endsWith(' ')) {
      onInputChange(inputText + ' ');
    } else if (inputText.length === 0) {
      onInputChange(' ');
    }
    textareaRef.current?.focus();
  };

  const handleVirtualReturn = () => {
    if (activeTab === 'chat') {
      onSendMessage();
    } else {
      onInputChange(inputText + '\n');
    }
    textareaRef.current?.focus();
  };

  const handleSelectStarter = (starter: string) => {
    onInputChange(starter + ' ');
    textareaRef.current?.focus();
  };

  const handleCopyText = async () => {
    if (!inputText) return;
    try {
      await navigator.clipboard.writeText(inputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleClear = () => {
    onInputChange('');
    textareaRef.current?.focus();
  };

  const wordCount = inputText.trim().split(/\s+/).filter(Boolean).length;
  const charCount = inputText.length;

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-4 shadow-xl">
      {/* Workspace Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800/80">
          <button
            type="button"
            onClick={() => setActiveTab('composer')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'composer'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Interactive Composer</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat with Byte 🤖</span>
          </button>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2">
          {/* Quick Grammar Toggle */}
          <button
            type="button"
            onClick={onToggleGrammarCorrection}
            className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition cursor-pointer font-medium ${
              isGrammarCorrectionEnabled
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-300'
            }`}
            title="Toggle rule-based grammar correction"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isGrammarCorrectionEnabled ? 'bg-emerald-400' : 'bg-slate-500'
              }`}
            />
            <span>Grammar: {isGrammarCorrectionEnabled ? 'ON' : 'OFF'}</span>
          </button>

          {/* Copy Button */}
          {activeTab === 'composer' && (
            <button
              type="button"
              onClick={handleCopyText}
              disabled={!inputText.trim()}
              className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition disabled:opacity-40"
              title="Copy text to clipboard"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {/* Clear Button */}
          <button
            type="button"
            onClick={handleClear}
            className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 transition px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800"
            title="Clear text"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'composer' ? (
        <div className="flex flex-col gap-3">
          {/* Prompt Starters Strip */}
          <div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>Click a Starter Phrase to Test Predictions:</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              {PROMPT_STARTERS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => handleSelectStarter(starter)}
                  className="px-2.5 py-1 rounded-md text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/80 shrink-0 transition"
                >
                  {starter}...
                </button>
              ))}
            </div>
          </div>

          {/* Primary Text Composer Area */}
          <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-3.5 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition">
            <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500 mb-2 gap-2">
              <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <KeyboardIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>Keyboard Strokes Sensed Live</span>
                {lastSensedKey && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded bg-blue-900/60 border border-blue-500/40 text-blue-300 font-mono text-[10px] animate-pulse">
                    Last: {lastSensedKey}
                  </span>
                )}
              </span>
              <span className="text-slate-400">
                {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} chars
              </span>
            </div>

            <textarea
              ref={textareaRef}
              value={inputText}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Start typing on your computer keyboard or click the keys below..."
              rows={4}
              className="w-full bg-transparent text-sm sm:text-base text-slate-100 placeholder-slate-600 resize-none focus:outline-none leading-relaxed font-sans"
            />

            {/* Quick Keyboard Hint Footer */}
            <div className="pt-2 mt-1 border-t border-slate-900 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 font-bold">
                  Tab
                </span>
                <span>Auto-inserts top prediction ("{predictions[0]?.word || ''}")</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400/90">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Physical & Virtual Keyboard Synced</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Chat View Mode */
        <div className="h-[360px] rounded-xl overflow-hidden border border-slate-800 flex flex-col">
          <ChatView
            messages={messages}
            inputText={inputText}
            onInputChange={onInputChange}
            onSendMessage={onSendMessage}
            isBotTyping={isBotTyping}
          />
        </div>
      )}

      {/* Tiny Robot Assistant (Byte 🤖) */}
      <RobotAssistant
        predictions={predictions}
        onSelectWord={onSelectWord}
        inputText={inputText}
        onAutoCompleteSequence={onAutoCompleteSequence}
        onExplainPrediction={onExplainPrediction}
        onOpenChat={() => setActiveTab('chat')}
        isGeneratingSequence={isGeneratingSequence}
        isGrammarCorrectionEnabled={isGrammarCorrectionEnabled}
      />

      {/* Predictive Text Ribbon (3 Primary Candidate Slots) */}
      <PredictiveRibbon
        predictions={predictions}
        onSelectWord={(word) => {
          onSelectWord(word);
          textareaRef.current?.focus();
        }}
        onShowMore={() => setShowAllSuggestions((s) => !s)}
        showAllSuggestions={showAllSuggestions}
      />

      {/* Interactive On-Screen Virtual Keyboard */}
      <div className="rounded-xl overflow-hidden border border-slate-800">
        <VirtualKeyboard
          onKeyPress={handleVirtualKeyPress}
          onBackspace={handleVirtualBackspace}
          onSpace={handleVirtualSpace}
          onReturn={handleVirtualReturn}
          activeKeyHighlight={activePressedKey}
        />
      </div>
    </div>
  );
};
