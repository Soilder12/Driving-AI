
import React, { useState, useEffect } from 'react';

const Level1_Rules: React.FC = () => {
  const gridSize = 5;
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [targetPos] = useState({ x: 4, y: 4 });
  const [obstacles] = useState([{x: 1, y: 1}, {x: 2, y: 3}, {x: 3, y: 2}]);
  const [commands, setCommands] = useState<string[]>([]);
  const [isMoving, setIsMoving] = useState(false);
  const [msg, setMsg] = useState('请指挥机器人躲避障碍，到达终点！');

  const move = async () => {
    setIsMoving(true);
    let current = { x: 0, y: 0 };
    setRobotPos(current);
    
    for (const cmd of commands) {
      await new Promise(r => setTimeout(r, 500));
      let next = { ...current };
      if (cmd === 'UP' && next.y > 0) next.y -= 1;
      if (cmd === 'DOWN' && next.y < gridSize - 1) next.y += 1;
      if (cmd === 'LEFT' && next.x > 0) next.x -= 1;
      if (cmd === 'RIGHT' && next.x < gridSize - 1) next.x += 1;
      
      if (obstacles.some(o => o.x === next.x && o.y === next.y)) {
        setMsg('哎呀！碰到障碍了，规则写得不严谨哦！');
        setIsMoving(false);
        return;
      }
      current = next;
      setRobotPos(current);
    }
    
    if (current.x === targetPos.x && current.y === targetPos.y) {
      setMsg('太棒了！你的“指令编程”成功驱动了 AI！');
    } else {
      setMsg('机器人停在了半路，还需要更多指令。');
    }
    setIsMoving(false);
  };

  const addCmd = (c: string) => {
    if (commands.length < 10) setCommands([...commands, c]);
  };

  return (
    <div className="flex flex-col items-center p-4 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-indigo-900">关卡1：规则指挥官</h2>
        <p className="text-indigo-600 bg-white px-4 py-2 rounded-full shadow-sm mt-2">{msg}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* 地图区 */}
        <div className="grid grid-cols-5 gap-2 bg-indigo-200 p-4 rounded-xl shadow-inner border-4 border-indigo-300">
          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isTarget = targetPos.x === x && targetPos.y === y;
            const isObs = obstacles.some(o => o.x === x && o.y === y);

            return (
              <div key={i} className={`w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center text-2xl transition-all ${
                isTarget ? 'bg-yellow-300 animate-pulse' : 
                isObs ? 'bg-gray-700' : 'bg-white'
              }`}>
                {isRobot && <i className="fa-solid fa-robot text-indigo-600"></i>}
                {isTarget && !isRobot && <i className="fa-solid fa-flag-checkered text-red-500"></i>}
                {isObs && <i className="fa-solid fa-triangle-exclamation text-yellow-500 text-sm"></i>}
              </div>
            );
          })}
        </div>

        {/* 控制区 */}
        <div className="bg-white p-6 rounded-3xl shadow-xl w-full max-w-sm flex flex-col space-y-4">
          <div className="flex flex-wrap gap-2 min-h-[50px] p-2 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            {commands.map((c, i) => (
              <span key={i} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md text-xs font-bold">
                {c === 'UP' ? '↑' : c === 'DOWN' ? '↓' : c === 'LEFT' ? '←' : '→'}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <div />
            <button onClick={() => addCmd('UP')} className="p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"><i className="fa-solid fa-chevron-up"></i></button>
            <div />
            <button onClick={() => addCmd('LEFT')} className="p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"><i className="fa-solid fa-chevron-left"></i></button>
            <button onClick={() => addCmd('DOWN')} className="p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"><i className="fa-solid fa-chevron-down"></i></button>
            <button onClick={() => addCmd('RIGHT')} className="p-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"><i className="fa-solid fa-chevron-right"></i></button>
          </div>

          <div className="flex gap-2 pt-4 border-t">
            <button onClick={move} disabled={isMoving || commands.length === 0} className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold shadow-lg active:scale-95 disabled:bg-gray-300">
              运行指令
            </button>
            <button onClick={() => {setCommands([]); setRobotPos({x:0, y:0}); setMsg('重置成功，重新设计吧！')}} className="p-3 bg-red-100 text-red-600 rounded-xl">
              <i className="fa-solid fa-rotate-left"></i>
            </button>
          </div>
          <p className="text-[10px] text-gray-400">核心点：这就是“基于规则的编程”，AI 只能听从你预设的逻辑。</p>
        </div>
      </div>
    </div>
  );
};

export default Level1_Rules;
