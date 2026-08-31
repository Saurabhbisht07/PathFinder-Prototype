import React, { useState, useEffect, useRef } from 'react';
import { MessageSquareCode, Send, Sparkles, User as UserIcon, Bot, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ChatService } from '../services/api';
import { ChatMessage } from '../types';

export const ChatPage: React.FC = () => {
  const { user, recommendation } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetQuestions = [
    "Should I learn React or Angular?",
    "What should I learn after Node.js?",
    "How can I become an AI engineer?",
    "Which projects should I build?",
    "Am I ready for internships?",
    "Review my current roadmap.",
  ];

  const fetchHistory = async () => {
    try {
      const res = await ChatService.getHistory();
      if (res.success && res.history) {
        setMessages(res.history);
      }
    } catch (e) {
      console.warn('Failed to load chat history');
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isSending) return;

    setInput('');
    setIsSending(true);

    // Optimistic user message
    const tempUserMsg: ChatMessage = {
      _id: 'temp_' + Date.now(),
      userId: user?.id || '1',
      sender: 'user',
      message: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const res = await ChatService.sendMessage(query);
      if (res.success) {
        setMessages((prev) => {
          // Replace temp or append assistant response
          const filtered = prev.filter((m) => m._id !== tempUserMsg._id);
          return [...filtered, res.userMessage, res.assistantMessage];
        });
      }
    } catch (e) {
      console.error('Chat error:', e);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] glass-panel rounded-3xl border border-slate-800 overflow-hidden">
      {/* Top Header */}
      <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-glow">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              Career Copilot AI <Sparkles className="h-4 w-4 text-brand-400" />
            </h2>
            <p className="text-xs text-slate-400">
              Context-aware career advice based on your profile & roadmap
            </p>
          </div>
        </div>

        <div className="hidden sm:block text-right text-xs font-mono text-slate-400">
          Target Role: <span className="text-brand-300 font-semibold">{recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <Bot className="h-8 w-8" />
            </div>
            <div className="space-y-1 max-w-md">
              <h3 className="text-lg font-bold text-white">Ask Career Copilot Anything</h3>
              <p className="text-xs text-slate-400">
                I have full context of your skills ({user?.skills?.slice(0, 4).join(', ')}) and target path ({recommendation?.primaryCareer?.title || 'AI Engineer'}).
              </p>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap justify-center gap-2 pt-2 max-w-xl">
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-brand-300 hover:text-white transition-all text-left"
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={msg._id || idx}
              className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div
                className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-brand-600 text-white'
                    : 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                }`}
              >
                {msg.sender === 'user' ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-brand-600 text-white rounded-tr-none'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none space-y-2'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.message}</div>
              </div>
            </div>
          ))
        )}

        {isSending && (
          <div className="flex gap-3 max-w-xl">
            <div className="h-8 w-8 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/40 flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 rounded-tl-none flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-brand-400 animate-pulse" />
              <span>Career Copilot is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset prompt pills if message history exists */}
      {messages.length > 0 && (
        <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-semibold text-slate-500 shrink-0">Suggested:</span>
          {presetQuestions.slice(0, 3).map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 shrink-0 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input Box */}
      <div className="p-4 bg-slate-900/90 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Career Copilot about roadmaps, technologies, or interview prep..."
            className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-brand-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 shadow-glow transition-all"
          >
            <span>Send</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
