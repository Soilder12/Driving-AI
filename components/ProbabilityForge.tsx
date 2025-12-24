
import React, { useState, useEffect } from 'react';

interface PredictionOption {
  id: string;
  text: string;
  probability: number;
  type: 'safe' | 'creative' | 'risky';
  description: string;
}

const ProbabilityForge: React.FC = () => {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [stability, setStability] = useState(100);
  const [options, setOptions] = useState<PredictionOption[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const MAX_STEPS = 6;

  // Fix: Explicitly return PredictionOption[] to avoid type inference issues where 'type' becomes string instead of union
  const generateOptions = (currentStep: number): PredictionOption[] => {
    const data: Record<number, PredictionOption[]> = {
      0: [
        { id: '1', text: '探测', probability: 92, type: 'safe', description: '最稳健的选择。' },
        { id: '2', text: '扫描', probability: 65, type: 'creative', description: '消耗更多能量，但视野更广。' },
        { id: '3', text: '盲冲', probability: 15, type: 'risky', description: '极其冒险，AI认为这不合逻辑。' }
      ],
      1: [
        { id: '4', text: '前方有陨石', probability: 88, type: 'safe', description: '符合物理规律。' },
        { id: '5', text: '前方发现外星信号', probability: 45, type: 'creative', description: '有趣的发现。' },
        { id: '6', text: '前方是一块巨大的奶酪', probability: 5, type: 'risky', description: '典型的AI幻觉！' }
      ],
      // ... 更多步骤可以根据需要增加逻辑，这里通过随机模拟
    };

    // 如果数据不存在，生成随机选项
    if (!data[currentStep]) {
      const p1 = Math.floor(Math.random() * 20) + 75;
      const p2 = Math.floor(Math.random() * 30) + 30;
      const p3 = Math.floor(Math.random() * 20) + 5;
      return [
        { id: Math.random().toString(), text: '修正航线', probability: p1, type: 'safe' as const, description: '数据支持度高。' },
        { id: Math.random().toString(), text: '尝试加速', probability: p2, type: 'creative' as const, description: '中等风险。' },
        { id: Math.random().toString(), text: '发射所有导弹', probability: p3, type: 'risky' as const, description: '逻辑链断裂！' }
      ];
    }
    return data[currentStep];
  };

  useEffect(() => {
    if (gameState === 'playing') {
      setOptions(generateOptions(step));
    }
  }, [step, gameState]);

  const handleSelect = (option: PredictionOption) => {
    setHistory([...history, option.text]);
    
    // 稳定性逻辑：低概率增加风险
    let stabDamage = 0;
    if (option.type === 'creative') stabDamage = 15;
    if (option.type === 'risky') stabDamage = 45;
    
    const newStability = Math.max(0, stability - stabDamage);
    setStability(newStability);

    if (newStability <= 0) {
      setGameState('lost');
    } else if (step + 1 >= MAX_STEPS) {
      setGameState('won');
    } else {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setStep(0);
    setHistory([]);
    setStability(100);
    setGameState('playing');
  };

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in text-slate-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 italic">
          关卡 02: 概率预测工坊
        </h2>
        <p className="text-slate-400 text-sm">AI 并不“理解”世界，它只是在猜测下一个最可能的答案。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* 左侧：逻辑链展示 */}
        <div className="lg:col-span-2 flex flex-col space-y-4">
          <div className="bg-slate-900/80 border-2 border-slate-800 rounded-[2rem] p-8 min-h-[400px] relative shadow-2xl overflow-hidden">
             {/* 背景网格线 */}
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
             
             <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Current Thought Chain</span>
                <div className="flex items-center space-x-2">
                   <span className="text-[10px] font-black text-slate-500 uppercase">Stability</span>
                   <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                      <div className={`h-full transition-all duration-500 ${stability > 50 ? 'bg-cyan-500' : 'bg-red-500 animate-pulse'}`} style={{width: `${stability}%`}}></div>
                   </div>
                </div>
             </div>

             <div className="flex flex-col-reverse space-y-reverse space-y-3">
                {history.map((text, i) => (
                  <div key={i} className="flex items-center space-x-4 animate-scale-in origin-left">
                     <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-mono text-[10px] text-cyan-400">
                       {i + 1}
                     </div>
                     <div className="px-6 py-2 rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 text-sm font-bold shadow-lg">
                       {text}
                     </div>
                  </div>
                ))}
                {gameState === 'playing' && (
                  <div className="flex items-center space-x-4 animate-pulse">
                     <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center font-mono text-[10px] text-cyan-400">
                       {step + 1}
                     </div>
                     <div className="px-6 py-2 rounded-xl border-2 border-dashed border-cyan-500/30 text-cyan-500/50 text-sm italic">
                       正在等待预测选择...
                     </div>
                  </div>
                )}
             </div>

             {gameState !== 'playing' && (
               <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center z-30 p-10 text-center">
                  <i className={`fa-solid ${gameState === 'won' ? 'fa-circle-check text-green-500' : 'fa-triangle-exclamation text-red-500'} text-6xl mb-6`}></i>
                  <h3 className="text-3xl font-black mb-4 italic uppercase">
                    {gameState === 'won' ? '逻辑链路闭合！' : 'AI 系统崩溃 (Hallucination)'}
                  </h3>
                  <p className="text-slate-400 text-sm mb-8 max-w-sm">
                    {gameState === 'won' 
                      ? '恭喜你！AI 成功预测了逻辑链路，没有产生幻觉。' 
                      : 'AI 的预测概率过低，逻辑链发生了断裂，产生了严重的幻觉。'}
                  </p>
                  <button onClick={reset} className="px-8 py-3 bg-white text-slate-900 rounded-full font-black hover:scale-105 active:scale-95 transition-all">
                    重新启动核心
                  </button>
               </div>
             )}
          </div>
        </div>

        {/* 右侧：选项选择 */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl flex flex-col">
          <h3 className="text-lg font-black mb-6 flex items-center text-white italic">
            <i className="fa-solid fa-microchip text-orange-400 mr-3"></i>
            预测概率云 (Token Selection)
          </h3>
          
          <div className="space-y-4 flex-1">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelect(option)}
                className={`w-full p-6 rounded-2xl border-2 transition-all text-left group ${
                  option.type === 'safe' 
                  ? 'border-slate-800 bg-slate-800/50 hover:border-cyan-500' 
                  : option.type === 'creative'
                  ? 'border-slate-800 bg-slate-800/50 hover:border-purple-500'
                  : 'border-slate-800 bg-slate-800/50 hover:border-red-500'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[10px] font-black uppercase ${
                    option.type === 'safe' ? 'text-cyan-400' : option.type === 'creative' ? 'text-purple-400' : 'text-red-500'
                  }`}>
                    Probability: {option.probability}%
                  </span>
                  <i className={`fa-solid ${option.type === 'safe' ? 'fa-shield-halved' : option.type === 'creative' ? 'fa-wand-magic-sparkles' : 'fa-skull-crossbones'} opacity-30 group-hover:opacity-100 transition-opacity`}></i>
                </div>
                <div className="text-lg font-bold text-white mb-1">{option.text}</div>
                <div className="text-xs text-slate-500 italic">{option.description}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-slate-950 rounded-xl border border-slate-800">
            <p className="text-[10px] text-slate-600 leading-relaxed italic">
              <b>老师导语：</b> 看到那些百分比了吗？这就是“采样”。AI 会计算出多个可能的 Token，然后根据概率进行选择。高概率通常比较安全，低概率则更有趣（但也更危险！）。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProbabilityForge;
