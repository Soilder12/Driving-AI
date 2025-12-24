
import React, { useState, useEffect, useCallback } from 'react';

type Shape = 'circle' | 'square' | 'triangle';
type Color = 'red' | 'blue' | 'yellow';

interface DataObject {
  id: number;
  shape: Shape;
  color: Color;
  size: 'small' | 'large';
}

interface FilterChip {
  id: string;
  label: string;
  type: 'color' | 'shape' | 'size';
  value: string;
}

const ALL_CHIPS: FilterChip[] = [
  { id: 'c-red', label: '红色', type: 'color', value: 'red' },
  { id: 'c-blue', label: '蓝色', type: 'color', value: 'blue' },
  { id: 's-circle', label: '圆形', type: 'shape', value: 'circle' },
  { id: 's-square', label: '方形', type: 'shape', value: 'square' },
  { id: 'z-large', label: '大型', type: 'size', value: 'large' },
];

const FeatureForge: React.FC = () => {
  const [activeChips, setActiveChips] = useState<FilterChip[]>([]);
  const [incomingData, setIncomingData] = useState<DataObject[]>([]);
  const [score, setScore] = useState(0);
  const [targetDesc, setTargetDesc] = useState('红色且圆形的物体');
  const [gameMsg, setGameMsg] = useState('配置你的解析逻辑！');

  // 生成新数据
  const generateData = useCallback(() => {
    const shapes: Shape[] = ['circle', 'square', 'triangle'];
    const colors: Color[] = ['red', 'blue', 'yellow'];
    const sizes: ('small' | 'large')[] = ['small', 'large'];
    
    return {
      id: Date.now() + Math.random(),
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: sizes[Math.floor(Math.random() * sizes.length)],
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIncomingData(prev => [...prev.slice(-4), generateData()]);
    }, 2000);
    return () => clearInterval(timer);
  }, [generateData]);

  const toggleChip = (chip: FilterChip) => {
    if (activeChips.find(c => c.id === chip.id)) {
      setActiveChips(activeChips.filter(c => c.id !== chip.id));
    } else if (activeChips.length < 3) {
      setActiveChips([...activeChips, chip]);
    }
  };

  const checkMatch = (data: DataObject) => {
    if (activeChips.length === 0) return false;
    
    // 简单的与逻辑：数据必须满足所有激活的芯片
    return activeChips.every(chip => {
      if (chip.type === 'color') return data.color === chip.value;
      if (chip.type === 'shape') return data.shape === chip.value;
      if (chip.type === 'size') return data.size === chip.value;
      return false;
    });
  };

  const handleProcess = (data: DataObject) => {
    const isCorrect = checkMatch(data);
    // 这里简单定义：我们需要的是“红色”且“圆形”
    const isActuallyWanted = data.color === 'red' && data.shape === 'circle';

    if (isCorrect && isActuallyWanted) {
      setScore(s => s + 10);
      setGameMsg('完美！逻辑解析正确。');
    } else if (isCorrect && !isActuallyWanted) {
      setScore(s => Math.max(0, s - 5));
      setGameMsg('错误：解析器抓住了错误的目标。');
    } else {
      setGameMsg('数据已过滤。');
    }
    setIncomingData(prev => prev.filter(d => d.id !== data.id));
  };

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in text-slate-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          关卡 02: 特征解析器
        </h2>
        <p className="text-slate-400 text-sm">AI 如何从一堆数据中精准识别目标？靠的是多层特征提取。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* 数据流 */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border-2 border-slate-800 rounded-3xl p-8 min-h-[300px] flex flex-col justify-between shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
                <div className="text-[10px] text-slate-500 font-bold mb-1">CURRENT SCORE</div>
                <div className="text-3xl font-mono font-black text-cyan-400">{score}</div>
             </div>

             <div className="mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">任务目标</span>
                <div className="text-xl font-bold text-white mt-1 flex items-center">
                  <i className="fa-solid fa-bullseye text-red-500 mr-3"></i>
                  解析并提取：<span className="text-yellow-400 ml-2">{targetDesc}</span>
                </div>
             </div>

             <div className="flex justify-around items-center py-10 bg-slate-800/30 rounded-2xl border border-slate-700/50">
                {incomingData.map((data) => (
                  <button 
                    key={data.id}
                    onClick={() => handleProcess(data)}
                    className="group relative flex flex-col items-center transition-all hover:scale-110 active:scale-95"
                  >
                    <div className={`
                      ${data.size === 'large' ? 'text-5xl' : 'text-3xl'}
                      ${data.color === 'red' ? 'text-red-500' : data.color === 'blue' ? 'text-blue-400' : 'text-yellow-400'}
                      filter drop-shadow-[0_0_8px_currentColor]
                    `}>
                      <i className={`fa-solid fa-${data.shape === 'circle' ? 'circle' : data.shape === 'square' ? 'square' : 'play -rotate-90'}`}></i>
                    </div>
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity bg-cyan-500 text-slate-900 text-[10px] font-black px-2 py-1 rounded">
                      点击解析
                    </div>
                  </button>
                ))}
             </div>

             <div className="text-center text-sm font-mono text-cyan-400/60 mt-4 animate-pulse">
               {gameMsg}
             </div>
          </div>
        </div>

        {/* 逻辑插槽 */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl flex flex-col">
          <h3 className="text-lg font-black mb-6 flex items-center text-white">
            <i className="fa-solid fa-microchip text-cyan-400 mr-3"></i>
            逻辑芯片组
          </h3>
          
          <div className="flex-1 space-y-3">
            {ALL_CHIPS.map(chip => (
              <button
                key={chip.id}
                onClick={() => toggleChip(chip)}
                className={`w-full p-4 rounded-xl border-2 transition-all flex justify-between items-center ${
                  activeChips.find(c => c.id === chip.id)
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-500'
                }`}
              >
                <span className="font-bold">{chip.label}</span>
                <i className={`fa-solid ${activeChips.find(c => c.id === chip.id) ? 'fa-check-circle' : 'fa-plus-circle opacity-30'}`}></i>
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="text-[10px] font-bold text-slate-500 mb-2 uppercase">当前解析链路</div>
            <div className="flex gap-2 min-h-[24px]">
              {activeChips.map(c => (
                <span key={c.id} className="text-[10px] font-black bg-cyan-500 text-slate-900 px-2 py-0.5 rounded">
                  {c.label}
                </span>
              ))}
              {activeChips.length === 0 && <span className="text-[10px] italic text-slate-600">未安装芯片...</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureForge;
