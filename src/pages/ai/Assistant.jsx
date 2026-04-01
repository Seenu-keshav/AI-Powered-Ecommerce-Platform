import React, { useState, useRef, useEffect } from 'react';
import { api } from '../../services/api/client.js';
import { User, Bot } from 'lucide-react';

export default function Assistant() {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const prompts = [
    'Find best running shoes under $100',
    'Suggest gifts for tech lovers',
    'Show trending fashion this week'
  ];

  async function send() {
    if (!text.trim()) return;
    const userMessage = { role: 'user', content: text };
    setMessages(m => [...m, userMessage]);
    setText('');
    setLoading(true);

    try {
      const r = await api('ai', `/ai/chat?text=${encodeURIComponent(text)}`, { method: 'POST' });
      const assistantMessage = { role: 'assistant', content: r?.reply || 'Sorry, no response from AI.' };
      setMessages(m => [...m, assistantMessage]);
    } catch (err) {
      setMessages(m => [...m, { role: 'assistant', content: 'Error connecting to AI.' }]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2 mb-2">
        {prompts.map(p => (
          <button key={p} onClick={() => setText(p)} className="px-3 py-1.5 border rounded-xl text-sm bg-white hover:bg-gray-100">
            {p}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <div className="bg-gray-50 p-4 rounded-2xl shadow-inner h-96 overflow-y-auto flex flex-col gap-2">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex items-start gap-2 ${m.role==='user'?'justify-end':''}`}>
            {m.role === 'assistant' && <Bot className="h-5 w-5 text-gray-500 mt-1" />}
            <div className={`p-3 rounded-xl max-w-xs break-words ${m.role==='user'?'bg-blue-50 border border-blue-200':'bg-white border'}`}>
              {m.content}
            </div>
            {m.role === 'user' && <User className="h-5 w-5 text-blue-600 mt-1" />}
          </div>
        ))}
        {loading && (
          <div className="flex items-start gap-2">
            <Bot className="h-5 w-5 text-gray-500 mt-1" />
            <div className="p-3 rounded-xl max-w-xs bg-gray-100 animate-pulse">AI is typing...</div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          className="flex-1 border rounded-xl p-2 resize-none"
          rows={3}
          placeholder="Ask shopping assistant..."
        />
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Send
        </button>
      </div>
    </div>
  );
}