
import React, { useState, useEffect, useRef } from 'react';

type ItemType = 'apple' | 'bomb' | 'crystal';

interface Item {
  id: number;
  type: ItemType;
  pos: number; // 0 to 100
}

const SortingFactory: React.FC = () => {
  const [score, setScore] = useState(0);
  const [items, setItems] = useState<Item[]>([]);
  const [gameActive, setGameActive] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(0.8);
  const nextId = useRef(0);

  useEffect(() => {
    if (!gameActive) return;

    const spawnInterval = setInterval(() => {
      const types: ItemType[] = ['apple', 'bomb', 'crystal'];
      const newItem: Item = {
        id: nextId.current++,
        type: types[Math.floor(Math.random() * types.length)],
        pos: 0
      };
      setItems(prev => [...prev, newItem]);
    }, 1500 - Math.min(score * 10, 800));

    const gameLoop = setInterval(() => {
      setItems(prev => {
        const next = prev.map(item => ({ ...item, pos: item.pos + speed }));
        // Check if any item fell off without being clicked
        const missed = next.find(item => item.pos > 95);
        if (missed) {
           setGameActive(false);
           return [];
        }
        return next;
      });
    }, 20);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(gameLoop);
    };
  }, [gameActive, score, speed]);

  const handleSort = (id: number, correct: boolean) => {
    if (!correct) {
      setGameActive(false);
      return;
    }
    setScore(s => s + 1);
    setSpeed(s => s + 0.02);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const getIcon = (type: ItemType) => {
    switch(type) {
      case 'apple': return 'fa-apple-whole text-red-500';
      case 'bomb': return 'fa-bomb text-slate-400';
      case 'crystal': return 'fa-gem text-cyan-400';
    }
  };

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in h-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">关卡 02: 极速分拣工厂</h2>
        <p className="text-slate-400 italic text-sm">你是 AI 的“数据标注员”。如果标注错了，AI 就学坏了！</p>
      </div>

      <div className="w-full max-w-4xl bg-slate-800 border-4 border-slate-700 rounded-[3rem] p-8 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-between">
        {/* HUD */}
        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="bg-slate-900 px-6 py-2 rounded-full border border-slate-700">
            <span className="text-slate-500 text-xs font-bold mr-3">SCORE</span>
            <span className="text-2xl font-mono font-bold text-yellow-400">{score}</span>
          </div>
          <div className="bg-slate-900 px-6 py-2 rounded-full border border-slate-700">
            <span className="text-slate-500 text-xs font-bold mr-3">BEST</span>
            <span className="text-2xl font-mono font-bold text-cyan-400">{Math.max(score, highScore)}</span>
          </div>
        </div>

        {/* Conveyor Belt */}
        <div className="relative h-32 bg-slate-900 rounded-2xl border-2 border-slate-700 mb-12 flex items-center shadow-inner">
           <div className="absolute inset-0 flex items-center">
             <div className="w-full h-1 bg-slate-800/50"></div>
           </div>
           
           {items.map(item => (
             <div 
                key={item.id}
                className="absolute transition-all transform -translate-y-1/2 cursor-pointer hover:scale-110"
                style={{ left: `${item.pos}%`, top: '50%' }}
             >
                <div className="w-16 h-16 bg-slate-800 border-2 border-slate-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                  <i className={`fa-solid ${getIcon(item.type)}`}></i>
                </div>
             </div>
           ))}

           {!gameActive && (
             <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center rounded-2xl">
               <h3 className="text-2xl font-black text-white mb-4">准备好了吗？</h3>
               <button 
                onClick={() => {setGameActive(true); setScore(0); setSpeed(0.8); nextId.current = 0;}}
                className="bg-yellow-400 text-slate-900 px-10 py-3 rounded-full font-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)]"
               >
                 开始分拣
               </button>
             </div>
           )}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-4">
          <button 
            onClick={() => {
              const target = items.find(i => i.pos > 60 && i.pos < 90);
              if (target) handleSort(target.id, target.type === 'apple');
            }}
            className="flex flex-col items-center p-4 bg-red-900/20 border-2 border-red-500/50 rounded-2xl hover:bg-red-500 hover:text-white transition-all text-red-500"
          >
            <i className="fa-solid fa-apple-whole text-2xl mb-2"></i>
            <span className="text-xs font-bold">分类：苹果</span>
          </button>
          
          <button 
            onClick={() => {
              const target = items.find(i => i.pos > 60 && i.pos < 90);
              if (target) handleSort(target.id, target.type === 'crystal');
            }}
            className="flex flex-col items-center p-4 bg-cyan-900/20 border-2 border-cyan-500/50 rounded-2xl hover:bg-cyan-500 hover:text-white transition-all text-cyan-500"
          >
            <i className="fa-solid fa-gem text-2xl mb-2"></i>
            <span className="text-xs font-bold">分类：水晶</span>
          </button>

          <button 
            onClick={() => {
              const target = items.find(i => i.pos > 60 && i.pos < 90);
              if (target) handleSort(target.id, target.type === 'bomb');
            }}
            className="flex flex-col items-center p-4 bg-slate-700/20 border-2 border-slate-500/50 rounded-2xl hover:bg-slate-500 hover:text-white transition-all text-slate-400"
          >
            <i className="fa-solid fa-bomb text-2xl mb-2"></i>
            <span className="text-xs font-bold">分类：危险品</span>
          </button>
        </div>

        <p className="mt-8 text-center text-slate-500 text-[10px] font-medium tracking-tight">
          游戏规则：在物体到达传送带末端（黄色区域）前点击正确的分类。速度会随分数增加！
        </p>
      </div>
    </div>
  );
};

export default SortingFactory;
