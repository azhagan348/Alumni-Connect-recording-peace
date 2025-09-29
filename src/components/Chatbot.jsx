// components/Chatbot.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageSquare } from "lucide-react";
import LiquidChrome from "../pages/LiquidChrome";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setChatHistory((prev) => [...prev, { role: "user", content: message }]);
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (response.ok) {
        setChatHistory((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        setError(data.error || "Failed to get response from chatbot");
      }
    } catch (err) {
      console.error("Chatbot request error:", err);
      setError("Failed to connect to the chatbot. Please try again.");
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen relative bg-transparent">
      {/* LiquidChrome Background */}
      <div className="fixed inset-0 z-0">
        <LiquidChrome
          baseColor={[0.05, 0.05, 0.1]}
          speed={0.3}
          amplitude={0.5}
          frequencyX={2.5}
          frequencyY={2.5}
          interactive={true}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 min-h-screen bg-transparent">
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold mb-4 drop-shadow-2xl">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                Alumni Chatbot
              </span>
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto backdrop-blur-sm bg-black/10 rounded-xl p-4">
              Ask about events, fundraising campaigns, internships, or anything related to our alumni platform.
            </p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-100/20 backdrop-blur-md border border-red-400/50 text-red-200 px-4 py-3 rounded-lg mb-6"
            >
              <strong>Error: </strong>{error}
              <button
                onClick={() => setError("")}
                className="ml-4 bg-red-600/80 text-white px-3 py-1 rounded text-sm hover:bg-red-700/80 transition-colors"
              >
                Clear
              </button>
            </motion.div>
          )}

          {/* Chat Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-black/20"
          >
            {/* Chat History */}
            <div className="max-h-[60vh] overflow-y-auto mb-4 pr-2">
              <AnimatePresence>
                {chatHistory.map((chat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`mb-4 ${
                      chat.role === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    <div
                      className={`inline-block p-4 rounded-lg ${
                        chat.role === "user"
                          ? "bg-blue-600/80 text-white"
                          : "bg-black/20 text-gray-200"
                      } backdrop-blur-sm max-w-[80%]`}
                    >
                      {chat.role === "assistant" ? (
                        <div dangerouslySetInnerHTML={{ __html: chat.content }} />
                      ) : (
                        <p className="text-sm">{chat.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-left mb-4"
                  >
                    <div className="inline-block p-4 rounded-lg bg-black/20 text-gray-200 backdrop-blur-sm">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about events, fundraising, internships..."
                className="flex-1 p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                disabled={loading}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={loading || !message.trim()}
                className="p-3 bg-blue-600/80 text-white rounded-lg hover:bg-blue-700/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}