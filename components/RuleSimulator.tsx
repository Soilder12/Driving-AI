
import React, { useState, useEffect } from 'react';

const RuleSimulator: React.FC = () => {
  const [showBriefing, setShowBriefing] = useState(true);
  const [light, setLight] = useState<'red' | 'yellow' | 'green'>('green');
  const [hasCar, setHasCar] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (showBriefing) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [showBriefing]);

  useEffect(() => {
    if (light === 'green' && hasCar && timer > 5) {
      setLight('yellow');
      setTimer(0);
    } else if (light === 'yellow' && timer > 2) {
      setLight('red');
      setTimer(0);
    } else if (light === 'red' && timer > 5) {
      setLight('green');
      setTimer(0);
      setHasCar(false);
    }
  }, [timer, light, hasCar]);

  if (showBriefing) {
    return (
      <div className="p-4 md:p-8 animate-fade-in flex flex-col items-center justify-center min-h-[60vh]">
        <div className="max-w-4xl bg-slate-900 border-2 border-cyan-500/30 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center border border-cyan-500/50">
              <i className="fa-solid fa-book-bookmark text-cyan-400"></i>
            </div>
            <h2 className="text-3xl font-black text-white italic">知识点预热：逻辑指挥官</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-cyan-400 font-bold mb-3 flex items-center">
                <i className="fa-solid fa-code-branch mr-2"></i> IF-THEN 逻辑
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                这是编程中最古老的智慧。我们给机器人设定<b>“触发条件”</b>，它就会执行<b>“固定动作”</b>。
              </p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-purple-400 font-bold mb-3 flex items-center">
                <i className="fa-solid fa-brain mr-2"></i> 规则驱动 vs 智能驱动
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                这种方式非常可靠，但它没有“自学能力”。如果现实情况超出了规则，AI 就会变得很笨。
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => setShowBriefing(false)}
              className="bg-cyan-500 text-slate-950 px-12 py-4 rounded-full font-black text-xl hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)]"
            >
              开启挑战
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 animate-fade-in flex flex-col items-center">
      <div className="text-center mb-8 max-w-2xl">
        <h2 className="text-3xl font-black text-white mb-2 tracking-tight">关卡 01: 逻辑指挥官</h2>
        <p className="text-slate-400 italic text-sm">通过规则控制系统：如果 (IF) A 发生，那么 (THEN) 执行 B。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl">
        <div className="bg-slate-800 border border-slate-700 p-8 rounded-[2rem] shadow-2xl flex flex-col items-center">
          <div className="w-32 h-80 bg-slate-900 rounded-[3rem] p-6 flex flex-col justify-between items-center shadow-inner border-4 border-slate-700">
            <div className={`w-20 h-20 rounded-full shadow-lg transition-all duration-300 ${light === 'red' ? 'bg-red-500 shadow-red-500/50 scale-110' : 'bg-red-900/20'}`}></div>
            <div className={`w-20 h-20 rounded-full shadow-lg transition-all duration-300 ${light === 'yellow' ? 'bg-yellow-400 shadow-yellow-400/50 scale-110' : 'bg-yellow-900/20'}`}></div>
            <div className={`w-20 h-20 rounded-full shadow-lg transition-all duration-300 ${light === 'green' ? 'bg-green-500 shadow-green-500/50 scale-110' : 'bg-green-900/20'}`}></div>
          </div>
          
          <div className="mt-8 text-center bg-slate-900 px-8 py-3 rounded-2xl border border-slate-700">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Status Timer</p>
            <p className="text-4xl font-mono font-bold text-cyan-400">{timer}s</p>
          </div>

          <button 
            onClick={() => setHasCar(true)}
            disabled={hasCar}
            className={`mt-8 w-full py-4 rounded-2xl font-black transition-all transform active:scale-95 ${
              hasCar 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_20px_rgba(6,182,212,0.3)] hover:brightness-110'
            }`}
          >
            {hasCar ? '检测到车辆：等待处理...' : '模拟：触发车辆感应器'}
          </button>
        </div>

        <div className="bg-slate-900 border-2 border-dashed border-slate-700 p-8 rounded-[2rem] space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <i className="fa-solid fa-terminal text-cyan-400 mr-3"></i>
            逻辑核心 (The Code)
          </h3>
          
          <div className="space-y-4 font-mono text-sm leading-relaxed">
            <div className={`p-4 rounded-xl border-l-4 transition-all ${light === 'green' && hasCar ? 'bg-cyan-950 border-cyan-400 text-cyan-100' : 'bg-slate-800 border-slate-600 text-slate-400'}`}>
              <span className="text-pink-400 font-bold">IF</span> (检测到车) <span className="text-pink-400 font-bold">AND</span> (绿灯 &gt; 5s)
              <br/>
              <span className="text-cyan-400 font-bold ml-4">THEN</span> 切换到 <span className="text-yellow-400">黄灯</span>
            </div>
            
            <div className={`p-4 rounded-xl border-l-4 transition-all ${light === 'yellow' ? 'bg-yellow-950 border-yellow-400 text-yellow-100' : 'bg-slate-800 border-slate-600 text-slate-400'}`}>
              <span className="text-pink-400 font-bold">IF</span> (黄灯 &gt; 2s)
              <br/>
              <span className="text-cyan-400 font-bold ml-4">THEN</span> 切换到 <span className="text-red-500">红灯</span>
            </div>

            <div className={`p-4 rounded-xl border-l-4 transition-all ${light === 'red' ? 'bg-red-950 border-red-500 text-red-100' : 'bg-slate-800 border-slate-600 text-slate-400'}`}>
              <span className="text-pink-400 font-bold">IF</span> (红灯 &gt; 5s)
              <br/>
              <span className="text-cyan-400 font-bold ml-4">THEN</span> 切换到 <span className="text-green-500">绿灯</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RuleSimulator;
