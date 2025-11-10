//FILE 2: app/tips/page.tsx
// ============================================================

"use client";
import Tips from "@/components/Tips";
import { useTheme } from "@/utils/ThemeContext";

const themeClasses: Record<string, any> = {
  pink: { bg: "from-pink-50 to-pink-200", text: "text-pink-600" },
  lavender: { bg: "from-purple-50 to-purple-200", text: "text-purple-600" },
  red: { bg: "from-red-50 to-red-200", text: "text-red-600" },
};

export default function TipsPage() {
  const { theme } = useTheme();
  const { bg, text } = themeClasses[theme];

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${bg} transition-colors duration-700`}
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className={`text-5xl font-bold ${text} mb-2`}>💡 Tips & Insights</h1>
          <p className="text-gray-600 text-lg">
            Empowering knowledge for your wellness journey
          </p>
        </div>
        <Tips />
      </div>
    </main>
  );
}