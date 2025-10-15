import React, { useState, useEffect, useRef } from "react";

// DRIP LORD AARIZ - AI Website (Dark Mode Version)
// Image now shown next to message bar on chat section.

export default function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    { role: "system", content: "Welcome to DRIP LORD AARIZ — your AI buddy!" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e) {
    e?.preventDefault();
    if (!query.trim()) return;
    const userMsg = { role: "user", content: query.trim() };
    setMessages((m) => [...m, userMsg]);
    setQuery("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!res.ok) throw new Error("AI backend error");
      const data = await res.json();

      const assistantMsg = { role: "assistant", content: data.reply ?? "(no reply)" };
      setMessages((m) => [...m, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [...m, { role: "assistant", content: "Something went wrong. Try again!" }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/drip-lord-aariz.png" alt="DRIP LORD AARIZ Logo" className="w-12 h-12 rounded-2xl bg-gray-800" />
          <div>
            <div className="text-lg font-bold">DRIP LORD AARIZ</div>
            <div className="text-xs text-gray-400">AI • Style • Flow</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a className="text-sm hover:underline" href="#features">Features</a>
          <a className="text-sm hover:underline" href="#chat">Chat</a>
          <a className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium" href="#">Start</a>
        </div>
      </nav>

      <header className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Welcome to <span className="text-indigo-400">DRIP LORD AARIZ</span></h1>
          <p className="mt-4 text-gray-400 text-lg">A simple, cool AI site you can chat with. Easy to run, fast to use.</p>

          <div className="mt-6 flex gap-3">
            <a href="#chat" className="px-5 py-3 bg-indigo-600 text-white rounded-lg shadow">Chat Now</a>
            <a href="#features" className="px-5 py-3 border border-gray-700 rounded-lg">See Features</a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl p-6 bg-gray-900 shadow-lg border border-gray-800">
            <div className="text-sm text-gray-500 mb-2">Preview</div>
            <div className="border border-gray-800 rounded-lg overflow-hidden">
              <div className="p-4 bg-black text-white font-mono text-xs">dl@lord:~$ npm run start</div>
              <div className="p-6 relative">
                <div className="text-sm font-medium">AI Chat Demo</div>
                <div className="mt-3 text-sm text-gray-400">Ask DRIP LORD anything. Fast and fun.</div>
                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-2 bg-indigo-600 text-white rounded text-sm">Ask</button>
                  <button className="px-3 py-2 border border-gray-700 rounded text-sm">Example</button>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-indigo-900 rounded-3xl flex items-center justify-center text-indigo-400 font-bold transform rotate-6 shadow-lg">DRIP</div>
        </div>
      </header>

      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold">Features</h2>
        <p className="text-gray-400 mt-2">What makes DRIP LORD AARIZ awesome.</p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard title="Chatbot AI" desc="Talk with open models like LocalAI, Replicate, or Together." />
          <FeatureCard title="Custom Look" desc="Use your own logo and brand colors easily." />
          <FeatureCard title="Image Creator" desc="Make images with Stable Diffusion and other models." />
          <FeatureCard title="Smart Search" desc="Connect your data for quick, AI-powered answers." />
        </div>
      </section>

      <main id="chat" className="max-w-4xl mx-auto px-6 pb-24">
        <div className="bg-gray-900 rounded-2xl shadow p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-lg font-semibold">DRIP Assistant</div>
              <div className="text-xs text-gray-500">Powered by your chosen AI backend.</div>
            </div>
            <div className="text-sm text-gray-500">{isLoading ? "Thinking..." : "Online"}</div>
          </div>

          <div className="border border-gray-800 rounded-lg p-4 max-h-80 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={`my-2 px-3 py-2 rounded-lg ${m.role === 'user' ? 'bg-indigo-950 text-right' : m.role === 'assistant' ? 'bg-gray-800' : 'bg-gray-900 text-sm text-gray-500'}`}>
                <div className="text-sm break-words">{m.content}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="mt-4 flex gap-3 items-center">
            <img src="/drip-lord-aariz.png" alt="DRIP LORD AARIZ Logo" className="w-10 h-10 rounded-lg border border-gray-700" />
            <input
              className="flex-1 border border-gray-700 bg-gray-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              placeholder="Ask DRIP Assistant..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" disabled={isLoading} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Send</button>
          </form>

          <div className="mt-4 text-xs text-gray-500">Your messages are processed safely on your backend.</div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-500 flex justify-between border-t border-gray-800">
        <div>© {new Date().getFullYear()} DRIP LORD AARIZ</div>
        <div>Made by Surendher</div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg shadow-sm">
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-2 text-sm text-gray-400">{desc}</div>
    </div>
  );
}

/*
Place your logo file as /public/drip-lord-aariz.png to show next to the message input bar.
*/
