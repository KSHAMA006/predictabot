import React, { useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, User, Send, Sparkles } from 'lucide-react';

interface ChatViewProps {
  messages: ChatMessage[];
  inputText: string;
  onInputChange: (text: string) => void;
  onSendMessage: () => void;
  isBotTyping?: boolean;
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  inputText,
  onInputChange,
  onSendMessage,
  isBotTyping = false,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  return (
    <div className="flex-1 flex flex-col bg-slate-950/60 overflow-hidden">
      {/* Contact Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-sm shadow-sm">
            <span>🤖</span>
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-100 flex items-center gap-1">
              <span>Byte</span>
              <span className="text-[10px] text-blue-400 font-mono">LSTM AI</span>
            </div>
            <div className="text-[10px] text-slate-400">
              {isBotTyping ? 'Generating reply...' : 'Online · Predicting next words'}
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 font-mono">
          Recurrent Memory: Active
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-1.5 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'robot' && (
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs shrink-0">
                🤖
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-xs'
                  : 'bg-slate-800/90 text-slate-200 rounded-bl-xs border border-slate-700/60'
              }`}
            >
              <div>{msg.text}</div>
              <div
                className={`text-[9px] mt-1 text-right font-mono opacity-60 ${
                  msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white shrink-0">
                <User className="w-3 h-3" />
              </div>
            )}
          </div>
        ))}

        {isBotTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 pl-8">
            <span className="animate-spin text-sm">🤖</span>
            <span className="animate-pulse">Byte is processing LSTM hidden state...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Display Bar */}
      <div className="px-3 py-2 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Type or tap keyboard / predictions..."
          className="phone-input-target flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onSendMessage();
            }
          }}
        />
        <button
          type="button"
          onClick={onSendMessage}
          disabled={!inputText.trim()}
          className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 transition active:scale-95"
          title="Send message"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
