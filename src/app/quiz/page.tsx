//src\app\quiz\page.tsx
"use client";
import { useState } from "react";
import MythFactQuiz from "@/components/MythFactQuiz";
import { useTheme } from "@/utils/ThemeContext";

// Pastel gradients for levels per theme
const levelBackgrounds: Record<string, Record<string, string>> = {
  pink: {
    Easy: "from-pink-50 to-pink-100",
    Medium: "from-pink-100 to-pink-200",
    Hard: "from-pink-200 to-pink-300",
    default: "from-pink-50 to-pink-100",
  },
  lavender: {
    Easy: "from-purple-50 to-purple-100",
    Medium: "from-purple-100 to-purple-200",
    Hard: "from-purple-200 to-purple-300",
    default: "from-purple-50 to-purple-100",
  },
  red: {
    Easy: "from-red-50 to-red-100",
    Medium: "from-red-100 to-red-200",
    Hard: "from-red-200 to-red-300",
    default: "from-red-50 to-red-100",
  },
};

export default function QuizPage() {
  const [currentLevel, setCurrentLevel] = useState<string>("Easy");
  const { theme } = useTheme(); // global theme: pink, lavender, red

  const handleLevelChange = (level: string | null) => {
    setCurrentLevel(level ?? "Easy");
  };

  const backgroundClass = levelBackgrounds[theme][currentLevel as keyof typeof levelBackgrounds["pink"]] 
    || levelBackgrounds[theme].default;

  return (
    <main
      className={`relative min-h-screen bg-gradient-to-b ${backgroundClass} p-6 flex flex-col items-center transition-colors duration-700`}
    >
      {/* Decorative pastel blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-20 w-56 h-56 rounded-full opacity-20 blur-3xl bg-${theme}-200`} />
        <div className={`absolute bottom-20 right-20 w-72 h-72 rounded-full opacity-20 blur-3xl bg-${theme}-300`} />
      </div>

      <h1 className={`relative text-4xl font-bold text-${theme}-600 mb-8 z-10`}>🧠 Quiz</h1>

      <div className="relative w-full max-w-3xl z-10">
        {/* Pass the theme to MythFactQuiz */}
        <MythFactQuiz onLevelChange={handleLevelChange} theme={theme} />
      </div>
    </main>
  );
}
