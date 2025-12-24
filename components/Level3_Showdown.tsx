
import React, { useState } from 'react';

const Level3_Showdown: React.FC = () => {
  const [activeSide, setActiveSide] = useState<'rule' | 'ai' | null>(null);

  return (
    <div className="p-4 space-y-8 flex flex-col items-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-indigo-900">关卡3：智慧分拣王</h2>
        <p className="text-indigo-600 italic">如果我们需要分拣几千种奇怪的东西，该用哪种“编程”？</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* 规则机器人 */}
        <div 
          onClick={() => setActiveSide('rule')}
          className={`cursor-pointer transition-all duration-500 p-8 rounded-[2.5rem] flex flex-col items-center space-y-6 ${
            activeSide === 'rule' ? 'bg-indigo-600 text-white scale-105 shadow-2xl' : 'bg-white shadow-xl hover:bg-gray-50'
          }`}
        >
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-4xl">
            <i className={`fa-solid fa-robot ${activeSide === 'rule' ? 'text-indigo-200' : 'text-gray-400'}`}></i>
          </div>
          <h3 className="text-xl font-black">“死规定”机器人</h3>
          <div className="space-y-2 text-center text-sm">
            <p className="bg-white/10 p-2 rounded-lg">指令1：如果是红色就放左边</p>
            <p className="bg-white/10 p-2 rounded-lg">指令2：如果是蓝色就放右边</p>
            <p className="text-red-300 font-bold mt-4">弱点：它看不出苹果和球的区别，只认颜色！</p>
          </div>
          {activeSide === 'rule' && (
            <div className="bg-red-400 text-xs p-3 rounded-lg animate-pulse">
              遇到没见过的颜色，它就死机了！
            </div>
          )}
        </div>

        {/* AI 机器人 */}
        <div 
          onClick={() => setActiveSide('ai')}
          className={`cursor-pointer transition-all duration-500 p-8 rounded-[2.5rem] flex flex-col items-center space-y-6 ${
            activeSide === 'ai' ? 'bg-yellow-400 text-indigo-900 scale-105 shadow-2xl' : 'bg-white shadow-xl hover:bg-gray-50'
          }`}
        >
          <div className="w-20 h-20 bg-indigo-900 rounded-full flex items-center justify-center text-4xl">
            <i className="fa-solid fa-brain text-yellow-400"></i>
          </div>
          <h3 className="text-xl font-black">“超级AI”分拣员</h3>
          <div className="space-y-2 text-center text-sm">
            <p className="bg-indigo-900/10 p-2 rounded-lg">逻辑：基于数百万张图片的学习</p>
            <p className="bg-indigo-900/10 p-2 rounded-lg">能力：能区分破损的零件、甚至能闻味道</p>
            <p className="text-indigo-800 font-bold mt-4">优点：像人类一样灵活，会举一反三！</p>
          </div>
          {activeSide === 'ai' && (
            <div className="bg-indigo-900 text-white text-xs p-3 rounded-lg animate-bounce">
              它自己总结了上万条规则！
            </div>
          )}
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-8 rounded-3xl w-full max-w-3xl shadow-2xl relative overflow-hidden">
        <h4 className="font-bold text-lg mb-4 flex items-center">
          <i className="fa-solid fa-lightbulb text-yellow-400 mr-2"></i>
          小魔法师的收获
        </h4>
        <p className="text-indigo-100 text-sm leading-relaxed">
          同学们，编程驱动 AI 有两种方式：<br/>
          1. <b>简单任务</b>：我们直接写下逻辑规则（关卡1）。<br/>
          2. <b>复杂任务</b>：我们给 AI 数据，让它自己“编程”出处理逻辑（关卡2）。<br/>
          现在的 AI（比如 GPT）之所以聪明，是因为它通过编程学到了全人类的知识！
        </p>
      </div>
    </div>
  );
};

export default Level3_Showdown;
