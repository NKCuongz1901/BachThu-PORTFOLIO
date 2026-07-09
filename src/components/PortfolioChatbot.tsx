import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, RefreshCw, Compass } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

export const PortfolioChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I am Thư's Strategic Twin. I turn complex consumer behaviour into business growth. Ask me anything about my rebranding work, campaign planning scopes, side projects, or my planning philosophy.",
    },
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    setError(null);

    const userMessage: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "The server-side assistant encountered a problem.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Could not connect to the strategic twin server.");
      setMessages((prev) => [
        ...prev,
        { role: "model", content: "I apologize, but I am currently offline. Please configure your GEMINI_API_KEY inside the Secrets panel to fully enable my server-side cognitive twin, or email Thư directly at bachthu.workspace@gmail.com!" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const suggestions = [
    "Tell me about the Việt Thương Music rebranding results.",
    "What is your planning philosophy?",
    "Explain your strategic process (Discover to Optimize).",
    "What side projects have you launched?",
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-all duration-300 shadow-2xl hover:scale-105 group border border-neutral-800"
        >
          <Sparkles className="w-4 h-4 text-neutral-800 group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-mono uppercase tracking-widest">Ask Thư's AI Twin</span>
          <MessageSquare className="w-4 h-4" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[420px] bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[520px] max-h-[80vh] smooth-transition">
          {/* Header */}
          <div className="bg-neutral-900 px-4 py-3.5 border-b border-neutral-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                  <Compass className="w-4.5 h-4.5 text-white animate-spin-slow" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-neutral-900" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-wider uppercase">Strategic Twin</h4>
                <p className="text-[9px] font-mono text-emerald-400">GEMINI-3.5-FLASH COGNITION</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-white text-black font-semibold rounded-tr-none"
                      : "bg-neutral-900/90 border border-neutral-800 text-neutral-200 rounded-tl-none font-sans"
                  }`}
                >
                  {/* Preserve whitespace/newlines */}
                  <span className="whitespace-pre-line">{msg.content}</span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-900/90 border border-neutral-800 text-neutral-400 rounded-xl rounded-tl-none px-3.5 py-2.5 text-xs flex items-center gap-2 font-mono">
                  <RefreshCw className="w-3 h-3 animate-spin text-white" />
                  Twin is thinking...
                </div>
              </div>
            )}

            {error && (
              <p className="text-[10px] font-mono text-red-400 text-center bg-red-950/20 border border-red-900/50 rounded py-1.5 px-2">
                {error}
              </p>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions Drawer */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 pt-1 border-t border-neutral-900 bg-neutral-950/40">
              <p className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5">Suggest inquiries:</p>
              <div className="flex flex-col gap-1">
                {suggestions.map((sug, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(sug)}
                    className="text-left text-[10px] font-sans text-neutral-400 hover:text-white bg-neutral-900/40 hover:bg-neutral-900 border border-neutral-900/85 hover:border-neutral-800 px-2.5 py-1.5 rounded transition-all"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Footer */}
          <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
              placeholder="Ask about rebranding, insights, strategy..."
              className="flex-1 bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              className="p-2 bg-white text-black hover:bg-neutral-200 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
              disabled={isLoading}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
