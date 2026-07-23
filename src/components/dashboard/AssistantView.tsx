"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bot, User, Send, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  sender: "bot" | "user";
  text: string;
  time: string;
}

export default function AssistantView() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! I am your AI Cyber Safety Assistant. I can help evaluate emails, SMS structures, explain threat scores, or share best security practices. What security concern can I assist you with today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "How do I recognize a smishing SMS?",
    "What is a lookalike domain redirect?",
    "How to handle a suspected work email phishing attempt?",
    "What should I do if I clicked a scam link?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMsg: Message = {
      sender: "user",
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setIsTyping(true);

    // AI responsive responses
    setTimeout(() => {
      let botResponse = "I've analyzed your question. To better assist, make sure to inspect header domains, check for urgent phrasing, or paste details into our specific scanner tools.";
      const query = textToSend.toLowerCase();

      if (query.includes("smishing") || query.includes("sms")) {
        botResponse = "Smishing (SMS Phishing) is fraud conducted via text messages. Scammers pretend to be reputable couriers (like USPS or DHL) or banks. Key tips:\n1. Never click links requesting address corrections or password updates.\n2. Forward spam texts to 7726.\n3. Verify directly with the vendor using official channels.";
      } else if (query.includes("lookalike") || query.includes("domain") || query.includes("link")) {
        botResponse = "Lookalike domains use characters that mimic famous brands (like paypal-security.com instead of paypal.com). Scammers register these domains hours before launching campaigns. Always look at the core domain preceding the TLD (.com, .net) and confirm SSL certificate issues.";
      } else if (query.includes("email") || query.includes("work")) {
        botResponse = "For suspected work email phishing:\n1. Do NOT click links or download .zip/.html attachments.\n2. Look closely at the sender address header (SPF/DKIM checks).\n3. Flag the email using your organization's Report Phishing button.\n4. Inform IT security staff immediately.";
      } else if (query.includes("scam link") || query.includes("clicked")) {
        botResponse = "If you clicked a scam link:\n1. Disconnect your device from the internet immediately if you downloaded an attachment.\n2. Change passwords for any account you inputted credentials for.\n3. Monitor credit card records for suspicious activity.\n4. Scan your system with trusted antivirus software.";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)] animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">AI Cyber Assistant</h1>
        <p className="text-text-secondary text-sm">Consult our autonomous security intelligence agent on active risks and prevention guidelines.</p>
      </div>

      {/* Main chat window container */}
      <div className="flex-1 rounded-2xl glass-card border border-card-border overflow-hidden flex flex-col justify-between">
        
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-card-border/80 bg-black/[0.05]">
          <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center relative">
            <Bot className="h-5 w-5 text-white" />
            <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 border border-card" />
          </div>
          <div>
            <div className="text-xs font-semibold text-text-primary">CyberSafe AI Advisor</div>
            <div className="text-[10px] text-text-secondary">Securing your workspace 24/7</div>
          </div>
        </div>

        {/* Messages body */}
        <div className="flex-1 p-6 overflow-y-auto no-scrollbar space-y-4 bg-background/10">
          {messages.map((msg, i) => {
            const isBot = msg.sender === "bot";
            return (
              <div
                key={i}
                className={`flex gap-3 max-w-[80%] ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 border border-card-border/60 ${
                  isBot ? "bg-primary/10 text-primary" : "bg-card-solid text-text-primary"
                }`}>
                  {isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>

                <div className="space-y-1">
                  <div className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                    isBot
                      ? "bg-card-solid/65 border border-card-border text-text-primary rounded-tl-none"
                      : "bg-primary text-white rounded-tr-none shadow-md shadow-primary/10"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-text-secondary block text-right px-1">{msg.time}</span>
                </div>
              </div>
            );
          })}

          {/* Typing animation block */}
          {isTyping && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-primary/10 text-primary border border-card-border/60 flex-shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="p-3.5 rounded-2xl bg-card-solid/65 border border-card-border text-text-primary rounded-tl-none flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-text-secondary typing-dot" />
                <span className="h-1.5 w-1.5 rounded-full bg-text-secondary typing-dot" />
                <span className="h-1.5 w-1.5 rounded-full bg-text-secondary typing-dot" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested prompts footer bar (only shown when conversation is fresh) */}
        {messages.length === 1 && (
          <div className="px-6 py-3 border-t border-card-border/50 bg-background/5">
            <span className="text-[10px] text-text-secondary font-semibold block mb-2">Suggested Security Prompts:</span>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-3 py-1.5 rounded-xl border border-card-border hover:bg-card-solid text-[10px] font-medium text-text-secondary hover:text-text-primary transition-all text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input box */}
        <div className="p-4 border-t border-card-border bg-black/[0.04]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask a security question, verify steps, or check logs..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-background/50 border border-card-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary/50 text-text-primary"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="px-4 py-3 rounded-xl bg-primary text-white hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
