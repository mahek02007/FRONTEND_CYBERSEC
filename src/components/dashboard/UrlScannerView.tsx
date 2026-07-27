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
    verdict: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
    riskScore: number;
    summary: string;
    indicators: { type: string; description: string }[];
    recommendation: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadScamSample = () => {
    setUrlInput("http://microsoft-login-verify-account.com/billing");
  };

  const loadSafeSample = () => {
    setUrlInput("https://github.com/security");
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setScanning(true);
    setShowResult(false);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/scan/url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to scan URL");
      }

      setResultData({
        url: urlInput.trim(),
        verdict: data.verdict,
        riskScore: data.riskScore,
        summary: data.summary,
        indicators: data.indicators || [],
        recommendation: data.recommendation,
      });
      setShowResult(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during URL scanning.");
    } finally {
      setScanning(false);
    }
  };

  const clearForm = () => {
    setUrlInput("");
    setShowResult(false);
    setResultData(null);
    setErrorMsg(null);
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
                key="scanning-loader"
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
                key="scan-results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Result Card */}
                <div className={`p-6 rounded-2xl glass-card border ${
                  resultData.verdict === "SAFE" ? "border-success/20 bg-success/[0.01]" : "border-danger/25 bg-danger/[0.02]"
                }`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit ${
                        resultData.verdict === "SAFE" ? "bg-success/15 text-success border border-success/20" : "bg-danger/15 text-danger border border-danger/20"
                      }`}>
                        {resultData.verdict === "SAFE" ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {resultData.verdict === "SAFE" ? "Safe Website Verified" : `Threat Warning: ${resultData.verdict}`}
                      </span>
                      <h3 className="font-display font-bold text-lg text-text-primary mt-4 break-all flex items-center gap-1.5">
                        {resultData.url}
                        <a href={resultData.url} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </h3>
                      <p className="text-[10px] text-text-secondary mt-1">Classification: <strong className={resultData.verdict === "SAFE" ? "text-success" : "text-danger"}>{resultData.verdict}</strong></p>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] uppercase font-mono font-medium text-text-secondary">Risk Score</div>
                      <div className={`font-display font-extrabold text-3xl mt-0.5 ${resultData.verdict === "SAFE" ? "text-success" : "text-danger"}`}>
                        {resultData.riskScore}%
                      </div>
                    </div>
                  </div>

                  {/* Core indicators */}
                  {resultData.indicators.length > 0 && (
                    <div className="mt-6 border-t border-card-border/60 pt-5 text-xs space-y-2">
                      <span className="text-text-secondary font-semibold text-[10px] uppercase tracking-wider block">Threat Indicators:</span>
                      <div className="flex flex-wrap gap-2">
                        {resultData.indicators.map((ind, idx) => (
                          <span key={idx} className="text-[10px] font-mono bg-danger/10 border border-danger/15 text-danger px-2.5 py-1 rounded-lg">
                            ⚠ {ind.type}: {ind.description}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Explanation text */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">Advisor Summary</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {resultData.summary}
                  </p>

                  <div className="border-t border-card-border/60 pt-4 flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary font-medium">Recommended Action:</span>
                    <span className={`font-semibold px-2.5 py-0.5 rounded ${
                      resultData.verdict === "SAFE" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    }`}>
                      {resultData.recommendation}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {errorMsg && (
              <motion.div
                key="scan-error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl glass-card border border-danger/40 bg-danger/10 text-danger text-xs space-y-2"
              >
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" /> Scan Failed
                </div>
                <div>{errorMsg}</div>
              </motion.div>
            )}

            {!scanning && !showResult && !errorMsg && (
              <div key="awaiting-input" className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[380px] bg-background/10">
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
