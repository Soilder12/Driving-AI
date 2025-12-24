
import React, { useState, useEffect } from 'react';

const shapes = [
  { id: 1, type: 'circle', icon: 'fa-circle', color: 'text-blue-500' },
  { id: 2, type: 'square', icon: 'fa-square', color: 'text-red-500' },
  { id: 3, type: 'triangle', icon: 'fa-play -rotate-90', color: 'text-green-500' },
  { id: 4, type: 'circle', icon: 'fa-circle', color: 'text-purple-500' },
  { id: 5, type: 'square', icon: 'fa-square', color: 'text-orange-500' },
];

const Level2_Data: React.FC = () => {
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [aiConfidence, setAiConfidence] = useState(0);

  const handleClassify = (type: string) => {
    if (shapes[currentIndex].type === type) {
      setScore(score + 1);
      setAiConfidence(prev => Math.min(prev + 20, 100));
    }
    
    if (currentIndex < shapes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsDone(true);
    }
  };

  return (
    <div className="flex flex-col items-center p-4 space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-indigo-900">关卡2：图形侦探</h2>
        <p className="text-indigo-600">你现在是 AI 的老师，正在给它喂“知识点”。</p>
      </div>

      {!isDone ? (
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl flex flex-col items-center space-y-8 border-8 border-indigo-100 relative">
          <div className="absolute -top-4 -right-4 bg-yellow-400 text-indigo-900 px-4 py-1 rounded-full font-black shadow-lg">
            样本 {currentIndex + 1} / {shapes.length}
          </div>
          
          <div className={`text-8xl transition-all transform scale-125 ${shapes[currentIndex].color}`}>
            <i className={`fa-solid ${shapes[currentIndex].icon}`}></i>
          </div>

          <div className="flex gap-4">
            <button onClick={() => handleClassify('circle')} className="px-6 py-3 bg-blue-500 text-white rounded-2xl font-bold hover:bg-blue-600 shadow-md">这是圆形</button>
            <button onClick={() => handleClassify('square')} className="px-6 py-3 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 shadow-md">这是方形</button>
            <button onClick={() => handleClassify('triangle')} className="px-6 py-3 bg-green-500 text-white rounded-2xl font-bold hover:bg-green-600 shadow-md">这是三角形</button>
          </div>
        </div>
      ) : (
        <div className="bg-green-500 text-white p-8 rounded-3xl shadow-xl text-center space-y-4 max-w-md">
          <i className="fa-solid fa-graduation-cap text-6xl"></i>
          <h3 className="text-2xl font-bold">标注完成！</h3>
          <p>AI 的学习准确率：{(score/shapes.length*100).toFixed(0)}%</p>
          <p className="text-sm opacity-90 italic text-left p-4 bg-white/10 rounded-xl">
            核心点：这就是“机器学习”。我们不告诉 AI 怎么分，而是给它成千上万的例子，让它自己总结特征。
          </p>
          <button onClick={() => {setCurrentIndex(0); setScore(0); setIsDone(false); setAiConfidence(0)}} className="bg-white text-green-600 px-8 py-2 rounded-full font-bold">重新训练</button>
        </div>
      )}

      <div className="w-full max-w-md">
        <div className="flex justify-between text-xs font-bold text-indigo-400 mb-1">
          <span>AI 脑电波稳定性</span>
          <span>{aiConfidence}%</span>
        </div>
        <div className="w-full h-4 bg-white rounded-full overflow-hidden shadow-inner p-1 border">
          <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{width: `${aiConfidence}%`}}></div>
        </div>
      </div>
    </div>
  );
};

export default Level2_Data;
