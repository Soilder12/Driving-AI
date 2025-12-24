
import React, { useState } from 'react';

type Direction = 'N' | 'E' | 'S' | 'W';
type Command = 'FORWARD' | 'LEFT' | 'RIGHT';

const CodeQuest: React.FC = () => {
  const [showBriefing, setShowBriefing] = useState(true);
  const gridSize = 6;
  const [robot, setRobot] = useState({ x: 0, y: 5, dir: 'N' as Direction });
  const [commands, setCommands] = useState<Command[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [msg, setMsg] = useState('编写代码让机器人到达终点！避开火山口。');
  
  const target = { x: 5, y: 0 };
  const obstacles = [
    {x: 1, y: 1}, {x: 2, y: 2}, {x: 3, y: 3}, {x: 4, y: 4},
    {x: 1, y: 5}, {x: 4, y: 1}, {x: 0, y: 2}
  ];

  const reset = () => {
    setRobot({ x: 0, y: 5, dir: 'N' });
    setIsExecuting(false);
    setMsg('重置成功。请重新组合指令。');
  };

  const execute = async () => {
    setIsExecuting(true);
    let curX = 0;
    let curY = 5;
    let curDir = 'N' as Direction;
    setRobot({ x: curX, y: curY, dir: curDir });

    for (const cmd of commands) {
      await new Promise(r => setTimeout(r, 600));
      
      if (cmd === 'LEFT') {
        const dirs: Direction[] = ['N', 'W', 'S', 'E'];
        curDir = dirs[(dirs.indexOf(curDir) + 1) % 4];
      } else if (cmd === 'RIGHT') {
        const dirs: Direction[] = ['N', 'E', 'S', 'W'];
        curDir = dirs[(dirs.indexOf(curDir) + 1) % 4];
      } else if (cmd === 'FORWARD') {
        if (curDir === 'N' && curY > 0) curY -= 1;
        else if (curDir === 'S' && curY < gridSize - 1) curY += 1;
        else if (curDir === 'E' && curX < gridSize - 1) curX += 1;
        else if (curDir === 'W' && curX > 0) curX -= 1;
      }

      setRobot({ x: curX, y: curY, dir: curDir });

      if (obstacles.some(o => o.x === curX && o.y === curY)) {
        setMsg('糟糕！掉进火山口了！程序逻辑出错了。');
        setIsExecuting(false);
        return;
      }
    }

    if (curX === target.x && curY === target.y) {
      setMsg('代码特工！任务圆满完成！你成功驱动了 AI。');
    } else {
      setMsg('机器人没能到达终点，检查一下指令长度？');
    }
    setIsExecuting(false);
  };

  if (showBriefing) {
    return (
      <div className="p-4 md:p-8 animate-fade-in flex flex-col items-center justify-center min-h-[60vh]">
        <div className="max-w-4xl bg-slate-900 border-2 border-yellow-500/30 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50"></div>
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center border border-yellow-500/50">
              <i className="fa-solid fa-code text-yellow-400"></i>
            </div>
            <h2 className="text-3xl font-black text-white italic">知识点预热：指令特工</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-yellow-400 font-bold mb-3 flex items-center">
                <i className="fa-solid fa-list-ol mr-2"></i> 指令序列 (Sequence)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                编程就是编写一份极其精确的<b>“说明书”</b>。顺序错了，结果就会完全不同。
              </p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-green-400 font-bold mb-3 flex items-center">
                <i className="fa-solid fa-route mr-2"></i> 算法解决路径
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                通过组合简单的模块（前进、左转、右转），我们可以解决复杂的现实难题。
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => setShowBriefing(false)}
              className="bg-yellow-500 text-slate-950 px-12 py-4 rounded-full font-black text-xl hover:scale-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(234,179,8,0.4)]"
            >
              开启挑战
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 flex flex-col items-center animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black text-white mb-2 tracking-tight uppercase underline decoration-cyan-400">关卡 03: 代码特工</h2>
        <p className="text-slate-400 italic text-sm">通过拼图式的指令，给 AI 下达复杂的导航命令。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-6xl">
        <div className="bg-slate-900 p-6 rounded-[2rem] border-4 border-slate-700 shadow-2xl">
          <div className="grid grid-cols-6 gap-2 bg-slate-800 p-3 rounded-xl">
            {Array.from({ length: gridSize * gridSize }).map((_, i) => {
              const x = i % gridSize;
              const y = Math.floor(i / gridSize);
              const isRobot = robot.x === x && robot.y === y;
              const isTarget = target.x === x && target.y === y;
              const isObs = obstacles.some(o => o.x === x && o.y === y);

              return (
                <div key={i} className={`w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center relative transition-all duration-300 ${
                  isTarget ? 'bg-cyan-900/50 border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 
                  isObs ? 'bg-orange-950 border-orange-500 border-2' : 
                  'bg-slate-700 border border-slate-600'
                }`}>
                  {isRobot && (
                    <div className={`text-2xl text-cyan-400 transition-transform duration-300 ${
                      robot.dir === 'N' ? 'rotate-0' : robot.dir === 'E' ? 'rotate-90' : robot.dir === 'S' ? 'rotate-180' : '-rotate-90'
                    }`}>
                      <i className="fa-solid fa-robot"></i>
                    </div>
                  )}
                  {isTarget && <i className="fa-solid fa-key text-yellow-400 animate-bounce"></i>}
                  {isObs && <i className="fa-solid fa-fire text-orange-500 text-xs"></i>}
                </div>
              );
            })}
          </div>
          <div className="mt-6 p-4 bg-slate-800 rounded-xl border border-slate-700 text-cyan-100 text-xs font-mono">
            系统提示：{msg}
          </div>
        </div>

        <div className="bg-slate-800 p-8 rounded-[2rem] border border-slate-700 shadow-xl flex flex-col">
          <div className="flex-1">
             <h3 className="text-white font-bold mb-4 uppercase flex items-center">
               <i className="fa-solid fa-puzzle-piece text-yellow-400 mr-2"></i>
               指令序列 (Command Stack)
             </h3>
             <div className="flex flex-wrap gap-2 min-h-[120px] p-4 bg-slate-900 rounded-2xl border-2 border-dashed border-slate-600 mb-6">
                {commands.map((c, i) => (
                  <div key={i} className="bg-cyan-500 text-slate-900 px-3 py-1 rounded-md text-[10px] font-black flex items-center animate-scale-in">
                    {c}
                    <button onClick={() => setCommands(prev => prev.filter((_, idx) => idx !== i))} className="ml-2 text-slate-700 hover:text-white">
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                ))}
             </div>
             <div className="grid grid-cols-1 gap-3">
               <button onClick={() => setCommands([...commands, 'FORWARD'])} className="bg-slate-900 border border-slate-600 p-3 rounded-xl hover:bg-slate-700 text-slate-300 flex items-center group">
                 <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center mr-4 text-slate-900 font-bold italic text-xs">GO</div>
                 前进 1 格 (MOVE_FORWARD)
               </button>
               <button onClick={() => setCommands([...commands, 'LEFT'])} className="bg-slate-900 border border-slate-600 p-3 rounded-xl hover:bg-slate-700 text-slate-300 flex items-center group">
                 <div className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center mr-4 text-slate-900 font-bold italic text-xs">L</div>
                 向左转 (ROTATE_LEFT)
               </button>
               <button onClick={() => setCommands([...commands, 'RIGHT'])} className="bg-slate-900 border border-slate-600 p-3 rounded-xl hover:bg-slate-700 text-slate-300 flex items-center group">
                 <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center mr-4 text-slate-900 font-bold italic text-xs">R</div>
                 向右转 (ROTATE_RIGHT)
               </button>
             </div>
          </div>
          <div className="flex gap-4 mt-8 pt-6 border-t border-slate-700">
            <button onClick={execute} disabled={isExecuting || commands.length === 0} className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-black shadow-lg hover:brightness-110 active:scale-95 disabled:grayscale">
              运行代码 (RUN)
            </button>
            <button onClick={() => {setCommands([]); reset();}} className="bg-slate-700 text-slate-400 p-4 rounded-2xl hover:bg-slate-600">
              <i className="fa-solid fa-rotate-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeQuest;
