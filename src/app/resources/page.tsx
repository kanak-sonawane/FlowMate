// src/app/resources/page.tsx
"use client";
import ResourcesHub from "@/components/ResourcesHub";
import { useTheme } from "@/utils/ThemeContext";

export default function ResourcesPage() {
  const { theme } = useTheme();

  const themeGradient = {
    pink: "from-pink-50 to-pink-200",
    lavender: "from-purple-50 to-purple-200", 
    red: "from-red-50 to-red-200",
  };

  return (
    <main className={`min-h-screen p-6 flex flex-col items-center bg-gradient-to-b ${themeGradient[theme]}`}>
      <ResourcesHub />
    </main>
  );
}