//src\components\MythFactQuiz.tsx
"use client";

import { useState } from "react";

interface MythFactQuizProps {
  onLevelChange?: (level: string | null) => void;
  theme?: "pink" | "lavender" | "red";
}

const quizData = [
  { question: "Periods are dirty blood being removed from the body.", options: ["Myth", "Fact"], answer: "Myth", level: "Easy" },
  { question: "You can still get pregnant during your period.", options: ["Myth", "Fact"], answer: "Fact", level: "Easy" },
  { question: "Eating chocolate can sometimes improve your mood during periods.", options: ["Myth", "Fact"], answer: "Fact", level: "Easy" },
  { question: "Skipping periods occasionally is always dangerous.", options: ["Myth", "Fact"], answer: "Myth", level: "Medium" },
  { question: "Exercise can help reduce period cramps.", options: ["Myth", "Fact"], answer: "Fact", level: "Medium" },
  { question: "Stress can sometimes affect your menstrual cycle.", options: ["Myth", "Fact"], answer: "Fact", level: "Medium" },
  { question: "Menstrual blood is toxic and should never be exposed.", options: ["Myth", "Fact"], answer: "Myth", level: "Hard" },
  { question: "Periods are exactly the same for everyone.", options: ["Myth", "Fact"], answer: "Myth", level: "Hard" },
  { question: "Using tampons or pads for longer than recommended is safe.", options: ["Myth", "Fact"], answer: "Myth", level: "Hard" },
  { question: "Hormonal changes can cause mood swings during periods.", options: ["Myth", "Fact"], answer: "Fact", level: "Medium" },
  { question: "You should avoid bathing during your period.", options: ["Myth", "Fact"], answer: "Myth", level: "Easy" },
  { question: "Periods can start as early as 8 years old.", options: ["Myth", "Fact"], answer: "Fact", level: "Easy" },
];

const levelsOrder = ["Easy", "Medium", "Hard"];

// Pastel theme colors
const themeColors = {
  pink: {
    gradient: "from-pink-300 to-rose-300",
    light: "from-pink-50 to-rose-50",
    border: "border-pink-200",
    text: "text-pink-600",
    hoverFrom: "from-pink-400",
    hoverTo: "to-rose-400",
    optionText: "text-pink-700",
  },
  lavender: {
    gradient: "from-purple-300 to-purple-400",
    light: "from-purple-50 to-purple-100",
    border: "border-purple-200",
    text: "text-purple-600",
    hoverFrom: "from-purple-400",
    hoverTo: "to-purple-500",
    optionText: "text-purple-700",
  },
  red: {
    gradient: "from-red-300 to-red-400",
    light: "from-red-50 to-red-100",
    border: "border-red-200",
    text: "text-red-600",
    hoverFrom: "from-red-400",
    hoverTo: "to-red-500",
    optionText: "text-red-700",
  },
};

export default function MythFactQuiz({ onLevelChange, theme = "pink" }: MythFactQuizProps) {
  const [quizStarted, setQuizStarted] = useState(false);
  const [chosenLevel, setChosenLevel] = useState<string | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const startQuiz = (level: string) => {
    setChosenLevel(level);
    setQuizStarted(true);
    setCurrentQ(0);
    setScore(0);
    setCompleted(false);
    onLevelChange?.(level);
  };

  const filteredQuestions = chosenLevel
    ? quizData.filter((q) => q.level === chosenLevel)
    : [];

  const handleAnswer = (option: string) => {
    setSelected(option);
    if (option === filteredQuestions[currentQ].answer) {
      setFeedback("✅ Correct!");
      setScore((prev) => prev + 1);
    } else {
      setFeedback("❌ Oops! That's wrong.");
    }

    setTimeout(() => {
      setSelected(null);
      setFeedback(null);
      if (currentQ < filteredQuestions.length - 1) {
        setCurrentQ((prev) => prev + 1);
      } else {
        setCompleted(true);
      }
    }, 1200);
  };

  const goToNextLevel = () => {
    const nextIndex = levelsOrder.indexOf(chosenLevel!) + 1;
    if (nextIndex < levelsOrder.length) {
      startQuiz(levelsOrder[nextIndex]);
    } else {
      setQuizStarted(false);
      setChosenLevel(null);
      onLevelChange?.(null);
    }
  };

  const colors = themeColors[theme];

  return (
    <div className="flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className={`bg-white rounded-3xl shadow-2xl p-8 min-h-[500px] flex flex-col`}>
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${colors.gradient} rounded-full mb-4`}>
              <span className="text-2xl">🧠</span>
            </div>
            <h2 className={`text-4xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent mb-2`}>
              Myth or Fact?
            </h2>
            <p className={`${colors.text}/70 font-medium`}>Test your menstrual health knowledge</p>
          </div>

          {/* Level selection */}
          {!quizStarted ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Choose Your Level</h3>
                <p className="text-gray-600">Start with any difficulty level</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-md">
                {levelsOrder.map((level) => (
                  <button
                    key={level}
                    onClick={() => startQuiz(level)}
                    className={`group relative overflow-hidden bg-gradient-to-r ${colors.gradient} text-white rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-lg`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                    <div className="relative text-lg font-bold">{level}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : completed ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
              <div className={`w-20 h-20 bg-gradient-to-r ${colors.gradient} rounded-full flex items-center justify-center text-3xl mb-4`}>
                🎉
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Level Completed!</h3>
                <p className="text-gray-600 mb-4">Great job on your knowledge</p>
              </div>

              <div className={`bg-gradient-to-r ${colors.light} rounded-2xl p-6 border-2 ${colors.border}`}>
                <div className={`text-4xl font-bold ${colors.text} mb-1`}>{score}</div>
                <div className="text-gray-700">out of {filteredQuestions.length} correct</div>
                <div className="text-sm mt-2">
                  {score === filteredQuestions.length ? "Perfect score! 🌟" : score >= Math.ceil(filteredQuestions.length * 0.7) ? "Well done! 👏" : "Keep learning! 💪"}
                </div>
              </div>

              <div className="flex gap-4">
                {levelsOrder.indexOf(chosenLevel!) < levelsOrder.length - 1 ? (
                  <button
                    onClick={goToNextLevel}
                    className={`bg-gradient-to-r ${colors.gradient} text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg`}
                  >
                    ➡️ Next Level
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setQuizStarted(false);
                      setChosenLevel(null);
                      onLevelChange?.(null);
                    }}
                    className={`bg-gradient-to-r ${colors.gradient} text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg`}
                  >
                    🔄 Restart Quiz
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz in progress */
            <div className="flex-1 flex flex-col">
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-gray-600">Progress</span>
                  <span className={`text-sm font-medium ${colors.text}`}>
                    {currentQ + 1} of {filteredQuestions.length}
                  </span>
                </div>
                <div className="w-full bg-pink-50 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-3 rounded-full transition-all duration-700 ease-out bg-gradient-to-r ${colors.gradient}`}
                    style={{ width: `${((currentQ + 1) / filteredQuestions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center">
                <div className={`bg-gradient-to-r ${colors.light} rounded-2xl p-6 border-l-4 ${colors.border} mb-8`}>
                  <h3 className="text-xl font-semibold text-gray-800 leading-relaxed">
                    {filteredQuestions[currentQ].question}
                  </h3>
                </div>

                <div className="flex justify-center gap-6 mb-6">
                  {filteredQuestions[currentQ].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(option)}
                      disabled={!!selected}
                      className={`relative px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 min-w-[120px] ${
                        selected === option
                          ? option === filteredQuestions[currentQ].answer
                            ? "bg-gradient-to-r from-green-200 to-green-300 text-green-700 shadow-lg scale-105"
                            : "bg-gradient-to-r from-red-200 to-red-300 text-red-700 shadow-lg scale-105"
                          : `bg-white hover:bg-gradient-to-r hover:from-${colors.hoverFrom} hover:to-${colors.hoverTo} hover:text-white ${colors.optionText} border-2 ${colors.border} hover:border-transparent shadow-md`
                      }`}
                    >
                      <span className="relative z-10">{option}</span>
                    </button>
                  ))}
                </div>

                {feedback && (
                  <div className="text-center">
                    <div className={`inline-block px-6 py-3 rounded-full font-semibold text-lg ${
                      feedback.includes("✅") 
                        ? "bg-green-100 text-green-700 border-2 border-green-200" 
                        : "bg-red-100 text-red-700 border-2 border-red-200"
                    }`}>
                      {feedback}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
