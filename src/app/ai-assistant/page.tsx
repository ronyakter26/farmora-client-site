
"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "How can I protect my crops from pests?",
  "Which fertilizer is best for mango trees?",
  "I need 10 kg of mango in Dhaka.",
  "How often should I water my vegetables?",
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! 👋 Welcome to Farmora AI Assistant. I'm here to help you with farming, crops, fertilizers, pest control, and crop-related questions. How can I help you today?",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const sendMessage = async (text: string) => {
    const trimmedQuestion = text.trim();

    if (!trimmedQuestion || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmedQuestion },
    ]);

    setQuestion("");
    setError("");
    setLoading(true);
    scrollToBottom();

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiUrl}/api/ai/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: trimmedQuestion,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to get an AI response."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            typeof result.data === "string"
              ? result.data
              : "Sorry, I could not generate an answer.",
        },
      ]);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong.";

      const friendlyMessage =
        errorMessage.toLowerCase().includes("quota") ||
        errorMessage.toLowerCase().includes("rate") ||
        errorMessage.includes("429")
          ? "The AI service is temporarily busy or its free usage limit has been reached. Please try again later."
          : "Sorry! I couldn't connect to Farmora AI. Please check your internet connection and try again.";

      setError(friendlyMessage);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(question);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(question);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f8f1] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1d6b3a] text-3xl shadow-lg">
            🤖
          </div>

          <h1 className="text-3xl font-bold text-[#174d2c] md:text-4xl">
            Farmora AI Assistant
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 md:text-base">
            Your smart agricultural companion. Ask questions about crops,
            farming, fertilizers, irrigation, and more.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-semibold text-green-800">
            <span className="h-2 w-2 rounded-full bg-green-600"></span>
            Powered by Google Gemini AI
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-xl">
          <div className="flex items-center gap-3 bg-[#1d6b3a] px-5 py-4 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl">
              🌱
            </div>

            <div>
              <h2 className="font-semibold">Farmora Assistant</h2>
              <p className="text-xs text-green-100">
                Here to help your farming journey
              </p>
            </div>

            <div className="ml-auto flex items-center gap-2 text-xs text-green-100">
              <span className="h-2 w-2 rounded-full bg-green-300"></span>
              Online
            </div>
          </div>

          <div className="h-[480px] space-y-5 overflow-y-auto bg-[#fbfdf9] p-4 md:p-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg">
                    🌱
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 md:max-w-[75%] ${
                    message.role === "user"
                      ? "rounded-br-sm bg-[#1d6b3a] text-white"
                      : "rounded-bl-sm border border-green-100 bg-white text-gray-700 shadow-sm"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100">
                  🌱
                </div>

                <div className="rounded-2xl rounded-bl-sm border border-green-100 bg-white px-5 py-4 shadow-sm">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-green-600"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:150ms]"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:300ms]"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="border-t border-gray-100 bg-white px-4 py-4 md:px-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-green-200 bg-green-50 px-3 py-2 text-left text-xs text-green-800 transition hover:bg-green-100 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="mx-4 mb-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 md:mx-6">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="border-t border-gray-100 bg-white p-4 md:p-5"
          >
            <div className="flex items-end gap-3 rounded-2xl border border-green-200 bg-[#fbfdf9] p-2 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about farming..."
                rows={1}
                disabled={loading}
                className="max-h-28 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={!question.trim() || loading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1d6b3a] text-xl text-white transition hover:bg-[#15552d] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                ➤
              </button>
            </div>

            <p className="mt-2 text-center text-[11px] text-gray-400">
              Farmora AI may occasionally make mistakes. Verify important
              farming decisions with an expert.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
