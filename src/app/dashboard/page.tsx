"use client";

import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Navbar from "@/components/dashboard/Navbar";
import OverviewView from "@/components/dashboard/OverviewView";
import EmailScannerView from "@/components/dashboard/EmailScannerView";
import SmsScannerView from "@/components/dashboard/SmsScannerView";
import UrlScannerView from "@/components/dashboard/UrlScannerView";
import QrScannerView from "@/components/dashboard/QrScannerView";
import ScreenshotScannerView from "@/components/dashboard/ScreenshotScannerView";
import AssistantView from "@/components/dashboard/AssistantView";
import HistoryView from "@/components/dashboard/HistoryView";
import ReportsView from "@/components/dashboard/ReportsView";
import SettingsView from "@/components/dashboard/SettingsView";
import { AnimatePresence, motion } from "framer-motion";

export default function Dashboard() {
  const [currentView, setCurrentView] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (currentView) {
      case "overview":
        return <OverviewView setCurrentView={setCurrentView} />;
      case "email-scanner":
        return <EmailScannerView />;
      case "sms-scanner":
        return <SmsScannerView />;
      case "url-scanner":
        return <UrlScannerView />;
      case "qr-scanner":
        return <QrScannerView />;
      case "screenshot-scanner":
        return <ScreenshotScannerView />;
      case "history":
        return <HistoryView />;
      case "reports":
        return <ReportsView />;
      case "assistant":
        return <AssistantView />;
      case "settings":
        return <SettingsView />;
      default:
        return <OverviewView setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Sidebar Navigation */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Ambient background glows specific to the dashboard layout */}
        <div className="ambient-glow top-[10%] right-[-5%] scale-75" />
        <div className="ambient-glow-success bottom-[-10%] left-[10%] scale-75" />

        {/* Top Navbar */}
        <Navbar
          onMenuToggle={() => setSidebarOpen(true)}
          setCurrentView={setCurrentView}
        />

        {/* Dynamic View Display Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 no-scrollbar relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
