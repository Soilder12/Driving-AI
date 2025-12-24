
import React, { useState, useEffect, useRef, useCallback } from 'react';

type PulseColor = 'red' | 'blue' | 'green';

interface Pulse {
  id: number;
  color: PulseColor;
  position: number; // 0 to 100
  lane: 'top' | 'middle' | 'bottom';
  stage: 1 | 2 | 3; // 1: pre-node, 2: mid-node, 3: post-node
}

const NeuralPulse: React.FC = () => {
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [node1Dir, setNode1Dir] = useState<'up' | 'down'>('up');
  const [node2Dir, setNode2Dir] = useState<'up' | 'down'>('down');
  const [speed, setSpeed] = useState(1.5);
  const [message, setMessage] = useState('点击节点切换信号路径！');
  
  const pulseIdRef = useRef(0);

  // 游戏主循环
  useEffect(() => {
    if (!gameActive) return;

    const spawnInterval = setInterval(() => {
      const colors: PulseColor[] = ['red', 'blue', 'green'];
      const newPulse: Pulse = {
        id: pulseIdRef.current++,
        color: colors[Math.floor(Math.random() * colors.length)],
        position: 0,
        lane: 'middle',
        stage: 1
      };
      setPulses(prev => [...prev, newPulse]);
    }, Math.max(800, 2000 - score * 20));

    const moveInterval = setInterval(() => {
      setPulses(prev => {
        return prev.map(p => {
          let nextPos = p.position + speed;
          let nextLane = p.lane;
          let nextStage = p.stage;

          // 节点1判定 (约在 30% 位置)
          if (p.stage === 1 && nextPos >= 30) {
            nextStage = 2;
            nextLane = node1Dir === 'up' ? 'top' : 'bottom';
          }

          // 节点2判定 (约在 65% 位置)
          if (p.stage === 2 && nextPos >= 65) {
            nextStage = 3;
            // 复杂的二层逻辑
            if (p.lane === 'top') {
              nextLane = node2Dir === 'up' ? 'top' : 'middle';
            } else {
              nextLane = node2Dir === 'down' ? 'bottom' : 'middle';
            }
          }

          return { ...p, position: nextPos, lane: nextLane, stage: nextStage };
        }).filter(p => {
          if (p.position >= 100) {
            // 结算：根据最终所在的 lane 和颜色判定得分
            // 红色去 top, 绿色去 middle, 蓝色去 bottom
            const win = (p.color === 'red' && p.lane === 'top') ||
                        (p.color === 'green' && p.lane === 'middle') ||
                        (p.color === 'blue' && p.lane === 'bottom');
            
            if (win) {
              setScore(s => s + 10);
            } else {
              setScore(s => Math.max(0, s - 5));
              setMessage('信号丢失！路径配置错误。');
            }
            return false;
          }
          return true;
        });
      });
    }, 30);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(moveInterval);
    };
  }, [gameActive, node1Dir, node2Dir, score, speed]);

  const toggleNode1 = () => setNode1Dir(prev => prev === 'up' ? 'down' : 'up');
  const toggleNode2 = () => setNode2Dir(prev => prev === 'up' ? 'down' : 'up');

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in select-none">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 italic">
          关卡 02: 神经脉冲阵列
        </h2>
        <p className="text-slate-400 text-sm italic">AI 的判断是信号在神经元间穿梭的结果。实时调整你的“权重”！</p>
      </div>

      <div className="w-full max-w-5xl bg-slate-900 border-4 border-slate-800 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden min-h-[500px]">
        {/* HUD */}
        <div className="absolute top-6 right-10 z-30">
           <div className="bg-slate-800 px-6 py-2 rounded-2xl border border-slate-700 flex flex-col items-end">
              <span className="text-[10px] text-slate-500 font-black uppercase">Core Accuracy</span>
              <span className="text-3xl font-mono font-black text-cyan-400">{score}</span>
           </div>
        </div>

        {/* 目标提示 */}
        <div className="absolute top-6 left-10 z-30 space-y-2">
           <div className="flex items-center space-x-4">
             <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_red]"></div><span className="text-[10px] font-bold">RED → TOP</span></div>
             <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_green]"></div><span className="text-[10px] font-bold">GRN → MID</span></div>
             <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_blue]"></div><span className="text-[10px] font-bold">BLU → BOT</span></div>
           </div>
        </div>

        {/* 游戏画布 */}
        <div className="relative h-[300px] mt-12 mb-12 border-y border-slate-800/50">
           {/* 背景导轨 */}
           <div className="absolute inset-0 flex flex-col justify-between py-10 opacity-10">
              <div className="h-0.5 w-full bg-slate-500"></div>
              <div className="h-0.5 w-full bg-slate-500"></div>
              <div className="h-0.5 w-full bg-slate-500"></div>
           </div>

           {/* 神经元节点 1 */}
           <div 
             onClick={toggleNode1}
             className="absolute left-[30%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
           >
              <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                node1Dir === 'up' ? 'border-cyan-400 bg-cyan-400/10 rotate-[-45deg]' : 'border-purple-500 bg-purple-500/10 rotate-[45deg]'
              }`}>
                <i className="fa-solid fa-share text-2xl group-hover:scale-125 transition-transform"></i>
              </div>
              <div className="mt-2 text-[10px] font-black text-center text-slate-500 uppercase">Layer 01</div>
           </div>

           {/* 神经元节点 2 */}
           <div 
             onClick={toggleNode2}
             className="absolute left-[65%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
           >
              <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                node2Dir === 'up' ? 'border-yellow-400 bg-yellow-400/10 -scale-y-100' : 'border-pink-500 bg-pink-500/10'
              }`}>
                <i className="fa-solid fa-arrows-split-up-and-left text-2xl group-hover:scale-125 transition-transform"></i>
              </div>
              <div className="mt-2 text-[10px] font-black text-center text-slate-500 uppercase">Layer 02</div>
           </div>

           {/* 脉冲渲染 */}
           {pulses.map(p => (
             <div 
                key={p.id}
                className={`absolute w-4 h-4 rounded-full shadow-[0_0_15px_currentColor] transition-all duration-[30ms] linear ${
                  p.color === 'red' ? 'text-red-500 bg-red-500' : p.color === 'blue' ? 'text-blue-500 bg-blue-500' : 'text-green-500 bg-green-500'
                }`}
                style={{
                  left: `${p.position}%`,
                  top: p.lane === 'top' ? '15%' : p.lane === 'middle' ? '50%' : '85%',
                  transform: 'translate(-50%, -50%)'
                }}
             >
                <div className="absolute inset-0 animate-ping opacity-50 rounded-full bg-current"></div>
             </div>
           ))}

           {!gameActive && (
             <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-40 flex flex-col items-center justify-center rounded-[2rem]">
                <i className="fa-solid fa-brain text-6xl text-cyan-400 mb-6 animate-pulse"></i>
                <h3 className="text-3xl font-black text-white mb-4 italic">神经网络初始化...</h3>
                <button 
                  onClick={() => {setGameActive(true); setScore(0); setPulses([]);}}
                  className="bg-cyan-500 text-slate-950 px-12 py-4 rounded-full font-black text-xl hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                >
                  启动脉冲流
                </button>
             </div>
           )}
        </div>

        {/* Footer Info */}
        <div className="flex justify-between items-end">
           <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 max-w-md">
             <p className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-widest">System Message</p>
             <p className="text-sm font-mono text-cyan-400 italic">
               <i className="fa-solid fa-terminal mr-2"></i>
               {message}
             </p>
           </div>
           
           <div className="text-right">
             <p className="text-[10px] font-bold text-slate-500 uppercase">Difficulty Engine</p>
             <div className="flex space-x-1 mt-1">
                {Array.from({length: 5}).map((_, i) => (
                  <div key={i} className={`h-1 w-4 rounded-full ${score / 50 >= i ? 'bg-red-500' : 'bg-slate-700'}`}></div>
                ))}
             </div>
           </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
          <h4 className="font-bold text-white flex items-center mb-2">
            <i className="fa-solid fa-lightbulb text-yellow-400 mr-3"></i>
            为什么这个难？
          </h4>
          <p className="text-slate-400 text-xs leading-relaxed">
            AI 的处理速度是极快的。在真正的神经网络中，每一秒都有数以亿计的信号在这样的路径中选择方向。通过点击切换，你就是在模拟“修改模型权重”的过程。
          </p>
        </div>
        <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
          <h4 className="font-bold text-white flex items-center mb-2">
            <i className="fa-solid fa-code-branch text-purple-400 mr-3"></i>
            分流逻辑
          </h4>
          <p className="text-slate-400 text-xs leading-relaxed">
            Layer 01 负责大方向分流，Layer 02 负责精细化分类。如果 Layer 01 选错了，后面的节点再怎么努力也无法修复错误！这就是为什么“底层逻辑”如此重要。
          </p>
        </div>
      </div>
    </div>
  );
};

export default NeuralPulse;
