"use client";

import React, { useState } from "react";
import { UploadCloud, FileText, AlertTriangle, CheckCircle, ShieldAlert, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmailScannerView() {
  const [emailText, setEmailText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [resultData, setResultData] = useState<{
    verdict: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
    riskScore: number;
    summary: string;
    indicators: { type: string; description: string }[];
    recommendation: string;
    senderAnalysis?: string;
    urgencyLevel?: "Low" | "Medium" | "High";
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const samplePhishingText = `From: billing-update@paypal-security-alert.com
Subject: URGENT: Your PayPal Account Has Been Suspended!
Date: July 20, 2026

Dear Customer,

We detected unauthorized access to your account from an IP address in Russia. For your safety, we have temporarily restricted your transactions.

You must verify your billing details within 24 hours or your funds will be permanently locked.

Click here to restore account access immediately: http://bit.ly/paypl-restore-auth-92

Thank you,
PayPal Security Team`;

  const loadSample = () => {
    setEmailText(samplePhishingText);
    setFileName("invoice_dispute.eml");
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailText && !fileName) return;

    setScanning(true);
    setShowResult(false);
    setErrorMsg(null);
    setScanStep("Sending email headers to AI threat engine...");

    try {
      const res = await fetch("/api/scan/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailText: emailText.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to scan email");
      }

      setResultData({
        verdict: data.verdict,
        riskScore: data.riskScore,
        summary: data.summary,
        indicators: data.indicators || [],
        recommendation: data.recommendation,
        senderAnalysis: data.senderAnalysis,
        urgencyLevel: data.urgencyLevel,
      });
      setShowResult(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during email scanning.");
    } finally {
      setScanning(false);
    }
  };

  const clearForm = () => {
    setEmailText("");
    setFileName(null);
    setShowResult(false);
    setResultData(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Email Safety Scanner</h1>
        <p className="text-text-secondary text-sm">Upload standard .eml logs or paste raw emails to inspect spoofing parameters.</p>
      </div>

      {/* Grid: Inputs left, Results right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-6 space-y-6">
          <form onSubmit={handleScan} className="p-6 rounded-2xl glass-card border border-card-border space-y-5">
            {/* Drag and drop mock file area */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-text-secondary">Drag & Drop EML File</label>
              <div className="border-2 border-dashed border-card-border hover:border-primary/50 transition-colors rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer relative bg-background/20">
                <input
                  type="file"
                  accept=".eml,.msg"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setFileName(file.name);
                      setEmailText(`--- Raw email import details for ${file.name} ---`);
                    }
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <UploadCloud className="h-10 w-10 text-text-secondary mb-3 group-hover:text-primary transition-colors" />
                <span className="text-xs font-semibold text-text-primary">
                  {fileName ? fileName : "Upload .eml button or drag file here"}
                </span>
                <span className="text-[10px] text-text-secondary mt-1">EML, MSG, or TXT up to 10MB</span>
              </div>
            </div>

            {/* Paste Email Text Area */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="body">Paste Raw Header/Body</label>
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-[10px] text-primary hover:text-blue-400 font-semibold focus:outline-none"
                >
                  Load Phishing Demo
                </button>
              </div>
              <textarea
                id="body"
                rows={8}
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
                placeholder="Paste the full email text, subject, and headers here..."
                className="w-full bg-background/50 border border-card-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary/50 text-text-primary font-mono no-scrollbar"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 pt-2">
              {(emailText || fileName) && (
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
                disabled={scanning || (!emailText && !fileName)}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {scanning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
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
                className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[430px]"
              >
                <div className="h-12 w-12 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
                <h3 className="font-display font-semibold text-sm text-text-primary">Running Diagnostics</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2 animate-pulse">{scanStep}</p>
              </motion.div>
            )}

            {showResult && resultData && !scanning && (
              <motion.div
                key="scan-results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Score Widget */}
                <div className={`p-6 rounded-2xl glass-card border ${
                  resultData.verdict === "SAFE" ? "border-success/20 bg-success/[0.01]" : "border-danger/20 bg-danger/[0.02]"
                }`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit border ${
                        resultData.verdict === "SAFE" ? "bg-success/10 border-success/20 text-success" : "bg-danger/10 border-danger/20 text-danger"
                      }`}>
                        {resultData.verdict === "SAFE" ? <CheckCircle className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        Threat Level: {resultData.verdict}
                      </span>
                      <h3 className="font-display font-extrabold text-3xl text-text-primary mt-4">
                        Risk Score: {resultData.riskScore}%
                      </h3>
                      {resultData.urgencyLevel && (
                        <p className="text-[10px] text-text-secondary mt-1">
                          Urgency Indicator Level: <strong className="text-text-primary">{resultData.urgencyLevel}</strong>
                        </p>
                      )}
                    </div>

                    {/* Score Circle */}
                    <div className="relative h-20 w-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-card-border"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className={resultData.verdict === "SAFE" ? "text-success" : "text-danger"}
                          strokeWidth="3.5"
                          strokeDasharray={`${resultData.riskScore}, 100`}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <div className="absolute font-mono font-bold text-sm text-text-primary">
                        {resultData.riskScore}%
                      </div>
                    </div>
                  </div>

                  {/* Threat Indicators */}
                  {resultData.indicators.length > 0 && (
                    <div className="mt-6 border-t border-card-border/60 pt-5">
                      <h4 className="text-xs font-semibold text-text-primary mb-3">Detected Threat Indicators</h4>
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

                {/* AI Explanation Accordion */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">AI Advisor Report Summary</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {resultData.summary}
                  </p>

                  {resultData.senderAnalysis && (
                    <div className="border-t border-card-border/40 pt-3">
                      <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider block mb-1">Sender Domain Analysis:</span>
                      <p className="text-xs text-text-secondary leading-relaxed font-mono">
                        {resultData.senderAnalysis}
                      </p>
                    </div>
                  )}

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
              <div key="awaiting-input" className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[430px] bg-background/10">
                <div className="h-12 w-12 rounded-xl bg-card-solid border border-card-border flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-sm text-text-primary">Analysis Awaiting Input</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2">
                  Once you import an email file or paste the content, our artificial intelligence will compute a risk score report here.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
