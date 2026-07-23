"use client";

import React, { useState } from "react";
import { FileText, Download, ShieldCheck, AlertTriangle, ExternalLink, Filter } from "lucide-react";

interface Report {
  id: string;
  threatType: string;
  scanDate: string;
  riskLevel: "Low" | "Medium" | "Critical";
  targetName: string;
  size: string;
}

export default function ReportsView() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const mockReports: Report[] = [
    { id: "R-8321", threatType: "Financial Smishing Scam", scanDate: "2026-07-20", riskLevel: "Critical", targetName: "USPS SMS Link Redirection Audit", size: "1.2 MB" },
    { id: "R-8320", threatType: "Lookalike Billing Web Portal", scanDate: "2026-07-20", riskLevel: "Critical", targetName: "http://microsoft-login-verify-account.com", size: "840 KB" },
    { id: "R-8319", threatType: "Corporate Spear-Phishing", scanDate: "2026-07-19", riskLevel: "Critical", targetName: "Invoice Dispute EML Attachment Analysis", size: "2.1 MB" },
    { id: "R-8318", threatType: "Decentralized Seed Phrase Phish", scanDate: "2026-07-18", riskLevel: "Critical", targetName: "MetaMask Upgrade Screen Capture OCR", size: "3.4 MB" },
    { id: "R-8317", threatType: "Safe Corporate Portfolio Audit", scanDate: "2026-07-16", riskLevel: "Low", targetName: "Engineering Team Status Report Scan", size: "620 KB" }
  ];

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      // Simulate browser trigger download
      alert(`Threat report ${id} downloaded successfully.`);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Security Reports</h1>
        <p className="text-text-secondary text-sm">Download signed PDF threat summaries, credential risk indicators, and quarantine records.</p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockReports.map((report) => {
          const isCritical = report.riskLevel === "Critical";
          return (
            <div
              key={report.id}
              className={`p-6 rounded-2xl glass-card border flex flex-col justify-between h-64 transition-all hover:scale-[1.01] ${
                isCritical ? "border-danger/15 bg-danger/[0.01]" : "border-card-border"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${
                    isCritical ? "bg-danger/10 text-danger border border-danger/15" : "bg-success/10 text-success border border-success/15"
                  }`}>
                    {report.riskLevel} Risk
                  </span>
                  <span className="text-[10px] font-mono text-text-secondary">{report.id}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-text-primary truncate">
                    {report.threatType}
                  </h3>
                  <p className="text-[10px] text-text-secondary truncate">{report.targetName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[10px] text-text-secondary border-t border-card-border/40 pt-3">
                  <div>
                    <span>Scan Date:</span>
                    <strong className="block text-text-primary mt-0.5 font-medium">{report.scanDate}</strong>
                  </div>
                  <div>
                    <span>File Size:</span>
                    <strong className="block text-text-primary mt-0.5 font-medium">{report.size}</strong>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDownload(report.id)}
                disabled={downloadingId === report.id}
                className="w-full mt-6 py-2.5 rounded-xl border border-card-border hover:bg-card-solid hover:text-primary text-text-primary text-xs font-semibold transition-all flex items-center justify-center gap-2 focus:outline-none"
              >
                {downloadingId === report.id ? (
                  <>
                    <div className="h-4.5 w-4.5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" /> Download PDF Report
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
