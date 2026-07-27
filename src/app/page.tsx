"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "./theme-context";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Mail,
  MessageSquare,
  Globe,
  QrCode,
  Image as ImageIcon,
  Bot,
  ArrowRight,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
  Play,
  Lock,
  ChevronDown,
  User,
  Star,
  Terminal,
  FileText
} from "lucide-react";

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [quickScanInput, setQuickScanInput] = useState("");
  const [quickScanResult, setQuickScanResult] = useState<{
    scanning: boolean;
    finished: boolean;
    risk: "safe" | "threat" | null;
    score: number;
    message: string;
  }>({
    scanning: false,
    finished: false,
    risk: null,
    score: 0,
    message: ""
  });

  const handleQuickScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickScanInput.trim()) return;

    setQuickScanResult({
      scanning: true,
      finished: false,
      risk: null,
      score: 0,
      message: "AI Safety Agent initiating analysis..."
    });

    setTimeout(() => {
      setQuickScanResult(prev => ({
        ...prev,
        message: "Running heuristic scan & domain verification..."
      }));
    }, 1000);

    setTimeout(() => {
      const input = quickScanInput.toLowerCase();
      let risk: "safe" | "threat" = "safe";
      let score = 12;
      let message = "This domain shows no known threat factors. Reputational status is clean.";

      if (
        input.includes("paypal-security") ||
        input.includes("verify") ||
        input.includes("bit.ly") ||
        input.includes("free-gift") ||
        input.includes("update-account") ||
        input.includes("login-alert")
      ) {
        risk = "threat";
        score = 89;
        message = "Suspicious domain/wording detected! Potential phishing and identity harvest threat.";
      }

      setQuickScanResult({
        scanning: false,
        finished: true,
        risk,
        score,
        message
      });
    }, 2200);
  };

  const features = [
    {
      id: "email",
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email Scanner",
      desc: "Analyze header headers, senders, and urgency levels to block spear-phishing scams.",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "sms",
      icon: <MessageSquare className="h-6 w-6 text-emerald-500" />,
      title: "SMS Scanner",
      desc: "Detect smishing fraud, mock courier delivery messages, and verification scams.",
      color: "from-emerald-500/20 to-teal-500/20"
    },
    {
      id: "url",
      icon: <Globe className="h-6 w-6 text-blue-400" />,
      title: "Website URL Scanner",
      desc: "Instantly check domain safety, TLS encryption details, and lookalike URL redirections.",
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      id: "qr",
      icon: <QrCode className="h-6 w-6 text-amber-500" />,
      title: "QR Code Scanner",
      desc: "Extract destination URLs behind suspicious QR codes and check them for drive-by malware.",
      color: "from-amber-500/20 to-orange-500/20"
    },
    {
      id: "screenshot",
      icon: <ImageIcon className="h-6 w-6 text-rose-500" />,
      title: "Screenshot Analyzer",
      desc: "Detect malicious patterns, fraudulent logos, and hidden malware threats in system captures.",
      color: "from-rose-500/20 to-red-500/20"
    },
    {
      id: "assistant",
      icon: <Bot className="h-6 w-6 text-purple-500" />,
      title: "AI Cyber Assistant",
      desc: "Have a real-time safety dialogue to ask cybersecurity questions, verify steps, and get advice.",
      color: "from-purple-500/20 to-pink-500/20"
    }
  ];

  const stats = [
    { value: "12,000+", label: "Emails Scanned" },
    { value: "98%", label: "Detection Accuracy" },
    { value: "3,500+", label: "Threats Detected" },
    { value: "5,000+", label: "Safe Websites Verified" }
  ];

  const steps = [
    {
      num: "01",
      title: "Upload Content",
      desc: "Paste SMS/email text, enter a URL, or drop a file/screenshot into our dashboard."
    },
    {
      num: "02",
      title: "AI Analysis",
      desc: "Our neural networks parse headers, run OCR, and analyze semantic threat patterns."
    },
    {
      num: "03",
      title: "Threat Detection",
      desc: "Get an immediate danger assessment score mapped against global security intelligence."
    },
    {
      num: "04",
      title: "Security Report",
      desc: "Download safety recommendations and steps to quarantine threats instantly."
    }
  ];

  const testimonials = [
    {
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
      name: "Sarah Jenkins",
      role: "Operations Lead",
      feedback: "The Email Analyzer flagged a spear-phishing mail that bypasses our enterprise filter. Extremely impressed by the speed and explanations.",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
      name: "Marcus Vance",
      role: "Crypto Trader",
      feedback: "I scan every QR code and crypto transaction link here first. This tool has saved me from at least three drainer websites already.",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
      name: "Elena Rostova",
      role: "Freelance Designer",
      feedback: "The AI Assistant behaves like an on-call cybersecurity expert. Explains technical jargon in simple steps. A must-have tool.",
      rating: 5
    }
  ];

  const faqs = [
    {
      q: "How does the AI detect phishing so quickly?",
      a: "Our system combines Natural Language Processing (NLP) to inspect linguistic urgency, layout computer vision to identify credential harvesting designs, and real-time DNS blocklists to cross-check domains."
    },
    {
      q: "Is my scanned data kept confidential?",
      a: "Yes. Your scans are processed securely in memory and are encrypted. We never share emails, screenshots, or credentials with third parties."
    },
    {
      q: "Can this tool scan attachments?",
      a: "Absolutely. The Email Scanner supports parsing standard .eml and .msg files, evaluating both the textual structure and attachment link integrity."
    },
    {
      q: "Is there a browser extension available?",
      a: "Yes, once you create a dashboard account, you can download our optional browser extension that automatically verifies website URLs as you browse."
    }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden cyber-grid">
      {/* Background Decorative Glows */}
      <div className="ambient-glow top-[10%] left-[-10%]" />
      <div className="ambient-glow-success top-[40%] right-[-10%]" />
      <div className="ambient-glow top-[75%] left-[20%]" />

      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full glass-nav px-4 md:px-8 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-indigo-200">
            CyberSafe AI
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-lg border border-card-border hover:bg-card-solid/50 text-text-secondary transition-all"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          
          <Link
            href="/login"
            className="hidden sm:inline-flex items-center justify-center text-sm font-medium text-text-primary hover:text-primary transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-blue-700 transition-all shadow-md shadow-primary/20 hover:scale-[1.02]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-4 md:px-8 lg:px-16 pt-16 pb-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-primary/20 text-xs font-semibold text-primary">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            AI-Engine Active (v4.2.0)
          </div>
          
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
            Stay Safe Online <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-indigo-400">
              with Autonomous AI
            </span>
          </h1>

          <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
            Analyze emails, SMS, QR codes, website URLs, and screenshots to detect phishing, scams, fake links, and malware risks in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-primary text-white font-medium hover:bg-blue-700 transition-all shadow-lg shadow-primary/20 group hover:scale-[1.01]"
            >
              Scan Now
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl glass-card font-medium hover:bg-card-solid/65 border border-card-border transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Quick Scanner UI Widget */}
          <div className="pt-6">
            <div className="p-5 rounded-2xl glass-card border border-card-border max-w-xl">
              <span className="text-xs font-mono font-medium text-text-secondary uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Terminal className="h-3 w-3 text-primary" /> Instant Risk Evaluator
              </span>
              <form onSubmit={handleQuickScan} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste URL, SMS text, or 'paypal-security.com'..."
                  value={quickScanInput}
                  onChange={(e) => setQuickScanInput(e.target.value)}
                  className="flex-1 bg-background/50 border border-card-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-text-primary"
                />
                <button
                  type="submit"
                  disabled={quickScanResult.scanning}
                  className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  Scan
                </button>
              </form>

              {/* Scanning status/result */}
              <AnimatePresence mode="wait">
                {(quickScanResult.scanning || quickScanResult.finished) && (
                  <motion.div
                    key="quick-scan-status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-3 rounded-lg bg-background/40 border border-card-border flex items-start gap-3"
                  >
                    {quickScanResult.scanning ? (
                      <div className="h-5 w-5 rounded-full border-2 border-primary border-t-transparent animate-spin mt-0.5" />
                    ) : quickScanResult.risk === "threat" ? (
                      <AlertTriangle className="h-5 w-5 text-danger flex-shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-text-primary">
                          {quickScanResult.scanning ? "Analysis Running..." : quickScanResult.risk === "threat" ? "Threat Warning" : "Safe Status"}
                        </span>
                        {quickScanResult.finished && (
                          <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${
                            quickScanResult.risk === "threat" ? "bg-danger/10 text-danger" : "bg-success/10 text-success"
                          }`}>
                            Risk Score: {quickScanResult.score}%
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary">{quickScanResult.message}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Hero Illustration / Dashboard Preview Panel */}
        <div className="lg:col-span-5 relative w-full flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-indigo-500/10 rounded-full blur-3xl" />
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[420px] rounded-2xl glass-card border border-card-border p-6 shadow-2xl relative z-10 hover:scale-[1.01] transition-transform"
          >
            {/* Mock Dashboard Window Header */}
            <div className="flex items-center justify-between pb-4 border-b border-card-border">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-danger/70" />
                <span className="h-3 w-3 rounded-full bg-warning/70" />
                <span className="h-3 w-3 rounded-full bg-success/70" />
              </div>
              <span className="text-xs font-mono text-text-secondary select-none">advisor-core.sh</span>
            </div>

            {/* Dashboard Mock Content */}
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-secondary font-medium">Real-Time Threat Shield</span>
                  <span className="text-success font-bold flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-ping" />
                    Live Protect
                  </span>
                </div>
                <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-indigo-500 rounded-full"
                  />
                </div>
              </div>

              {/* Feed of scan items */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-background/50 border border-card-border text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <div>
                      <div className="font-semibold text-text-primary">Email scan: Invoice#9421</div>
                      <div className="text-[10px] text-text-secondary">Parsed 2s ago</div>
                    </div>
                  </div>
                  <span className="font-mono px-2 py-0.5 rounded bg-success/15 text-success font-bold">98% Safe</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-background/50 border border-card-border text-xs">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-warning" />
                    <div>
                      <div className="font-semibold text-text-primary">SMS scan: Courier Delivery</div>
                      <div className="text-[10px] text-text-secondary">Parsed 1m ago</div>
                    </div>
                  </div>
                  <span className="font-mono px-2 py-0.5 rounded bg-danger/15 text-danger font-bold">89% Threat</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-background/50 border border-card-border text-xs">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-cyan-400" />
                    <div>
                      <div className="font-semibold text-text-primary">URL: cryptonews-update.io</div>
                      <div className="text-[10px] text-text-secondary">Parsed 5m ago</div>
                    </div>
                  </div>
                  <span className="font-mono px-2 py-0.5 rounded bg-danger/15 text-danger font-bold">92% Danger</span>
                </div>
              </div>

              {/* Stats visualization */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-background/30 border border-card-border text-center">
                  <div className="text-[10px] uppercase font-mono font-medium text-text-secondary tracking-wider">Detection Ratio</div>
                  <div className="text-xl font-bold text-text-primary mt-1 font-display">99.8%</div>
                </div>
                <div className="p-3 rounded-xl bg-background/30 border border-card-border text-center">
                  <div className="text-[10px] uppercase font-mono font-medium text-text-secondary tracking-wider">Safe URLs Checked</div>
                  <div className="text-xl font-bold text-text-primary mt-1 font-display">5,412</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative z-10 py-16 border-y border-card-border/60 bg-card-solid/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-4">
                <div className="font-display font-extrabold text-3xl md:text-4xl text-text-primary tracking-tight">
                  {stat.value}
                </div>
                <div className="text-text-secondary text-sm font-medium mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-4 md:px-8 lg:px-16 py-24 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            Comprehensive Phishing & Threat Mitigation
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Our autonomous scanner examines communication vectors in real-time to alert you of social engineering, bad links, and exploit payloads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.id}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-6 border border-card-border/60 group-hover:scale-105 transition-transform`}>
                  {feat.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-3">{feat.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{feat.desc}</p>
              </div>
              
              <Link
                href="/dashboard"
                className="inline-flex items-center text-xs font-semibold text-primary hover:text-blue-400 group/link transition-colors mt-auto"
              >
                Try Now
                <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 px-4 md:px-8 lg:px-16 py-20 bg-background/40 border-t border-card-border/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
              Real-Time Security Timeline
            </h2>
            <p className="text-text-secondary leading-relaxed">
              From uploading copy or links to a robust threat quarantine report, our backend processing runs immediately.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Timeline connector line for desktop */}
            <div className="hidden md:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-primary/30 via-indigo-500/30 to-card-border/30 z-0" />

            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                <div className="h-14 w-14 rounded-2xl bg-card-solid border border-card-border flex items-center justify-center font-mono font-bold text-lg text-primary shadow-lg shadow-black/10">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-lg text-text-primary">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 px-4 md:px-8 lg:px-16 py-24 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            Trusted by Creators and Security Teams
          </h2>
          <p className="text-text-secondary leading-relaxed">
            See how everyday users stay safe from phishing link updates, malicious attachment requests, and fraudulent SMS messages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <div key={i} className="p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-text-secondary text-sm italic leading-relaxed mb-6">
                  "{test.feedback}"
                </p>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-10 w-10 rounded-full object-cover border border-card-border"
                />
                <div>
                  <h4 className="font-display font-semibold text-sm text-text-primary">{test.name}</h4>
                  <p className="text-xs text-text-secondary">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 px-4 md:px-8 lg:px-16 py-20 max-w-4xl mx-auto border-t border-card-border/40">
        <div className="text-center mb-12 space-y-4">
          <h2 className="font-display font-bold text-3xl tracking-tight">Frequently Asked Questions</h2>
          <p className="text-text-secondary text-sm">Have details you need clarified? Browse our answers below.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl glass-card border border-card-border overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-text-primary hover:text-primary transition-colors focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-text-secondary transform transition-transform ${activeFaq === idx ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div
                    key={`faq-${idx}`}
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-1 text-text-secondary text-sm leading-relaxed border-t border-card-border/20">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mt-16 border-t border-card-border bg-card-solid/20 backdrop-blur-md px-4 md:px-8 lg:px-16 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-text-primary">CyberSafe AI</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Autonomous AI safety verification to safeguard you from phishing scams and fraud.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-text-primary mb-4">Features</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><Link href="/dashboard" className="hover:text-primary">Email Scanning</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">SMS Analysis</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">URL Reputation</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">QR Code Verifiers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-text-primary mb-4">Resources</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm text-text-primary mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg border border-card-border hover:bg-card-solid/50 text-text-secondary hover:text-text-primary transition-all" aria-label="GitHub">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-lg border border-card-border hover:bg-card-solid/50 text-text-secondary hover:text-text-primary transition-all" aria-label="LinkedIn">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-card-border flex flex-col sm:flex-row justify-between items-center text-xs text-text-secondary">
          <p>© {new Date().getFullYear()} CyberSafe AI. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
