"use client";

import React, { useState } from "react";
import { MessageSquare, AlertTriangle, ShieldCheck, ChevronRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SmsScannerView() {
  const [smsText, setSmsText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const sampleScam = `USPS Alert: Your package has been placed on hold due to an incomplete address. Please update your details immediately to arrange redelivery: https://usps-delivery-status-update.info/redeliv`;

  const loadSample = () => {
    setSmsText(sampleScam);
  };

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsText.trim()) return;

    setScanning(true);
    setShowResult(false);

    setTimeout(() => {
      setScanning(false);
      setShowResult(true);
    }, 1800);
  };

  const clearForm = () => {
    setSmsText("");
    setShowResult(false);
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

            {showResult && !scanning && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Risk Meter Container */}
                <div className="p-6 rounded-2xl glass-card border border-danger/25 bg-danger/[0.02]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-danger bg-danger/10 border border-danger/20 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5" /> High Risk Detected
                    </span>
                    <span className="font-mono text-xs text-text-secondary font-bold">Scam Type: Courier Fraud</span>
                  </div>

                  {/* Horizontal Risk Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-medium text-text-secondary">
                      <span>Threat Index</span>
                      <span className="text-danger font-bold">85% Dangerous</span>
                    </div>
                    <div className="h-2.5 w-full bg-background rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ duration: 1 }}
                        className="h-full bg-gradient-to-r from-warning to-danger rounded-full"
                      />
                    </div>
                  </div>

                  {/* Short description */}
                  <p className="text-xs text-text-secondary mt-5 leading-relaxed">
                    This message impersonates the **United States Postal Service (USPS)** to extract personal data and billing info. The destination link (<code className="bg-background/80 px-1 py-0.5 rounded text-danger">usps-delivery-status-update.info</code>) is a known lookalike credential-harvesting vector registered anonymously 48 hours ago.
                  </p>
                </div>

                {/* Recommendations */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">Advisor Recommendations</h4>
                  <ul className="space-y-2.5 text-xs text-text-secondary">
                    <li className="flex items-start gap-2.5">
                      <ChevronRight className="h-4 w-4 text-danger flex-shrink-0 mt-0.5" />
                      Do NOT click the link or supply any billing/home address parameters.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ChevronRight className="h-4 w-4 text-danger flex-shrink-0 mt-0.5" />
                      Report the message content to your carrier by forwarding to <strong className="text-text-primary">7726 (SPAM)</strong>.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ChevronRight className="h-4 w-4 text-danger flex-shrink-0 mt-0.5" />
                      Block the sender's phone number on your device settings dashboard.
                    </li>
                  </ul>

                  <div className="border-t border-card-border/60 pt-4 flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary font-medium">Recommended Action:</span>
                    <span className="font-semibold text-danger bg-danger/10 border border-danger/15 px-2.5 py-0.5 rounded">
                      Block & Delete
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {!scanning && !showResult && (
              <div className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[340px] bg-background/10">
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
