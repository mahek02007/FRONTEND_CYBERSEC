"use client";

import React from "react";
import {
  ShieldAlert,
  CheckCircle,
  FileCheck,
  Zap,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

interface OverviewViewProps {
  setCurrentView: (view: string) => void;
}

export default function OverviewView({ setCurrentView }: OverviewViewProps) {
  // Stats cards
  const stats = [
    {
      title: "Total Scans",
      value: "15,842",
      change: "+12.3%",
      isPositive: true,
      desc: "Compared to last week",
      icon: <Activity className="h-5 w-5 text-primary" />,
      bg: "bg-primary/10"
    },
    {
      title: "Threats Detected",
      value: "1,248",
      change: "+4.1%",
      isPositive: false,
      desc: "Urgent threats flagged",
      icon: <ShieldAlert className="h-5 w-5 text-danger" />,
      bg: "bg-danger/10"
    },
    {
      title: "Safe Files",
      value: "14,594",
      change: "+15.2%",
      isPositive: true,
      desc: "Clean emails & attachments",
      icon: <FileCheck className="h-5 w-5 text-success" />,
      bg: "bg-success/10"
    },
    {
      title: "Today's Activity",
      value: "142",
      change: "-2.4%",
      isPositive: false,
      desc: "Active threat scans",
      icon: <Zap className="h-5 w-5 text-warning" />,
      bg: "bg-warning/10"
    }
  ];

  // Weekly scan activity chart data
  const activityData = [
    { name: "Mon", Scans: 120, Threats: 8 },
    { name: "Tue", Scans: 150, Threats: 12 },
    { name: "Wed", Scans: 180, Threats: 24 },
    { name: "Thu", Scans: 140, Threats: 15 },
    { name: "Fri", Scans: 220, Threats: 18 },
    { name: "Sat", Scans: 90, Threats: 4 },
    { name: "Sun", Scans: 110, Threats: 5 }
  ];

  // Threat categories distribution
  const categoryData = [
    { name: "Phishing Links", value: 45 },
    { name: "Malicious EMLs", value: 25 },
    { name: "Smishing SMS", value: 15 },
    { name: "Exploit QR Codes", value: 15 }
  ];

  // Risk levels distribution
  const riskData = [
    { name: "Critical (80%+)", value: 120, color: "#EF4444" },
    { name: "High (50-80%)", value: 280, color: "#F59E0B" },
    { name: "Medium (20-50%)", value: 650, color: "#3B82F6" },
    { name: "Safe (<20%)", value: 4210, color: "#10B981" }
  ];

  const PIE_COLORS = ["#2563EB", "#F59E0B", "#10B981", "#EF4444"];

  const scannersList = [
    { id: "email-scanner", label: "Email Scanner", desc: "Scan .eml attachments", status: "Active" },
    { id: "sms-scanner", label: "SMS Scanner", desc: "Filter text messages", status: "Active" },
    { id: "url-scanner", label: "URL Scanner", desc: "Inspect suspicious links", status: "Active" },
    { id: "qr-scanner", label: "QR Scanner", desc: "Decode security QR codes", status: "Active" },
    { id: "screenshot-scanner", label: "Screenshot Analyzer", desc: "Check graphical layouts", status: "Active" }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner / Heading */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-text-primary">Security Dashboard</h1>
          <p className="text-text-secondary text-sm">Welcome back. Here is your enterprise threat status dashboard overview.</p>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-success/15 text-success font-semibold text-xs border border-success/20">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            Shield Protection Active
          </span>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="p-5 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary">{stat.title}</span>
              <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                {stat.icon}
              </div>
            </div>
            <div className="mt-4">
              <div className="font-display font-extrabold text-2xl text-text-primary tracking-tight">{stat.value}</div>
              <div className="flex items-center gap-1 mt-1 text-xs">
                <span className={`font-semibold flex items-center ${stat.isPositive ? "text-success" : "text-danger"}`}>
                  {stat.isPositive ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                  {stat.change}
                </span>
                <span className="text-text-secondary font-medium">{stat.desc}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Scan Volume */}
        <div className="lg:col-span-8 p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-display font-bold text-sm text-text-primary">Weekly Scan Performance</h3>
            <p className="text-[10px] text-text-secondary">Comparing total items checked against threats quarantined.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scansColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="threatsColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.05)" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(30, 41, 59, 0.9)",
                    border: "1px solid rgba(148, 163, 184, 0.2)",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                    fontSize: "12px"
                  }}
                />
                <Area type="monotone" dataKey="Scans" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#scansColor)" />
                <Area type="monotone" dataKey="Threats" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#threatsColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Distribution */}
        <div className="lg:col-span-4 p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-sm text-text-primary">Threat Vectors</h3>
            <p className="text-[10px] text-text-secondary">Distribution of identified security threat categories.</p>
          </div>
          <div className="h-56 w-full flex items-center justify-center relative mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(30, 41, 59, 0.9)",
                    border: "1px solid rgba(148, 163, 184, 0.2)",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                    fontSize: "12px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <div className="text-xs text-text-secondary font-medium">Flagged</div>
              <div className="text-xl font-extrabold text-text-primary mt-0.5">1,248</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PIE_COLORS[index] }} />
                <span className="text-text-secondary truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Risk Distribution and Scanners Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Level Volume distribution */}
        <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-display font-bold text-sm text-text-primary">Risk Factor Distribution</h3>
            <p className="text-[10px] text-text-secondary">Comparing absolute scan volumes grouped by safety threshold.</p>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.05)" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(30, 41, 59, 0.9)",
                    border: "1px solid rgba(148, 163, 184, 0.2)",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                    fontSize: "12px"
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Scan Quick Launch Directory */}
        <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-card-border flex flex-col justify-between">
          <div className="mb-4 flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-text-primary">Advisor Core Modules</h3>
              <p className="text-[10px] text-text-secondary">Deploy analysis modules directly to check threat elements.</p>
            </div>
          </div>
          <div className="space-y-3.5">
            {scannersList.map((scanner, i) => (
              <div
                key={scanner.id}
                className="flex items-center justify-between p-3 rounded-xl bg-background/40 border border-card-border/80 hover:bg-card-solid/40 transition-colors cursor-pointer group"
                onClick={() => setCurrentView(scanner.id)}
              >
                <div>
                  <h4 className="text-xs font-semibold text-text-primary group-hover:text-primary transition-colors">
                    {scanner.label}
                  </h4>
                  <p className="text-[10px] text-text-secondary mt-0.5">{scanner.desc}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span className="text-[10px] font-mono text-text-secondary">{scanner.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
