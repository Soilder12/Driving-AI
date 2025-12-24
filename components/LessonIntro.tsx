
import React from 'react';

const LessonIntro: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-white leading-tight tracking-tighter italic">
          AI 奇幻大冒险 <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            驱动魔法的代码核心
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl font-light">
          欢迎来到 AI 逻辑实验室。在这里，你将揭开人工智能背后的秘密：<br/>
          究竟是人类在控制它，还是它自己在学习？
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 hover:border-cyan-400/50 transition-all group">
          <div className="bg-cyan-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-traffic-light text-cyan-400 text-2xl"></i>
          </div>
          <h3 className="font-bold text-2xl text-white mb-3 tracking-tight">逻辑与规则</h3>
          <p className="text-slate-400 text-sm leading-relaxed italic">
            最基础的 AI 是由人类写死的“指令集”组成的。这种 AI 听话但死板。
          </p>
        </div>
        
        <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 hover:border-yellow-400/50 transition-all group">
          <div className="bg-yellow-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-yellow-500/20 group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-brain text-yellow-400 text-2xl"></i>
          </div>
          <h3 className="font-bold text-2xl text-white mb-3 tracking-tight">数据与学习</h3>
          <p className="text-slate-400 text-sm leading-relaxed italic">
            聪明的 AI 通过观察千万条数据来学习。数据就像它的“食物”，标注就是给食物贴标签。
          </p>
        </div>

        <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 hover:border-purple-400/50 transition-all group">
          <div className="bg-purple-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20 group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-terminal text-purple-400 text-2xl"></i>
          </div>
          <h3 className="font-bold text-2xl text-white mb-3 tracking-tight">视觉化编程</h3>
          <p className="text-slate-400 text-sm leading-relaxed italic">
            掌握了编程，你就掌握了给 AI 制定“终极目标”的权利。你是它的造物主。
          </p>
        </div>
      </div>

      <button 
        onClick={() => document.querySelector('nav button:nth-child(2)')?.dispatchEvent(new MouseEvent('click', {bubbles: true}))}
        className="mt-8 px-12 py-4 bg-cyan-500 text-slate-950 rounded-full font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)]"
      >
        进入第一关：规则指挥官
      </button>
    </div>
  );
};

export default LessonIntro;
