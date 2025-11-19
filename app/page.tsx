'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { chatAction } from './actions';
import { Send, Bot, User, Sparkles, GraduationCap } from 'lucide-react';
import clsx from 'clsx';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    startTransition(async () => {
      setMessages((prev) => [...prev, { role: 'user', content: input }]);
      setInput('');

      // Format history for Gemini (map 'assistant' to 'model')
      const history = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const response = await chatAction(input, history);
      
      if (response.success) {
        setMessages((prev) => [...prev, { role: 'assistant', content: response.message }]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: 'Something went wrong. Please try again.' }]);
      }
    });
  };

  return (
    <main className="flex h-screen flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 overflow-hidden">
      {/* Header */}
      <header className="flex-none z-50 glass border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              College Helpdesk
            </h1>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
            Powered by Gemini AI
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 w-full max-w-4xl mx-auto p-4 overflow-y-auto scrollbar-hide">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-4">
              <Bot className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              How can I help you today?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-md">
              Ask me about available courses, fee structures, department details, or admission procedures.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-8">
              {['Computer Science fees?', 'List all departments', 'Duration of B.Tech?', 'Who heads the Physics dept?'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setInput(suggestion);
                    // Optional: auto-submit or just fill input
                  }}
                  className="p-3 text-sm text-left rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200 bg-white dark:bg-slate-900/50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={clsx(
                  "flex w-full gap-4 animate-in slide-in-from-bottom-2 duration-300",
                  msg.role === 'user' ? "justify-end" : "justify-start"
                )}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={18} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                )}
                
                <div
                  className={clsx(
                    "flex flex-col max-w-[80%] rounded-2xl p-4 shadow-sm",
                    msg.role === 'user'
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700 rounded-bl-none"
                  )}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 mt-1">
                    <User size={18} className="text-slate-600 dark:text-slate-300" />
                  </div>
                )}
              </div>
            ))}
            
            {isPending && (
              <div className="flex w-full gap-4 animate-pulse">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-bl-none p-4 border border-slate-100 dark:border-slate-700 flex items-center gap-2">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex-none p-4 glass border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about courses, fees, or departments..."
              className="flex-1 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 shadow-sm transition-all placeholder:text-slate-400"
              disabled={isPending}
            />
            <button
              type="submit"
              disabled={isPending || !input.trim()}
              className="p-4 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg active:scale-95 flex-shrink-0"
            >
              {isPending ? <Sparkles className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
          <div className="text-center mt-2 text-xs text-slate-400 dark:text-slate-500">
            AI can make mistakes. Please verify important information with the college administration.
          </div>
        </div>
      </div>
    </main>
  );
}
