
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

const CreatorWorkshop: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '嗨！我是你的 AI 创意伙伴。今天学了“规则设计”和“模型训练”，你想发明一个什么样的 AI 助手？比如“自动整理房间AI”或者“情绪识别AI”？告诉我你的点子，我来帮你完善！' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getGeminiResponse(userMsg, history);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="p-6 flex flex-col items-center h-[calc(100vh-120px)] md:h-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-indigo-900">AI 创意工作坊</h2>
        <p className="text-indigo-600">发挥想象力，用编程的力量让你的创意变成现实。</p>
      </div>

      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden h-full border border-indigo-100">
        <div className="bg-indigo-600 p-4 text-white flex items-center">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
             <i className="fa-solid fa-robot animate-float"></i>
          </div>
          <div>
            <h3 className="font-bold">创意伙伴</h3>
            <p className="text-xs text-indigo-100">在线支持模式已启动</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl border border-gray-100 rounded-tl-none space-x-1">
                <span className="inline-block w-2 h-2 bg-indigo-300 rounded-full animate-bounce"></span>
                <span className="inline-block w-2 h-2 bg-indigo-300 rounded-full animate-bounce delay-100"></span>
                <span className="inline-block w-2 h-2 bg-indigo-300 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-100 flex items-center space-x-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="写下你的 AI 创意点子..."
            className="flex-1 bg-gray-100 px-6 py-3 rounded-full outline-none focus:ring-2 ring-indigo-300 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-700 disabled:bg-gray-300 active:scale-90 transition-all"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatorWorkshop;
