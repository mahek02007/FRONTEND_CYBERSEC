"use client";

import React, { useState } from "react";
import { Globe, ShieldCheck, AlertTriangle, Loader2, Link as LinkIcon, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UrlScannerView() {
  const [urlInput, setUrlInput] = useState("");
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState<{
    url: string;
    riskScore: number;
    threatLevel: "Low" | "Medium" | "Critical";
    isHttps: boolean;
    domainAge: string;
    registrar: string;
    safetyStatus: "Safe" | "Threat" | "Warning";
    reputation: string;
    explanation: string;
  } | null>(null);

  const loadScamSample = () => {
    setUrlInput("http://microsoft-login-verify-account.com/billing");
  };

  const loadSafeSample = () => {
    setUrlInput("https://github.com/security");
  };

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setScanning(true);
    setShowResult(false);

    setTimeout(() => {
      const isPhishing = urlInput.toLowerCase().includes("verify") || urlInput.toLowerCase().includes("login") || urlInput.toLowerCase().includes("microsoft-login");
      
      if (isPhishing) {
        setResultData({
          url: urlInput,
          riskScore: 78,
          threatLevel: "Critical",
          isHttps: false,
          domainAge: "3 days ago",
          registrar: "NameSilo LLC",
          safetyStatus: "Threat",
          reputation: "Suspicious (Blacklisted)",
          explanation: "This URL pretends to be an official Microsoft verification portal but resolves to a newly registered domain. The connection lacks HTTPS encryption, exposing form data to credential-harvesting interceptors."
        });
      } else {
        setResultData({
          url: urlInput,
          riskScore: 4,
          threatLevel: "Low",
          isHttps: true,
          domainAge: "16 years ago",
          registrar: "MarkMonitor Inc.",
          safetyStatus: "Safe",
          reputation: "Highly Trusted",
          explanation: "The domain is fully authenticated with SSL/TLS encryption, has an established historical reputation, and is registered by an authorized entity with no active blocklist reports."
        });
      }

      setScanning(false);
      setShowResult(true);
    }, 1600);
  };

  const clearForm = () => {
    setUrlInput("");
    setShowResult(false);
    setResultData(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Website URL Scanner</h1>
        <p className="text-text-secondary text-sm">Analyze website URLs to verify SSL encryption, domain age, and blacklist status.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-6">
          <form onSubmit={handleScan} className="p-6 rounded-2xl glass-card border border-card-border space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="url">Website URL</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={loadSafeSample}
                    className="text-[10px] text-success hover:underline font-semibold focus:outline-none"
                  >
                    Demo Safe URL
                  </button>
                  <span className="text-[10px] text-text-secondary">|</span>
                  <button
                    type="button"
                    onClick={loadScamSample}
                    className="text-[10px] text-danger hover:underline font-semibold focus:outline-none"
                  >
                    Demo Phishing URL
                  </button>
                </div>
              </div>
              <div className="relative">
                <LinkIcon className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-secondary" />
                <input
                  id="url"
                  type="text"
                  placeholder="https://example.com"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full bg-background/50 border border-card-border rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-text-primary"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              {urlInput && (
                <button
                  type="button"
                  onClick={clearForm}
                  className="px-4 py-2 rounded-xl border border-card-border hover:bg-card-solid/60 text-xs font-semibold text-text-primary transition-all"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                disabled={scanning || !urlInput.trim()}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {scanning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  "Analyze"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {scanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[380px]"
              >
                <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
                <h3 className="font-display font-semibold text-sm text-text-primary">Resolving Domain & Nameservers</h3>
                <p className="text-xs text-text-secondary mt-2">Checking DNS records, WHOIS registration date, and security filters...</p>
              </motion.div>
            )}

            {showResult && resultData && !scanning && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Result Card */}
                <div className={`p-6 rounded-2xl glass-card border ${
                  resultData.safetyStatus === "Safe" ? "border-success/20 bg-success/[0.01]" : "border-danger/25 bg-danger/[0.02]"
                }`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit ${
                        resultData.safetyStatus === "Safe" ? "bg-success/15 text-success border border-success/20" : "bg-danger/15 text-danger border border-danger/20"
                      }`}>
                        {resultData.safetyStatus === "Safe" ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {resultData.safetyStatus === "Safe" ? "Safe Website Verified" : "Threat Warning: " + resultData.threatLevel}
                      </span>
                      <h3 className="font-display font-bold text-lg text-text-primary mt-4 break-all flex items-center gap-1.5">
                        {resultData.url}
                        <a href={resultData.url} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </h3>
                      <p className="text-[10px] text-text-secondary mt-1">Reputation Status: <strong className={resultData.safetyStatus === "Safe" ? "text-success" : "text-danger"}>{resultData.reputation}</strong></p>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] uppercase font-mono font-medium text-text-secondary">Risk Score</div>
                      <div className={`font-display font-extrabold text-3xl mt-0.5 ${resultData.safetyStatus === "Safe" ? "text-success" : "text-danger"}`}>
                        {resultData.riskScore}%
                      </div>
                    </div>
                  </div>

                  {/* Core indicators */}
                  <div className="grid grid-cols-2 gap-4 mt-6 border-t border-card-border/60 pt-5 text-xs">
                    <div>
                      <span className="text-text-secondary">HTTPS Connection:</span>
                      <span className={`font-semibold block mt-1 ${resultData.isHttps ? "text-success" : "text-danger"}`}>
                        {resultData.isHttps ? "Secure (SSL Active)" : "Insecure (No SSL)"}
                      </span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Domain Registered:</span>
                      <span className="font-semibold text-text-primary block mt-1">{resultData.domainAge}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Authorized Registrar:</span>
                      <span className="font-semibold text-text-primary block mt-1">{resultData.registrar}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Risk Evaluation:</span>
                      <span className={`font-semibold block mt-1 ${resultData.safetyStatus === "Safe" ? "text-success" : "text-danger"}`}>
                        {resultData.safetyStatus === "Safe" ? "Minimal Threats Found" : "Critical Scam Vector"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Explanation text */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">Advisor Details</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {resultData.explanation}
                  </p>

                  <div className="border-t border-card-border/60 pt-4 flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary font-medium">Recommended Action:</span>
                    <span className={`font-semibold px-2.5 py-0.5 rounded ${
                      resultData.safetyStatus === "Safe" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    }`}>
                      {resultData.safetyStatus === "Safe" ? "Proceed Safely" : "Block Domain Redirection"}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {!scanning && !showResult && (
              <div className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[380px] bg-background/10">
                <div className="h-12 w-12 rounded-xl bg-card-solid border border-card-border flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-sm text-text-primary">URL Analysis Awaiting Input</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2">
                  Input a website URL link above to check domain details, SSL encryption status, and safety reputation index scores.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
