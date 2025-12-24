
import React from 'react';

const LessonSummary: React.FC = () => {
  return (
    <div className="p-6 space-y-8 flex flex-col items-center max-w-4xl mx-auto animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-indigo-900">课程总结 & 作业</h2>
        <p className="text-indigo-600 mt-2">编程是让 AI “魔法”真正生效的咒语。</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl w-full border border-indigo-50">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-indigo-100">
              <th className="py-4 text-indigo-900 font-bold">核心概念</th>
              <th className="py-4 text-indigo-900 font-bold">趣味比喻</th>
              <th className="py-4 text-indigo-900 font-bold">作用</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            <tr>
              <td className="py-4 font-bold text-indigo-600">编程</td>
              <td className="py-4">AI 的“语言” / “咒语”</td>
              <td className="py-4 text-gray-600">驱动 AI，让它理解并执行指令</td>
            </tr>
            <tr>
              <td className="py-4 font-bold text-indigo-600">图形化编程</td>
              <td className="py-4">乐高 / 拼图</td>
              <td className="py-4 text-gray-600">降低门槛，培养编程思维</td>
            </tr>
            <tr>
              <td className="py-4 font-bold text-indigo-600">设计规则</td>
              <td className="py-4">交通指挥官的“死规定”</td>
              <td className="py-4 text-gray-600">让 AI 按固定指令执行任务</td>
            </tr>
            <tr>
              <td className="py-4 font-bold text-indigo-600">训练模型</td>
              <td className="py-4">超级教练</td>
              <td className="py-4 text-gray-600">让 AI 从数据中自己总结规律</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 rounded-3xl w-full shadow-2xl">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <i className="fa-solid fa-book-open mr-3"></i>
          今天的课后挑战 (Homework)
        </h3>
        <ul className="space-y-4 list-disc list-inside text-indigo-50">
          <li>写一段 50-100 字的短文，说说编程是如何帮助 AI 实现功能的。</li>
          <li>举一个你想用 AI 解决的生活难题。</li>
          <li>思考并说明：编程在你的这个 AI 创意中扮演了什么角色？是提供规则，还是提供学习模型？</li>
        </ul>
        <div className="mt-8 flex justify-between items-center bg-white/10 p-4 rounded-2xl border border-white/20">
          <div className="text-sm italic opacity-80">
            “未来，人人都能参与 AI 创造。你就是未来的 AI 魔法师！”
          </div>
          <i className="fa-solid fa-graduation-cap text-4xl opacity-50"></i>
        </div>
      </div>
    </div>
  );
};

export default LessonSummary;
