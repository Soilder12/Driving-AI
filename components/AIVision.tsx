
import React, { useState } from 'react';

interface ObjectData {
  id: string;
  name: string;
  icon: string;
  color: string;
  layer1: string; // Edges description
  layer2: string; // Pattern description
  conclusion: string;
  aiError?: string; // Optional hallucination
}

const DATABASE: ObjectData[] = [
  {
    id: '1',
    name: '自行车',
    icon: 'fa-bicycle',
    color: 'text-blue-400',
    layer1: '检测到两个平行的圆环，以及多条交叉的直线段。',
    layer2: '识别到链条传动结构与辐条的重复几何纹理。',
    conclusion: '结合轮廓与结构，判定为两轮交通工具。'
  },
  {
    id: '2',
    name: '甜甜圈',
    icon: 'fa-compact-disc', // 用类似的形状模拟错误
    color: 'text-pink-400',
    layer1: '闭合的圆环曲线，中心区域缺失。',
    layer2: '表面具有高反光纹理，边缘平滑。',
    conclusion: 'AI 判定为：救生圈 (置信度 85%)',
    aiError: '注意！AI 因为两者层级1特征极其相似而发生了“误判”。'
  },
  {
    id: '3',
    name: '猫',
    icon: 'fa-cat',
    color: 'text-orange-400',
    layer1: '顶部检测到两个尖锐的三角形，下方有椭圆轮廓。',
    layer2: '密集的线性纹理（毛发）与横向细长线条（胡须）。',
    conclusion: '生物特征匹配成功，识别为小型哺乳动物：猫。'
  }
];

const AIVision: React.FC = () => {
  const [showBriefing, setShowBriefing] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeLayer, setActiveLayer] = useState<0 | 1 | 2 | 3>(0);
  const [isScanning, setIsScanning] = useState(false);

  const currentObj = DATABASE[currentIndex];

  const handleNext = () => {
    setActiveLayer(0);
    setCurrentIndex((prev) => (prev + 1) % DATABASE.length);
  };

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setActiveLayer(1);
    }, 1500);
  };

  if (showBriefing) {
    return (
      <div className="p-4 md:p-8 animate-fade-in flex flex-col items-center justify-center min-h-[60vh]">
        <div className="max-w-4xl bg-slate-900 border-2 border-purple-500/30 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/50">
              <i className="fa-solid fa-eye text-purple-400"></i>
            </div>
            <h2 className="text-3xl font-black text-white italic">知识点预热：AI 视觉之眼</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-center">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <div className="text-2xl text-cyan-400 mb-2 font-mono">01</div>
              <h3 className="text-white font-bold mb-1">线条与边缘</h3>
              <p className="text-slate-400 text-xs italic">AI 首先识别物体的轮廓线条。</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <div className="text-2xl text-purple-400 mb-2 font-mono">02</div>
              <h3 className="text-white font-bold mb-1">局部与纹理</h3>
              <p className="text-slate-400 text-xs italic">接着分析颜色、图案和重复的纹理。</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <div className="text-2xl text-yellow-400 mb-2 font-mono">03</div>
              <h3 className="text-white font-bold mb-1">整体逻辑判断</h3>
              <p className="text-slate-400 text-xs italic">最后根据前两层的特征，猜测物体身份。</p>
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => setShowBriefing(false)}
              className="bg-purple-600 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(147,51,234,0.4)]"
            >
              开启挑战
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in text-slate-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 italic">
          关卡 02: AI 视觉层级扫描
        </h2>
        <p className="text-slate-400 text-sm italic">AI 并不看“物体”，它看的是层层叠加的“特征”。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border-4 border-slate-800 rounded-[3rem] p-12 min-h-[500px] flex flex-col items-center justify-center relative shadow-2xl overflow-hidden group">
            {isScanning && (
              <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                <div className="w-full h-1 bg-cyan-400 shadow-[0_0_20px_cyan] animate-scan-line"></div>
              </div>
            )}
            <div className="w-full h-full flex flex-col items-center justify-center">
              {activeLayer === 0 ? (
                <div className="text-center space-y-6">
                  <div className="w-48 h-48 rounded-full border-4 border-dashed border-slate-700 flex items-center justify-center animate-spin-slow">
                    <i className="fa-solid fa-expand text-6xl text-slate-700"></i>
                  </div>
                  <button 
                    onClick={startScan}
                    className="bg-cyan-500 text-slate-950 px-12 py-4 rounded-full font-black text-xl hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                  >
                    开始神经网络扫描
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-12 w-full animate-fade-in">
                  <div className={`text-[12rem] transition-all duration-700 ${currentObj.color} ${
                    activeLayer === 1 ? 'blur-2xl grayscale' : 
                    activeLayer === 2 ? 'blur-md' : 'scale-110 drop-shadow-[0_0_30px_currentColor]'
                  }`}>
                    <i className={`fa-solid ${currentObj.icon}`}></i>
                  </div>
                  <div className="w-full bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                    <h4 className="text-cyan-400 font-bold text-xs uppercase mb-2 flex items-center">
                      <i className="fa-solid fa-microchip mr-2"></i>
                      当前层级：Layer {activeLayer}
                    </h4>
                    <p className="text-lg font-medium leading-relaxed italic">
                      {activeLayer === 1 && currentObj.layer1}
                      {activeLayer === 2 && currentObj.layer2}
                      {activeLayer === 3 && currentObj.conclusion}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl flex flex-col h-full">
            <h3 className="text-lg font-black mb-8 flex items-center text-white italic">
              <i className="fa-solid fa-sliders text-cyan-400 mr-3"></i>
              视觉特征控制器
            </h3>
            <div className="flex-1 space-y-6">
              {[1, 2, 3].map((l) => (
                <button
                  key={l}
                  disabled={activeLayer === 0 || isScanning}
                  onClick={() => setActiveLayer(l as any)}
                  className={`w-full group p-6 rounded-2xl border-2 transition-all flex flex-col items-start ${
                    activeLayer === l 
                    ? 'border-cyan-400 bg-cyan-400/10 shadow-[0_0_20px_rgba(6,182,212,0.2)]' 
                    : 'border-slate-800 bg-slate-800/50 hover:border-slate-600 disabled:opacity-20'
                  }`}
                >
                  <div className="flex justify-between w-full mb-1">
                    <span className={`text-[10px] font-black uppercase ${activeLayer === l ? 'text-cyan-400' : 'text-slate-500'}`}>
                      Level {l}
                    </span>
                    <i className={`fa-solid ${l === 1 ? 'fa-bezier-curve' : l === 2 ? 'fa-braid' : 'fa-brain'} ${activeLayer === l ? 'text-cyan-400' : 'text-slate-600'}`}></i>
                  </div>
                  <span className={`text-lg font-bold ${activeLayer === l ? 'text-white' : 'text-slate-400'}`}>
                    {l === 1 ? '线条与边缘' : l === 2 ? '纹理与局部' : '全局特征识别'}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-slate-800">
              <button 
                onClick={handleNext}
                disabled={activeLayer !== 3}
                className="w-full py-4 rounded-xl font-black bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-700 disabled:opacity-30"
              >
                下一个测试样本
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan-line {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan-line {
          position: absolute;
          animation: scan-line 2s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AIVision;
