"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "../utils/ThemeContext";

export default function HomePage() {
  const { theme, setTheme } = useTheme(); // global theme

  const tips = [
    "💡 Stay hydrated during your period!",
    "🌸 Track your cycle to understand your body better.",
    "💪 Exercise helps ease cramps!",
    "🍫 Dark chocolate can boost your mood.",
  ];

  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    { title: "🧠 Quiz", desc: "Test your knowledge & bust myths!", href: "/quiz" },
    { title: "💡 Tips", desc: "Daily tips for a healthy cycle.", href: "/tips" },
    { title: "📚 Resources", desc: "Learn about PCOS, PCOD & more.", href: "/resources" },
  ];

  const bgGradients: Record<string, string> = {
    pink: "from-pink-50 to-pink-200",
    lavender: "from-purple-50 to-purple-200",
    red: "from-red-50 to-red-200",
  };

  const headingColors: Record<string, string> = {
    pink: "text-pink-600",
    lavender: "text-purple-600",
    red: "text-red-600",
  };

  const buttonColors: Record<string, string> = {
    pink: "bg-pink-500 hover:bg-pink-600",
    lavender: "bg-purple-500 hover:bg-purple-600",
    red: "bg-red-500 hover:bg-red-600",
  };

  return (
    <div
      className={`relative min-h-screen overflow-hidden flex flex-col items-center p-6 bg-gradient-to-b ${bgGradients[theme]}`}
    >
      {/* Theme Picker */}
      <div className="flex gap-4 p-4 fixed top-4 right-4 z-50">
        {(["pink", "lavender", "red"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`px-4 py-2 rounded-xl text-white font-semibold ${
              t === "pink" ? "bg-pink-500" : t === "lavender" ? "bg-purple-500" : "bg-red-500"
            } ${t === theme ? "ring-4 ring-offset-2 ring-gray-300" : ""}`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-10 mb-16 relative">
        <h1 className={`text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg ${headingColors[theme]}`}>
          HerFlow 🌸
        </h1>
        <p className="text-lg md:text-xl max-w-lg text-gray-700 mb-8">
          Your friendly space for menstrual awareness. Learn, chat, and explore myths, facts, and tips in a fun way!
        </p>

        {/* Floating emojis */}
        <div className="absolute -top-10 -left-10 text-4xl animate-bounce">🌸</div>
        <div className="absolute -top-5 right-10 text-3xl animate-pulse">🩸</div>
        <div className="absolute top-40 -right-10 text-4xl animate-spin-slow">✨</div>

        <Link
          href="/chat"
          className={`${buttonColors[theme]} text-white px-8 py-4 rounded-3xl shadow-xl transform hover:scale-105 transition-all font-semibold text-lg`}
        >
          💬 Chat with AI
        </Link>
      </section>

      {/* Feature Cards */}
      <section className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-6 z-10 mb-12">
        {cards.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            className={`bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-2xl hover:shadow-4xl hover:-translate-y-3 transition transform text-center animate-fade-up`}
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <h2 className={`text-3xl font-bold mb-2 ${headingColors[theme]}`}>{card.title}</h2>
            <p className="text-gray-800">{card.desc}</p>
          </Link>
        ))}
      </section>

      {/* Footer Tip */}
      <footer className="fixed bottom-5 bg-white/80 backdrop-blur-md rounded-full px-8 py-3 shadow-lg text-gray-800 text-center z-10 animate-fade-in">
        {tips[tipIndex]}
      </footer>
    </div>
  );
}
