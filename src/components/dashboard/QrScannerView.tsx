"use client";

import React, { useState } from "react";
import { UploadCloud, QrCode, AlertTriangle, ShieldCheck, ExternalLink, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function QrScannerView() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState<{
    verdict: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
    riskScore: number;
    summary: string;
    indicators: { type: string; description: string }[];
    recommendation: string;
    decodedUrl: string;
    destination: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scanQrImage = async (file: File) => {
    setScanning(true);
    setShowResult(false);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/scan/qr", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to scan QR code");
      }

      setResultData({
        verdict: data.verdict,
        riskScore: data.riskScore,
        summary: data.summary,
        indicators: data.indicators || [],
        recommendation: data.recommendation,
        decodedUrl: data.decodedUrl || "",
        destination: data.destination || "",
      });
      setShowResult(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during QR code scanning.");
    } finally {
      setScanning(false);
    }
  };

  const loadSample = () => {
    setFileName("malicious_qr_code.png");
    setErrorMsg("Demo mode: Please upload a real QR code image to analyze.");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    scanQrImage(file);
  };

  const clearForm = () => {
    setFileName(null);
    setShowResult(false);
    setResultData(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">QR Code Scanner</h1>
        <p className="text-text-secondary text-sm">Scan and decode QR codes to inspect their destination URLs and security reputation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Upload Panel */}
        <div className="lg:col-span-6">
          <div className="p-6 rounded-2xl glass-card border border-card-border space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-secondary">Upload QR Code Image</label>
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-[10px] text-primary hover:text-blue-400 font-semibold focus:outline-none"
                >
                  Load Phishing QR Demo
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
                <UploadCloud className="h-10 w-10 text-text-secondary mb-3" />
                <span className="text-xs font-semibold text-text-primary">
                  {fileName ? fileName : "Drag and drop QR image or click to browse"}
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
                  Clear Scanner
                </button>
              </div>
            )}
          </div>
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
                <h3 className="font-display font-semibold text-sm text-text-primary">Extracting QR Matrix</h3>
                <p className="text-xs text-text-secondary mt-2">Decoding matrix data, inspecting redirection hops, and computing safety margins...</p>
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
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit border ${
                        resultData.verdict === "SAFE" ? "bg-success/15 text-success border-success/20" : "bg-danger/15 text-danger border-danger/20"
                      }`}>
                        {resultData.verdict === "SAFE" ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {resultData.verdict === "SAFE" ? "Safe Destination Verified" : `Threat Warning: ${resultData.verdict}`}
                      </span>
                      
                      <div className="mt-4 space-y-2">
                        <div>
                          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider block">Decoded URL:</span>
                          <span className="text-xs font-mono text-text-primary break-all block mt-0.5">{resultData.decodedUrl}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider block">Final Redirect Destination:</span>
                          <span className={`text-xs font-mono break-all mt-0.5 flex items-center gap-1.5 ${resultData.verdict === "SAFE" ? "text-success" : "text-danger"}`}>
                            {resultData.destination}
                            <a href={resultData.destination} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary">
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="text-[10px] uppercase font-mono font-medium text-text-secondary">Risk Score</div>
                      <div className={`font-display font-extrabold text-3xl mt-0.5 ${resultData.verdict === "SAFE" ? "text-success" : "text-danger"}`}>
                        {resultData.riskScore}%
                      </div>
                    </div>
                  </div>

                  {resultData.indicators.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-card-border/60">
                      <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider block mb-2">Threat Indicators:</span>
                      <div className="flex flex-wrap gap-2">
                        {resultData.indicators.map((ind, i) => (
                          <span key={i} className="text-[10px] font-mono bg-danger/10 border border-danger/15 text-danger px-2.5 py-1 rounded-lg">
                            ⚠ {ind.description}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Explanation */}
                <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
                  <h4 className="text-xs font-semibold text-text-primary">AI Advisor Report</h4>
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
              <div key="awaiting-input" className="p-8 rounded-2xl glass-card border border-card-border flex flex-col items-center justify-center text-center h-[380px] bg-background/10">
                <div className="h-12 w-12 rounded-xl bg-card-solid border border-card-border flex items-center justify-center mb-4">
                  <QrCode className="h-6 w-6 text-text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-sm text-text-primary">QR Scanner Awaiting File</h3>
                <p className="text-xs text-text-secondary max-w-xs mt-2">
                  Drop a QR code image file or select the Phishing QR Demo above to test threat detection alerts.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
