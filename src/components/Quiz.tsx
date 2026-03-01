import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    text: "在理想气体定律 PV = nRT 中，如果保持温度(T)和物质的量(n)不变，将气体的体积(V)减小一半，压力(P)会发生什么变化？",
    options: [
      "压力减小一半",
      "压力保持不变",
      "压力增加到原来的两倍",
      "压力增加到原来的四倍"
    ],
    correctAnswer: 2,
    explanation: "根据波义耳定律（Boyle's Law），在恒温恒量下，气体的压力和体积成反比（P ∝ 1/V）。因此体积减半，压力翻倍。"
  },
  {
    id: 2,
    text: "如果一个密闭刚性容器（体积V不变）内的理想气体被加热，使其绝对温度(T)升高，以下哪项描述是正确的？",
    options: [
      "气体分子的运动速度减慢",
      "气体的压力(P)会升高",
      "气体的物质的量(n)会增加",
      "气体的压力(P)会降低"
    ],
    correctAnswer: 1,
    explanation: "根据查理定律（Charles's Law）的推论（盖-吕萨克定律），在体积和物质的量不变的情况下，压力与绝对温度成正比（P ∝ T）。温度升高，分子运动加剧，撞击容器壁的力增大，导致压力升高。"
  },
  {
    id: 3,
    text: "在标准状况（STP：0°C, 1 atm）下，1摩尔任何理想气体的体积大约是多少？",
    options: [
      "10.0 L",
      "22.4 L",
      "24.5 L",
      "100.0 L"
    ],
    correctAnswer: 1,
    explanation: "这是一个常识性考点。将 P=1 atm, n=1 mol, R=0.08206 L·atm/(mol·K), T=273.15 K 代入 V = nRT/P，计算得出 V ≈ 22.4 L。"
  },
  {
    id: 4,
    text: "观察 P-V 关系曲线（等温线），它是一条什么形状的曲线？",
    options: [
      "一条通过原点的直线",
      "一条平行于X轴的水平线",
      "一条抛物线",
      "一条双曲线（反比例函数曲线）"
    ],
    correctAnswer: 3,
    explanation: "在等温（T不变）和等量（n不变）条件下，PV = 常数。这在数学上对应于反比例函数 y = k/x，其图像是双曲线的一支。"
  },
  {
    id: 5,
    text: "如果向一个体积可变的气球中充入更多的氦气（增加物质的量n），同时保持外部压力(P)和温度(T)不变，气球的体积(V)会怎样变化？",
    options: [
      "体积减小",
      "体积不变",
      "体积增大",
      "无法确定"
    ],
    correctAnswer: 2,
    explanation: "根据阿伏伽德罗定律（Avogadro's Law），在恒温恒压下，气体的体积与其物质的量成正比（V ∝ n）。充入更多气体，n增加，因此体积V也会增大。"
  }
];

export const Quiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length < questions.length) {
      alert("请回答所有问题后再提交！");
      return;
    }
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 mt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
        课后测验：检验你的掌握程度
      </h2>
      
      <div className="space-y-8">
        {questions.map((q, index) => (
          <div key={q.id} className="space-y-4">
            <h3 className="text-lg font-medium text-slate-800">
              {index + 1}. {q.text}
            </h3>
            <div className="space-y-2">
              {q.options.map((option, optIndex) => {
                const isSelected = selectedAnswers[q.id] === optIndex;
                const isCorrect = q.correctAnswer === optIndex;
                const showCorrect = showResults && isCorrect;
                const showIncorrect = showResults && isSelected && !isCorrect;

                let buttonClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 ";
                
                if (showResults) {
                  if (showCorrect) {
                    buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-900";
                  } else if (showIncorrect) {
                    buttonClass += "bg-red-50 border-red-500 text-red-900";
                  } else {
                    buttonClass += "bg-slate-50 border-slate-200 text-slate-500 opacity-50";
                  }
                } else {
                  if (isSelected) {
                    buttonClass += "bg-blue-50 border-blue-500 text-blue-900 shadow-sm";
                  } else {
                    buttonClass += "bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-slate-50";
                  }
                }

                return (
                  <button
                    key={optIndex}
                    onClick={() => handleSelect(q.id, optIndex)}
                    disabled={showResults}
                    className={buttonClass}
                  >
                    <div className="flex items-center justify-between">
                      <span>{String.fromCharCode(65 + optIndex)}. {option}</span>
                      {showCorrect && <CheckCircle2 className="text-emerald-500" size={20} />}
                      {showIncorrect && <XCircle className="text-red-500" size={20} />}
                    </div>
                  </button>
                );
              })}
            </div>
            
            {showResults && (
              <div className={`p-4 rounded-xl text-sm ${selectedAnswers[q.id] === q.correctAnswer ? 'bg-emerald-50 text-emerald-800' : 'bg-orange-50 text-orange-800'}`}>
                <span className="font-bold">解析：</span>{q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        {showResults ? (
          <>
            <div className="text-lg font-medium text-slate-800">
              你的得分：<span className="text-2xl font-bold text-blue-600">{calculateScore()}</span> / {questions.length}
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors w-full sm:w-auto"
            >
              重新测试
            </button>
          </>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-sm transition-colors w-full sm:w-auto ml-auto"
          >
            提交答案
          </button>
        )}
      </div>
    </div>
  );
};
