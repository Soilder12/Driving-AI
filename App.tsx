
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import LessonIntro from './components/LessonIntro';
import RuleSimulator from './components/RuleSimulator';
import AIVision from './components/AIVision';
import CodeQuest from './components/CodeQuest';
import { LessonStage } from './types';

const App: React.FC = () => {
  const [stage, setStage] = useState<LessonStage>(LessonStage.INTRO);

  const renderContent = () => {
    switch (stage) {
      case LessonStage.INTRO:
        return <LessonIntro />;
      case LessonStage.RULES:
        return <RuleSimulator />;
      case LessonStage.VISION:
        return <AIVision />;
      case LessonStage.QUEST:
        return <CodeQuest />;
      default:
        return <LessonIntro />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 md:flex flex-row overflow-hidden selection:bg-cyan-500 selection:text-slate-900">
      <Navigation currentStage={stage} onNavigate={setStage} />
      <main className="flex-1 pb-24 md:pb-0 md:h-screen md:overflow-y-auto pt-8 md:pt-0">
        <header className="px-6 md:px-12 py-4 flex justify-between items-center sticky top-0 bg-slate-950/80 backdrop-blur-md z-40 border-b border-slate-800">
           <div className="flex items-center space-x-3">
             <div className="bg-cyan-500 text-slate-900 w-10 h-10 rounded-xl flex items-center justify-center font-black shadow-[0_0_15px_rgba(6,182,212,0.5)]">AI</div>
             <span className="font-black text-white tracking-tighter uppercase">Logic Laboratory</span>
           </div>
           <div className="flex items-center space-x-4">
              <div className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full border border-cyan-400/20 hidden sm:block uppercase tracking-widest">
                AI Logic Lab v3.0
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3].map(i => (
                   <div key={i} className={`w-2 h-2 rounded-full ${stage !== LessonStage.INTRO && stagesCount(stage) >= i ? 'bg-cyan-400 shadow-[0_0_8px_cyan]' : 'bg-slate-700'}`}></div>
                ))}
              </div>
           </div>
        </header>

        <div className="max-w-7xl mx-auto py-4">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const stagesCount = (stage: LessonStage) => {
  if (stage === LessonStage.RULES) return 1;
  if (stage === LessonStage.VISION) return 2;
  if (stage === LessonStage.QUEST) return 3;
  return 0;
}

export default App;
