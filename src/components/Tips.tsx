"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/utils/ThemeContext";

const tipsData: Record<string, string[]> = {
  Nutrition: [
    "Eat iron-rich foods like spinach and lentils during your period.",
    "Stay hydrated to reduce bloating.",
    "Add vitamin B6 (bananas, chickpeas) for mood regulation."
  ],
  Exercise: [
    "Light yoga can help reduce cramps.",
    "Walking 20 minutes a day can improve cycle health.",
    "Stretching reduces stress and eases PMS symptoms."
  ],
  "Mental Health": [
    "Practice 5 minutes of meditation daily.",
    "Journaling can help track mood swings.",
    "Talking to a friend reduces stress during PMS."
  ],
  Hygiene: [
    "Change pads/tampons every 4–6 hours.",
    "Use cotton underwear to reduce infections.",
    "Always wash hands before and after changing."
  ]
};

const themeClasses: Record<string, any> = {
  pink: {
    bg: "bg-pink-50",
    text: "text-pink-600",
    tabActive: "bg-pink-500 text-white",
    tabInactive: "bg-gray-100 text-gray-700 hover:bg-gray-200"
  },
  lavender: {
    bg: "bg-purple-50",
    text: "text-purple-600",
    tabActive: "bg-purple-500 text-white",
    tabInactive: "bg-gray-100 text-gray-700 hover:bg-gray-200"
  },
  red: {
    bg: "bg-red-50",
    text: "text-red-600",
    tabActive: "bg-red-500 text-white",
    tabInactive: "bg-gray-100 text-gray-700 hover:bg-gray-200"
  }
};

export default function Tips() {
  const { theme } = useTheme();
  const { bg, text, tabActive, tabInactive } = themeClasses[theme];

  const categories = Object.keys(tipsData);
  const [selectedCategory, setSelectedCategory] = useState("Nutrition");
  const [tipOfDay, setTipOfDay] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(saved);
  }, []);

  useEffect(() => {
    const allTips = Object.values(tipsData).flat();
    const randomTip = allTips[Math.floor(Math.random() * allTips.length)];
    setTipOfDay(randomTip);
  }, []);

  const toggleFavorite = (tip: string) => {
    let updatedFavorites;
    if (favorites.includes(tip)) {
      updatedFavorites = favorites.filter((f) => f !== tip);
    } else {
      updatedFavorites = [...favorites, tip];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className={`p-6 rounded-2xl shadow-md mt-8 ${bg}`}>
      <h2 className={`text-2xl font-bold mb-4 ${text}`}>🌸 Tips</h2>

      {/* Tip of the Day */}
      <div className={`mb-6 p-4 rounded-lg shadow ${bg}`}>
        <h3 className={`font-semibold mb-2 ${text}`}>✨ Tip of the Day</h3>
        <p className="text-gray-700">{tipOfDay}</p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              selectedCategory === cat ? tabActive : tabInactive
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tips List */}
      <ul className="space-y-3">
        {tipsData[selectedCategory].map((tip, index) => (
          <li
            key={index}
            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
          >
            <span>{tip}</span>
            <button
              onClick={() => toggleFavorite(tip)}
              className={`ml-3 text-xl ${
                favorites.includes(tip) ? "text-yellow-500" : "text-gray-400"
              }`}
            >
              ⭐
            </button>
          </li>
        ))}
      </ul>

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="mt-6">
          <h3 className={`font-semibold mb-2 ${text}`}>⭐ Your Favorites</h3>
          <ul className="space-y-2">
            {favorites.map((fav, idx) => (
              <li
                key={idx}
                className="p-2 bg-yellow-50 rounded-lg text-gray-800"
              >
                {fav}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
