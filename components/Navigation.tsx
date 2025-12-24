
import React from 'react';
import { LessonStage } from '../types';

interface NavigationProps {
  currentStage: LessonStage;
  onNavigate: (stage: LessonStage) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentStage, onNavigate }) => {
  const stages = [
    { id: LessonStage.INTRO, label: '实验室大厅', icon: 'fa-house-laptop' },
    { id: LessonStage.RULES, label: '01 逻辑指挥', icon: 'fa-traffic-light' },
    { id: LessonStage.VISION, label: '02 AI 视觉', icon: 'fa-eye' },
    { id: LessonStage.QUEST, label: '03 代码特工', icon: 'fa-code' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-800 px-4 py-2 flex justify-around items-center z-50 md:relative md:bg-transparent md:border-none md:flex-col md:w-64 md:h-screen md:justify-start md:pt-10">
      <div className="hidden md:block mb-10 px-6 w-full text-center">
        <h1 className="text-2xl font-black text-white tracking-tighter italic">
          <span className="text-cyan-400">AI</span> LOGIC
        </h1>
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-1 opacity-50"></div>
      </div>
      
      {stages.map((stage) => (
        <button
          key={stage.id}
          onClick={() => onNavigate(stage.id)}
          className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-500 md:w-full md:flex-row md:mb-4 md:px-6 ${
            currentStage === stage.id
              ? 'bg-cyan-500 text-slate-900 shadow-[0_0_25px_rgba(6,182,212,0.4)] scale-105'
              : 'text-slate-500 hover:text-cyan-400 hover:bg-slate-900/50'
          }`}
        >
          <i className={`fa-solid ${stage.icon} text-xl md:mr-4`}></i>
          <span className="text-[10px] uppercase font-black mt-1 md:mt-0 md:text-sm">{stage.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
