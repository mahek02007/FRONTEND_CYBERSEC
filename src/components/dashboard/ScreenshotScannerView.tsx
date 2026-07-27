"use client";

import React, { useState } from "react";
import { UploadCloud, ImageIcon, AlertTriangle, ShieldCheck, FileText, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScreenshotScannerView() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [resultData, setResultData] = useState<{
    verdict: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
    riskScore: number;
    summary: string;
    indicators: { type: string; description: string }[];
    recommendation: string;
    extractedText: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scanImage = async (file: File | null, demoFileName?: string) => {
    setScanning(true);
    setShowResult(false);
    setErrorMsg(null);

    try {
      const formData = new FormData();

      if (file) {
        formData.append("image", file);
      } else {
        throw new Error("No image file provided.");
      }

      const res = await fetch("/api/scan/screenshot", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to scan screenshot");
      }

      setResultData({
        verdict: data.verdict,
        riskScore: data.riskScore,
        summary: data.summary,
        indicators: data.indicators || [],
        recommendation: data.recommendation,
        extractedText: data.extractedText || "",
      });
      setShowResult(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during screenshot scanning.");
    } finally {
      setScanning(false);
    }
  };

  const loadSample = () => {
    setFileName("suspicious_login_page.png");
    setErrorMsg("Demo mode: Please upload a real screenshot image to analyze.");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setSelectedFile(file);
    scanImage(file);
  };

  const clearForm = () => {
    setFileName(null);
    setSelectedFile(null);
    setShowResult(false);
    setResultData(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Screenshot Analyzer</h1>
        <p className="text-text-secondary text-sm">Upload screenshots of websites, portals, or messages to extract copy and detect visual fraud.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Upload Panel */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl glass-card border border-card-border space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-secondary">Capture File Upload</label>
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-[10px] text-primary hover:text-blue-400 font-semibold focus:outline-none"
                >
                  Load MetaMask Phish Demo
                </button>
              </div>

              <div className="border-2 border-dashed border-card-border hover:border-primary/50 transition-colors rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer relative bg-background/20">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={scanning}
                />
                <ImageIcon className="h-10 w-10 text-text-secondary mb-3" />
                <span className="text-xs font-semibold text-text-primary">
                  {fileName ? fileName : "Drag and drop capture image or browse"}
                </span>
                <span className="text-[10px] text-text-secondary mt-1">PNG, JPG, or WEBP up to 5MB</span>
              </div>
            </div>

            {fileName && (
              <div className="flex justify-end">
                <button
                  onClick={clearForm}
                  className="px-4 py-2 rounded-xl border border-card-border hover:bg-card-solid/60 text-xs font-semibold text-text-primary transition-all"
                >
                  Clear Analyzer
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {scanning && (
              <motion.div
                key="scanning-loader"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[430px]"
              >
                <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
                <h3 className="font-display font-semibold text-sm text-text-primary">Initializing Graphic OCR Pipeline</h3>
                <p className="text-xs text-text-secondary mt-2">Extracting textual segments, scanning for credential requests, and mapping layouts...</p>
              </motion.div>
            )}

            {showResult && resultData && !scanning && (
              <motion.div
                key="scan-results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                {/* Extracted Text (OCR) Panel */}
                <div className="md:col-span-6 p-5 rounded-2xl glass-card border border-card-border space-y-4">
                  <div className="flex items-center justify-between border-b border-card-border pb-3">
                    <span className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                      <FileText className="h-4 w-4 text-primary" /> Extracted Layout Text
                    </span>
                    <span className="text-[9px] font-mono text-text-secondary">OCR Output</span>
                  </div>

                  <div className="bg-background/60 p-4 rounded-xl border border-card-border font-mono text-[10px] text-text-secondary leading-relaxed h-[290px] overflow-y-auto no-scrollbar whitespace-pre-wrap">
                    {resultData.extractedText || "No text extracted from the image."}
                  </div>
                </div>

                {/* Risk and AI Evaluation Panel */}
                <div className="md:col-span-6 space-y-6">
                  {/* Danger score box */}
                  <div className={`p-5 rounded-2xl glass-card border ${
                    resultData.verdict === "SAFE" ? "border-success/20 bg-success/[0.01]" : "border-danger/25 bg-danger/[0.02]"
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                          resultData.verdict === "SAFE" ? "bg-success/15 text-success border-success/20" : "bg-danger/15 text-danger border-danger/20"
                        }`}>
                          {resultData.verdict === "SAFE" ? "Safe Graphic Layout" : "Phishing Layout Found"}
                        </span>
                        <h4 className="font-display font-bold text-sm text-text-primary mt-3">Final Security Verdict</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] uppercase font-mono text-text-secondary block">Risk Score</span>
                        <span className={`font-display font-extrabold text-2xl ${resultData.verdict === "SAFE" ? "text-success" : "text-danger"}`}>
                          {resultData.riskScore}%
                        </span>
                      </div>
                    </div>

                    {resultData.indicators.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-card-border/60">
                        <span className="text-[10px] text-text-secondary font-medium block mb-2">Threat Indicators:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {resultData.indicators.map((ind, i) => (
                            <span key={i} className="text-[9px] font-mono bg-danger/10 text-danger border border-danger/15 px-2 py-0.5 rounded">
                              {ind.description}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Explanation details */}
                  <div className="p-5 rounded-2xl glass-card border border-card-border space-y-3">
                    <span className="text-[10px] font-mono font-medium text-text-secondary uppercase tracking-wider block">AI Safety Diagnosis</span>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {resultData.summary}
                    </p>

                    <div className="border-t border-card-border/60 pt-3 flex justify-between items-center text-[10px]">
                      <span className="text-text-secondary font-medium">Recommended Action:</span>
                      <span className={`font-semibold px-2.5 py-0.5 rounded ${
                        resultData.verdict === "SAFE" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                      }`}>
                        {resultData.recommendation}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {errorMsg && !scanning && (
              <motion.div
                key="scan-error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl glass-card border border-danger/40 bg-danger/10 text-danger text-xs space-y-2"
              >
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" /> Scan Notice
                </div>
                <div>{errorMsg}</div>
              </motion.div>
            )}

            {!scanning && !showResult && !errorMsg && (
              <div key="awaiting-input" className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[430px] bg-background/10">
                <div className="h-12 w-12 rounded-xl bg-card-solid border border-card-border flex items-center justify-center mb-4">
                  <ImageIcon className="h-6 w-6 text-text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-sm text-text-primary">Screenshot Analysis Awaiting Input</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2">
                  Upload a dashboard image or screen capture above, or load our MetaMask phish demo to run high-speed graphical OCR scans.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
