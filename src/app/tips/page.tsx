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
      className={`min-h-screen bg-gradient-to-b ${bg} p-6 flex flex-col items-center transition-colors duration-700`}
    >
      <h1 className={`text-4xl font-bold mb-8 ${text}`}>💡 Tips</h1>
      <div className="w-full max-w-3xl">
        <Tips />
      </div>
    </main>
  );
}
