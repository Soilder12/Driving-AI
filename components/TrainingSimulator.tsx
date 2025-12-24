
import React, { useState } from 'react';

const TrainingSimulator: React.FC = () => {
  const [trainingCount, setTrainingCount] = useState(0);
  const [isTraining, setIsTraining] = useState(false);
  const [result, setResult] = useState<null | { label: string, confidence: number }>(null);

  const images = [
    { url: 'https://picsum.photos/seed/cat1/200/200', type: 'cat' },
    { url: 'https://picsum.photos/seed/dog1/200/200', type: 'not-cat' },
    { url: 'https://picsum.photos/seed/cat2/200/200', type: 'cat' },
    { url: 'https://picsum.photos/seed/bread/200/200', type: 'not-cat' },
    { url: 'https://picsum.photos/seed/cat3/200/200', type: 'cat' },
  ];

  const handleTrain = () => {
    setIsTraining(true);
    setResult(null);
    setTimeout(() => {
      setTrainingCount(prev => Math.min(prev + 10, 100));
      setIsTraining(false);
    }, 1500);
  };

  const handleTest = () => {
    if (trainingCount === 0) {
      alert("请先添加训练数据！");
      return;
    }
    const confidence = trainingCount + (Math.random() * 10 - 5);
    setResult({
      label: '看起来像是一只猫',
      confidence: Math.max(0, Math.min(99.9, confidence))
    });
  };

  return (
    <div className="p-6 space-y-8 flex flex-col items-center max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-indigo-900">训练模型 (Train Model)</h2>
        <p className="text-indigo-600">不要告诉 AI 答案，而是让它当一个“超级学生”，自己从数据里总结规律。</p>
      </div>

      <div className="w-full bg-white p-8 rounded-3xl shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Step 1: Data Collection */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center border-b pb-2">
            <span className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs mr-2">1</span>
            收集数据与喂食
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {images.map((img, i) => (
              <img key={i} src={img.url} className="rounded-lg shadow-sm w-full aspect-square object-cover" alt="train" />
            ))}
          </div>
          <button 
            onClick={handleTrain}
            disabled={isTraining || trainingCount >= 100}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 disabled:bg-gray-300"
          >
            {isTraining ? (
              <span className="flex items-center justify-center">
                <i className="fa-solid fa-spinner animate-spin mr-2"></i> 学习中...
              </span>
            ) : trainingCount >= 100 ? '学习完毕！' : '喂食 AI 数据 (+10张图片)'}
          </button>
        </div>

        {/* Step 2: Training Progress */}
        <div className="space-y-6 flex flex-col items-center justify-center">
          <h3 className="font-bold text-lg text-center">AI 大脑发育度</h3>
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                strokeDasharray={440} 
                strokeDashoffset={440 - (440 * trainingCount) / 100}
                className="text-indigo-500 transition-all duration-1000 ease-out" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-indigo-900">
              <i className="fa-solid fa-brain text-3xl mb-1 animate-pulse"></i>
              <span className="text-2xl font-black">{trainingCount}%</span>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 px-4 italic">
            {trainingCount < 30 ? "AI 还在发呆，它没见过猫..." : 
             trainingCount < 70 ? "AI 总结出了'猫有两只耳朵'的特征！" : 
             "超级教练：AI 已经掌握了猫的精髓！"}
          </div>
        </div>

        {/* Step 3: Inference / Decision */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center border-b pb-2">
            <span className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs mr-2">3</span>
            做出决策
          </h3>
          <div className="bg-indigo-50 p-6 rounded-2xl flex flex-col items-center min-h-[200px] justify-center text-center">
            {result ? (
              <div className="animate-bounce">
                <p className="font-bold text-indigo-900 text-xl">{result.label}</p>
                <p className="text-indigo-500 font-mono">置信度: {result.confidence.toFixed(1)}%</p>
                <div className="mt-4 bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold">判断正确!</div>
              </div>
            ) : (
              <div className="space-y-2">
                 <div className="w-32 h-32 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
                  <i className="fa-solid fa-question text-4xl"></i>
                </div>
                <p className="text-xs text-gray-500">给它一张新照片试试？</p>
              </div>
            )}
          </div>
          <button 
            onClick={handleTest}
            className="w-full py-4 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-all shadow-md active:scale-95"
          >
            给 AI 一张新图
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrainingSimulator;
