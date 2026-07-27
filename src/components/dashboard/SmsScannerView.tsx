"use client";

import React, { useState } from "react";
import { MessageSquare, AlertTriangle, ShieldCheck, ChevronRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SmsScannerView() {
  const [smsText, setSmsText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const [resultData, setResultData] = useState<{
    verdict: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
    riskScore: number;
    summary: string;
    indicators: { type: string; description: string }[];
    recommendation: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const sampleScam = `USPS Alert: Your package has been placed on hold due to an incomplete address. Please update your details immediately to arrange redelivery: https://usps-delivery-status-update.info/redeliv`;

  const loadSample = () => {
    setSmsText(sampleScam);
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsText.trim()) return;

    setScanning(true);
    setShowResult(false);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/scan/sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ smsText: smsText.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to scan SMS");
      }

      setResultData({
        verdict: data.verdict,
        riskScore: data.riskScore,
        summary: data.summary,
        indicators: data.indicators || [],
        recommendation: data.recommendation,
      });
      setShowResult(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during SMS scanning.");
    } finally {
      setScanning(false);
    }
  };

  const clearForm = () => {
    setSmsText("");
    setShowResult(false);
    setResultData(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">SMS Smishing Scanner</h1>
        <p className="text-text-secondary text-sm">Verify suspicious text messages, courier notifications, and security alert codes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-6">
          <form onSubmit={handleScan} className="p-6 rounded-2xl glass-card border border-card-border space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="sms">Paste SMS Text</label>
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-[10px] text-primary hover:text-blue-400 font-semibold focus:outline-none"
                >
                  Load Smishing Demo
                </button>
              </div>
              <textarea
                id="sms"
                rows={6}
                value={smsText}
                onChange={(e) => setSmsText(e.target.value)}
                placeholder="Paste the SMS message body..."
                className="w-full bg-background/50 border border-card-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary/50 text-text-primary font-mono"
                required
              />
            </div>

            <div className="flex justify-end gap-3">
              {smsText && (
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
                disabled={scanning || !smsText.trim()}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {scanning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Checking...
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
                className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[340px]"
              >
                <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
                <h3 className="font-display font-semibold text-sm text-text-primary">Inspecting SMS Content</h3>
                <p className="text-xs text-text-secondary mt-2">Checking links, urgency triggers, and blocklist headers...</p>
              </motion.div>
            )}

            {showResult && resultData && !scanning && (
              <motion.div
                key="scan-results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Risk Meter Container */}
                <div className={`p-6 rounded-2xl glass-card border ${
                  resultData.verdict === "SAFE" ? "border-success/20 bg-success/[0.01]" : "border-danger/25 bg-danger/[0.02]"
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                      resultData.verdict === "SAFE" ? "bg-success/10 border-success/20 text-success" : "bg-danger/10 border-danger/20 text-danger"
                    }`}>
                      {resultData.verdict === "SAFE" ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                      {resultData.verdict === "SAFE" ? "Safe Message" : `Threat Warning: ${resultData.verdict}`}
                    </span>
                    <span className="font-mono text-xs text-text-secondary font-bold">Risk Assessment</span>
                  </div>

                  {/* Horizontal Risk Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-medium text-text-secondary">
                      <span>Threat Index</span>
                      <span className={`font-bold ${resultData.verdict === "SAFE" ? "text-success" : "text-danger"}`}>
                        {resultData.riskScore}% Risk Score
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-background rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${resultData.riskScore}%` }}
                        transition={{ duration: 1 }}
                        className={`h-full rounded-full ${
                          resultData.verdict === "SAFE" ? "bg-success" : "bg-gradient-to-r from-warning to-danger"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-text-secondary mt-5 leading-relaxed">
                    {resultData.summary}
                  </p>

                  {resultData.indicators.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-card-border/60">
                      <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider block mb-2">Threat Indicators:</span>
                      <div className="flex flex-wrap gap-2">
                        {resultData.indicators.map((ind, i) => (
                          <span key={i} className="text-[10px] font-mono bg-danger/10 border border-danger/15 text-danger px-2.5 py-1 rounded-lg">
                            ⚠ {ind.type}: {ind.description}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Recommendations */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">Advisor Recommendation</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {resultData.recommendation}
                  </p>

                  <div className="border-t border-card-border/60 pt-4 flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary font-medium">Recommended Action:</span>
                    <span className={`font-semibold px-2.5 py-0.5 rounded ${
                      resultData.verdict === "SAFE" ? "bg-success/10 text-success" : "bg-danger/10 text-danger border border-danger/15"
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
              <div key="awaiting-input" className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[340px] bg-background/10">
                <div className="h-12 w-12 rounded-xl bg-card-solid border border-card-border flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-sm text-text-primary">SMS Analysis Awaiting Input</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2">
                  Input a mobile text message or package notification above to verify scam scores and security indicators.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
