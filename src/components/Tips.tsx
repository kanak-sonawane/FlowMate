// components/Tips.tsx
"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/utils/ThemeContext";
import {
  Sparkles, Droplet, Moon, Apple, Dumbbell,
  Brain, Shield, Search, Bookmark, Share2, Star, X
} from "lucide-react";

const tipsData: Record<string, { title: string; content: string; likes?: number }[]> = {
  Nutrition: [
    { title: "Iron-Rich Foods", content: "Eat iron-rich foods like spinach, lentils, and red meat during your period to replenish lost iron.", likes: 234 },
    { title: "Stay Hydrated", content: "Drink 8-10 glasses of water daily to reduce bloating and improve overall wellness.", likes: 189 },
    { title: "Vitamin B6 Boost", content: "Add vitamin B6 rich foods (bananas, chickpeas, avocados) for better mood regulation.", likes: 312 },
    { title: "Magnesium Magic", content: "Dark chocolate, nuts, and leafy greens contain magnesium that can ease cramps naturally.", likes: 421 },
  ],
  Exercise: [
    { title: "Gentle Yoga", content: "Light yoga poses like child's pose and cat-cow can help reduce menstrual cramps.", likes: 276 },
    { title: "Daily Walking", content: "A 20-30 minute walk daily improves circulation and reduces period pain.", likes: 198 },
    { title: "Stretching Routine", content: "Regular stretching reduces stress, improves flexibility, and eases PMS symptoms.", likes: 245 },
    { title: "Low-Impact Cardio", content: "Swimming or cycling during your period can boost endorphins and reduce fatigue.", likes: 167 },
  ],
  "Mental Health": [
    { title: "Meditation Practice", content: "Just 5-10 minutes of daily meditation can significantly reduce stress and anxiety.", likes: 389 },
    { title: "Mood Journaling", content: "Track your emotions throughout your cycle to identify patterns and triggers.", likes: 292 },
    { title: "Social Connection", content: "Talking to friends or support groups during PMS can provide emotional relief.", likes: 156 },
    { title: "Deep Breathing", content: "Practice 4-7-8 breathing: inhale for 4, hold for 7, exhale for 8 seconds.", likes: 201 },
  ],
  Hygiene: [
    { title: "Regular Changes", content: "Change pads/tampons every 4-6 hours to prevent infections and maintain freshness.", likes: 445 },
    { title: "Cotton Underwear", content: "Use breathable cotton underwear to reduce moisture and prevent bacterial growth.", likes: 334 },
    { title: "Hand Hygiene", content: "Always wash hands thoroughly before and after changing menstrual products.", likes: 278 },
    { title: "Product Selection", content: "Choose unscented, chemical-free products to avoid irritation and allergic reactions.", likes: 267 },
  ],
  Sleep: [
    { title: "Consistent Schedule", content: "Maintain regular sleep times to help regulate hormones and reduce PMS symptoms.", likes: 312 },
    { title: "Sleep Position", content: "Try sleeping in fetal position with a pillow between knees to ease cramps.", likes: 289 },
    { title: "Cool Environment", content: "Keep your bedroom cool (60-67°F) for better sleep quality during your cycle.", likes: 198 },
    { title: "Limit Screen Time", content: "Avoid screens 1 hour before bed to improve melatonin production and sleep quality.", likes: 234 },
  ],
  "Period Care": [
    { title: "Heat Therapy", content: "Apply a heating pad to your lower abdomen for natural pain relief from cramps.", likes: 456 },
    { title: "Track Your Cycle", content: "Use apps or journals to track symptoms and predict your next period accurately.", likes: 389 },
    { title: "Pain Management", content: "Over-the-counter NSAIDs like ibuprofen are most effective when taken early.", likes: 312 },
    { title: "Emergency Kit", content: "Keep a period kit with supplies, pain relievers, and snacks in your bag always.", likes: 267 },
  ],
};

const themeClasses: Record<string, any> = {
  pink: {
    bg: "from-pink-50 via-rose-50 to-pink-100",
    text: "text-pink-600",
    accent: "bg-pink-500",
    card: "bg-white/70 hover:bg-white/90 border-pink-200",
    badge: "bg-pink-100 text-pink-700",
    button: "bg-pink-500 hover:bg-pink-600",
  },
  lavender: {
    bg: "from-purple-50 via-lavender-50 to-purple-100",
    text: "text-purple-600",
    accent: "bg-purple-500",
    card: "bg-white/70 hover:bg-white/90 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    button: "bg-purple-500 hover:bg-purple-600",
  },
  red: {
    bg: "from-red-50 via-pink-50 to-red-100",
    text: "text-red-600",
    accent: "bg-red-500",
    card: "bg-white/70 hover:bg-white/90 border-red-200",
    badge: "bg-red-100 text-red-700",
    button: "bg-red-500 hover:bg-red-600",
  },
};

const categoryIcons: Record<string, any> = {
  Nutrition: Apple,
  Exercise: Dumbbell,
  "Mental Health": Brain,
  Hygiene: Shield,
  Sleep: Moon,
  "Period Care": Droplet,
};

export default function Tips() {
  const { theme } = useTheme();
  const { bg, text, accent, card, badge, button } = themeClasses[theme];

  const categories = Object.keys(tipsData);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [tipOfDay, setTipOfDay] = useState<{ title: string; content: string; category: string } | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [shareNotification, setShareNotification] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("herflow_favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Set random tip of the day
  useEffect(() => {
    const allTips: any[] = [];
    Object.entries(tipsData).forEach(([category, tips]) => {
      tips.forEach(tip => allTips.push({ ...tip, category }));
    });
    const randomTip = allTips[Math.floor(Math.random() * allTips.length)];
    setTipOfDay(randomTip);
  }, []);

  const toggleFavorite = (tipTitle: string) => {
    let updatedFavorites: string[];
    if (favorites.includes(tipTitle)) {
      updatedFavorites = favorites.filter((f) => f !== tipTitle);
    } else {
      updatedFavorites = [...favorites, tipTitle];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("herflow_favorites", JSON.stringify(updatedFavorites));
  };

  const shareTip = async (tip: any) => {
    const shareText = `${tip.title}\n\n${tip.content}\n\n- Shared from HerFlow 🌸`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: tip.title,
          text: shareText,
        });
      } catch (err) {
        // If user cancels or an error occurs, fallback to clipboard
        if (!(err instanceof Error && err.name === 'AbortError')) {
          copyToClipboard(shareText);
        } else {
          // silent when user cancels
        }
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setShareNotification(true);
      setTimeout(() => setShareNotification(false), 2000);
    });
  };

  // Get all tips or filtered by category
  const getAllTips = () => {
    const allTips: any[] = [];
    Object.entries(tipsData).forEach(([category, tips]) => {
      tips.forEach(tip => {
        allTips.push({ ...tip, category });
      });
    });
    return allTips;
  };

  const getFilteredTips = () => {
    let tips = selectedCategory === "All" ? getAllTips() :
      tipsData[selectedCategory].map(tip => ({ ...tip, category: selectedCategory }));

    if (searchQuery) {
      tips = tips.filter(tip =>
        tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (showFavorites) {
      tips = tips.filter(tip => favorites.includes(tip.title));
    }

    return tips;
  };

  const filteredTips = getFilteredTips();

  return (
    <div className="space-y-6">
      {/* Share Notification */}
      {shareNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          ✓ Copied to clipboard!
        </div>
      )}

      {/* Tip of the Day - Featured */}
      {tipOfDay && (
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${accent} p-8 shadow-xl`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

          <div className="relative z-10 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <span className="text-sm font-semibold uppercase tracking-wide">Tip of the Day</span>
            </div>
            <h2 className="text-3xl font-bold mb-3">{tipOfDay.title}</h2>
            <p className="text-lg text-white/90 leading-relaxed mb-1">{tipOfDay.content}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm">
              {tipOfDay.category}
            </span>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search tips..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-gray-200 focus:border-pink-300 focus:outline-none shadow-sm transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all shadow-sm ${
              selectedCategory === "All"
                ? `${accent} text-white scale-105`
                : `bg-white/70 hover:bg-white ${text}`
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">All Tips</span>
          </button>
          {categories.map((cat) => {
            const Icon = categoryIcons[cat];
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all shadow-sm ${
                  selectedCategory === cat
                    ? `${accent} text-white scale-105`
                    : `bg-white/70 hover:bg-white ${text}`
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Favorites Toggle */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              showFavorites ? `${button} text-white` : `bg-white/70 hover:bg-white ${text}`
            }`}
          >
            <Star className={`w-4 h-4 ${showFavorites ? 'fill-current' : ''}`} />
            <span className="font-medium">
              Favorites {favorites.length > 0 && `(${favorites.length})`}
            </span>
          </button>
          <span className="text-sm text-gray-600">
            {filteredTips.length} {filteredTips.length === 1 ? 'tip' : 'tips'}
          </span>
        </div>
      </div>

      {/* Tips Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredTips.map((tip, index) => (
          <div
            key={`${tip.category}-${index}`}
            className={`${card} backdrop-blur-sm border-2 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02]`}
          >
            <div className="flex items-start justify-between mb-3">
              <span className={`${badge} px-3 py-1 rounded-full text-xs font-semibold`}>
                {tip.category}
              </span>
              <button
                onClick={() => toggleFavorite(tip.title)}
                className="transition-transform hover:scale-110"
                title={favorites.includes(tip.title) ? "Remove favorite" : "Add to favorites"}
              >
                <Star
                  className={`w-5 h-5 ${
                    favorites.includes(tip.title)
                      ? `fill-current text-yellow-500`
                      : "text-gray-400"
                  }`}
                />
              </button>
            </div>

            <h3 className={`text-lg font-bold mb-2 ${text}`}>{tip.title}</h3>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">{tip.content}</p>

            <div className="flex items-center justify-end pt-3 border-t border-gray-200">
              <button
                onClick={() => shareTip(tip)}
                className="text-gray-600 hover:text-pink-500 transition-all hover:scale-110 flex items-center gap-2"
                title="Share this tip"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTips.length === 0 && (
        <div className="text-center py-16">
          <Sparkles className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">
            {showFavorites
              ? "No favorites yet. Star some tips to save them!"
              : "No tips found. Try a different search or category."}
          </p>
        </div>
      )}
    </div>
  );
}
