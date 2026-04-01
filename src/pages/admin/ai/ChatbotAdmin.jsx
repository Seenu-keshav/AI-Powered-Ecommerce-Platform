import React, { useState } from 'react';
import { api } from '../../../services/api/client.js';
import SkeletonCard from '../../../components/common/SkeletonCard.jsx';

export default function ChatbotAdmin() {
  const [text, setText] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const r = await api('ai', `/ai/chat?text=${encodeURIComponent(text)}`, { method: 'POST' });
      const newMessage = {
        text,
        intent: r?.intent || 'N/A',
        reply: r?.reply || 'No reply',
        timestamp: new Date().toLocaleTimeString(),
      };
      setChatHistory([newMessage, ...chatHistory]);
      setText('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      <div className="text-xl font-semibold">AI Chatbot Admin</div>

      {/* Input & Analyze Button */}
      <div className="flex flex-col sm:flex-row gap-2">
        <textarea
          className="border rounded-xl p-2 flex-1"
          rows={4}
          placeholder="Enter message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={analyze}
          className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Analyze
        </button>
      </div>

      {/* Loading Skeleton */}
      {loading && <SkeletonCard />}

      {/* Chat History */}
      <div className="space-y-3">
        {chatHistory.length === 0 && !loading && (
          <div className="text-gray-500 text-center">No messages analyzed yet.</div>
        )}
        {chatHistory.map((msg, idx) => (
          <div key={idx} className="p-4 rounded-xl border bg-white shadow-sm space-y-2">
            <div className="flex justify-between items-center">
              <div className="text-gray-500 text-xs">{msg.timestamp}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Message</div>
              <div className="font-medium">{msg.text}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="p-2 border rounded bg-blue-50">
                <div className="text-xs text-gray-500">Intent</div>
                <div className="font-medium">{msg.intent}</div>
              </div>
              <div className="p-2 border rounded bg-green-50">
                <div className="text-xs text-gray-500">Reply</div>
                <div className="font-medium">{msg.reply}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
