"use client";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "@/utils/ThemeContext";

export default function ChatPage() {
  const { theme } = useTheme();

  const themeClasses: Record<string, any> = {
    pink: {
      bgGradient: "from-pink-100 to-pink-200",
      bubbleUser: "bg-pink-500/80 text-white",
      bubbleAI: "bg-pink-100/80 text-gray-800",
      text: "text-pink-600",
      buttonFrom: "from-pink-500",
      buttonTo: "to-pink-600",
    },
    lavender: {
      bgGradient: "from-purple-100 to-purple-200",
      bubbleUser: "bg-purple-500/80 text-white",
      bubbleAI: "bg-purple-100/80 text-gray-800",
      text: "text-purple-600",
      buttonFrom: "from-purple-500",
      buttonTo: "to-purple-600",
    },
    red: {
      bgGradient: "from-red-100 to-red-200",
      bubbleUser: "bg-red-500/80 text-white",
      bubbleAI: "bg-red-100/80 text-gray-800",
      text: "text-red-600",
      buttonFrom: "from-red-500",
      buttonTo: "to-red-600",
    },
  };

  const { bgGradient, bubbleUser, bubbleAI, text: textColor, buttonFrom, buttonTo } =
    themeClasses[theme];

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ type: "user" | "ai"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function formatAIResponse(text: string) {
    const cleanedText = text.replace(/[\u{1F300}-\u{1FAFF}]/gu, "");
    const paragraphs = cleanedText.split(/\n{2,}/);
    return paragraphs.map((p, i) => <p key={i} className="mb-2">{p}</p>);
  }

  const handleAsk = async () => {
    if (!question.trim()) return;

    setMessages((prev) => [...prev, { type: "user", text: question }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: messages }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { type: "ai", text: data.answer || data.error }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { type: "ai", text: "Error fetching response" }]);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <div className={`relative flex flex-col items-center min-h-screen p-4 overflow-hidden bg-gradient-to-b ${bgGradient}`}>
      <div className="absolute top-10 left-5 text-4xl animate-bounce-slow">🌸</div>
      <div className="absolute top-20 right-10 text-3xl animate-spin-slow">✨</div>

      <h1 className={`text-4xl font-extrabold mb-6 z-10 text-center ${textColor}`}>
        💬 FlowMate
      </h1>

      {/* Chat Box */}
      <div className="flex flex-col w-full sm:w-[95%] md:w-[1200px] rounded-3xl p-4 space-y-3 overflow-y-auto h-[70vh] z-10 bg-white/70 backdrop-blur-md shadow-2xl">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`inline-block p-3 rounded-2xl break-words ${
              msg.type === "user" ? `self-end ${bubbleUser}` : `self-start ${bubbleAI}`
            } max-w-[60%]`}
          >
            {msg.type === "ai" ? formatAIResponse(msg.text) : msg.text}
          </div>
        ))}
        {loading && <p className="self-start text-gray-500 italic">Typing...</p>}
        <div ref={messagesEndRef}></div>
      </div>

      {/* Input Box */}
      <div className="flex w-full sm:w-[95%] md:w-[800px] mt-4 gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 border border-gray-300 rounded-3xl p-4 focus:outline-none focus:ring-2 focus:ring-opacity-50 backdrop-blur-sm bg-white/60"
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <button
          onClick={handleAsk}
          className={`bg-gradient-to-r ${buttonFrom} ${buttonTo} hover:scale-105 text-white px-6 py-3 rounded-3xl shadow-lg font-bold transition`}
        >
          Send
        </button>
      </div>
    </div>
  );
}
