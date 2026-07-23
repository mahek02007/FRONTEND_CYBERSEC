"use client";

import React, { useState } from "react";
import { History, Search, Filter, AlertTriangle, ShieldCheck, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface ScanRecord {
  id: string;
  date: string;
  type: string;
  target: string;
  score: number;
  status: "Safe" | "Threat" | "Suspicious";
}

export default function HistoryView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const mockHistory: ScanRecord[] = [
    { id: "S-9421", date: "2026-07-20 19:12", type: "Email Scanner", target: "Invoice dispute header (.eml)", score: 92, status: "Threat" },
    { id: "S-9420", date: "2026-07-20 18:45", type: "URL Scanner", target: "https://github.com/security", score: 4, status: "Safe" },
    { id: "S-9419", date: "2026-07-20 17:30", type: "SMS Scanner", target: "USPS delivery parcel alert text", score: 85, status: "Threat" },
    { id: "S-9418", date: "2026-07-20 14:15", type: "QR Scanner", target: "Restaurant table order QR", score: 2, status: "Safe" },
    { id: "S-9417", date: "2026-07-20 11:02", type: "Screenshot Analyzer", target: "MetaMask upgrade panel capture", score: 98, status: "Threat" },
    { id: "S-9416", date: "2026-07-19 22:50", type: "URL Scanner", target: "http://microsoft-login-verify-account.com", score: 78, status: "Threat" },
    { id: "S-9415", date: "2026-07-19 16:30", type: "Email Scanner", target: "Amazon shipping invoice copy", score: 18, status: "Safe" },
    { id: "S-9414", date: "2026-07-19 12:00", type: "SMS Scanner", target: "Chase bank debit alert verify code", score: 90, status: "Threat" },
    { id: "S-9413", date: "2026-07-19 09:15", type: "Screenshot Analyzer", target: "Admin profile status snapshot", score: 1, status: "Safe" },
    { id: "S-9412", date: "2026-07-18 15:40", type: "URL Scanner", target: "https://google.com", score: 0, status: "Safe" }
  ];

  // Filtering logic
  const filteredHistory = mockHistory.filter((item) => {
    const matchesSearch = item.target.toLowerCase().includes(searchTerm.toLowerCase()) || item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || item.type === typeFilter;
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredHistory.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">Scan History</h1>
        <p className="text-text-secondary text-sm">Review historic communication audits, risk scores, and quarantine reports.</p>
      </div>

      {/* Control Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl glass-card border border-card-border">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search by Target or Scan ID..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-background/50 border border-card-border rounded-xl pl-11 pr-4 py-2.5 text-xs focus:outline-none focus:border-primary/50 text-text-primary"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-text-secondary" />
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-background/50 border border-card-border rounded-xl px-3 py-2 text-xs text-text-primary focus:outline-none"
            >
              <option value="All">All Types</option>
              <option value="Email Scanner">Email</option>
              <option value="SMS Scanner">SMS</option>
              <option value="URL Scanner">URL</option>
              <option value="QR Scanner">QR</option>
              <option value="Screenshot Analyzer">Screenshot</option>
            </select>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-background/50 border border-card-border rounded-xl px-3 py-2 text-xs text-text-primary focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Safe">Safe</option>
              <option value="Threat">Threat</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-2xl glass-card border border-card-border overflow-hidden shadow-lg">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-card-border bg-black/[0.05] text-[10px] uppercase font-mono font-medium text-text-secondary tracking-wider">
                <th className="px-6 py-4">Scan ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Scan Type</th>
                <th className="px-6 py-4">Audit Target</th>
                <th className="px-6 py-4 text-center">Risk Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border/40 text-xs">
              {currentItems.length > 0 ? (
                currentItems.map((item, i) => (
                  <tr key={i} className="hover:bg-card-solid/25 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-text-primary">{item.id}</td>
                    <td className="px-6 py-4 text-text-secondary whitespace-nowrap">{item.date}</td>
                    <td className="px-6 py-4 text-text-primary font-medium">{item.type}</td>
                    <td className="px-6 py-4 text-text-secondary max-w-xs truncate">{item.target}</td>
                    <td className="px-6 py-4 text-center font-mono font-bold">
                      <span className={item.score > 75 ? "text-danger" : item.score > 20 ? "text-warning" : "text-success"}>
                        {item.score}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-semibold border ${
                        item.status === "Safe"
                          ? "bg-success/10 border-success/20 text-success"
                          : "bg-danger/10 border-danger/20 text-danger"
                      }`}>
                        {item.status === "Safe" ? <ShieldCheck className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 rounded-lg border border-card-border hover:bg-card-solid hover:text-primary text-text-secondary transition-all focus:outline-none">
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-text-secondary font-medium">
                    No scan records match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-card-border bg-black/[0.03] text-xs">
            <span className="text-text-secondary font-medium">
              Showing <strong className="text-text-primary">{indexOfFirstItem + 1}</strong> to <strong className="text-text-primary">{Math.min(indexOfLastItem, filteredHistory.length)}</strong> of <strong className="text-text-primary">{filteredHistory.length}</strong> items
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-xl border border-card-border hover:bg-card-solid text-text-secondary transition-all disabled:opacity-40 focus:outline-none"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-text-primary font-bold">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-xl border border-card-border hover:bg-card-solid text-text-secondary transition-all disabled:opacity-40 focus:outline-none"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
