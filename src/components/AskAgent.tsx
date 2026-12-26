import { useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/portfolio";

type Message = { role: "agent" | "user"; text: string };

const { personalInfo, heroContent } = portfolioData;

const SUGGESTIONS = [
  "What does Anoop do?",
  "What are his skills?",
  "Is he available for work?",
  "How can I contact him?",
];

function answerFor(rawQuestion: string): string {
  const q = rawQuestion.toLowerCase();
  const has = (...words: string[]) => words.some((w) => q.includes(w));
  if (has("hello", "hi", "hey", "namaste")) {
    return `Hi! I can tell you about ${personalInfo.name} - his work, skills, availability, or how to contact him.`;
  }
  if (has("skill", "tech", "stack", "tool", "langchain", "langgraph", "n8n", "rag", "mcp")) {
    return `${personalInfo.name} builds multi-agent AI systems with LangChain, LangGraph, n8n, RAG pipelines, and MCP tool integrations. His tagline: "${personalInfo.tagline}"`;
  }
  if (has("project", "built", "portfolio")) {
    return `His work focuses on production AI agents and automation - multi-agent systems, RAG pipelines, and MCP integrations. Scroll to the Work section, or visit his GitHub: ${personalInfo.github}`;
  }
  if (has("experience", "years", "career", "background")) {
    return `${personalInfo.name} has ${personalInfo.yearsTotal} years of professional experience, including ${personalInfo.yearsAI} years building AI systems. See the Career section for the full timeline.`;
  }
  if (has("available", "hire", "job", "open to", "freelance", "opportunit")) {
    return `${personalInfo.availability}. He is based in ${personalInfo.location}. Email him at ${personalInfo.email}.`;
  }
  if (has("contact", "email", "reach", "connect", "linkedin", "github")) {
    return `You can reach ${personalInfo.name} at ${personalInfo.email}, on LinkedIn (${personalInfo.linkedin}), or on GitHub (${personalInfo.github}).`;
  }
  if (has("where", "location", "based", "city", "live")) {
    return `${personalInfo.name} is based in ${personalInfo.location}.`;
  }
  if (has("resume", "cv")) {
    return `For his resume, email ${personalInfo.name} at ${personalInfo.email} or connect on LinkedIn: ${personalInfo.linkedin}`;
  }
  if (has("who", "about", "introduce", "what does", "what do", "work")) {
    return `${personalInfo.name} is an ${personalInfo.title}. ${heroContent.subheadline}`;
  }
  return `I can answer questions about ${personalInfo.name}'s skills, projects, experience, availability, and contact details. Try a suggestion below, or email him at ${personalInfo.email}.`;
}

const AskAgent = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", text: "Hi, I am Anoop's agent. Ask me about his AI work, skills, or availability." },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "agent", text: answerFor(trimmed) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-16 md:bottom-24 md:right-5 z-[9999] flex flex-col items-end gap-3 font-sans">
      {open && (
        <div role="dialog" aria-label="Ask Anoop's agent" className="flex h-[480px] max-h-[75vh] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between bg-gradient-to-r from-cyan-500/20 to-violet-500/20 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">Ask Anoop's Agent</p>
              <p className="text-xs text-slate-300">{personalInfo.title}</p>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-full px-2 py-1 text-lg leading-none text-slate-300 transition hover:bg-white/10 hover:text-white">×</button>
          </div>
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-cyan-500 px-3 py-2 text-sm text-slate-950" : "mr-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-sm text-slate-100"}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {SUGGESTIONS.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => ask(suggestion)} className="rounded-full border border-cyan-400/40 px-3 py-1 text-xs text-cyan-200 transition hover:bg-cyan-400/10">
                {suggestion}
              </button>
            ))}
          </div>
          <form className="flex gap-2 border-t border-white/10 p-3" onSubmit={(event) => { event.preventDefault(); ask(input); }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Anoop..." aria-label="Ask about Anoop" className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            <button type="submit" className="shrink-0 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Send</button>
          </form>
        </div>
      )}
      <button type="button" aria-label={open ? "Close Ask Agent" : "Open Ask Agent"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105">
        <span aria-hidden="true">🤖</span> Ask Agent
      </button>
    </div>
  );
};

export default AskAgent;
