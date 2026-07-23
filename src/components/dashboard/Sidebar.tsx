"use client";

import React from "react";
import { useTheme } from "../../app/theme-context";
import {
  Shield,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Globe,
  QrCode,
  Image as ImageIcon,
  History,
  FileText,
  Bot,
  Settings,
  LogOut,
  X,
  Menu
} from "lucide-react";
import Link from "next/link";

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ currentView, setCurrentView, isOpen, setIsOpen }: SidebarProps) {
  const { theme } = useTheme();

  const menuItems = [
    { id: "overview", label: "Dashboard", icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
    { id: "email-scanner", label: "Email Scanner", icon: <Mail className="h-4.5 w-4.5" /> },
    { id: "sms-scanner", label: "SMS Scanner", icon: <MessageSquare className="h-4.5 w-4.5" /> },
    { id: "url-scanner", label: "URL Scanner", icon: <Globe className="h-4.5 w-4.5" /> },
    { id: "qr-scanner", label: "QR Scanner", icon: <QrCode className="h-4.5 w-4.5" /> },
    { id: "screenshot-scanner", label: "Screenshot Scanner", icon: <ImageIcon className="h-4.5 w-4.5" /> },
    { id: "history", label: "Scan History", icon: <History className="h-4.5 w-4.5" /> },
    { id: "reports", label: "Reports", icon: <FileText className="h-4.5 w-4.5" /> },
    { id: "assistant", label: "Cyber Tips & AI", icon: <Bot className="h-4.5 w-4.5" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4.5 w-4.5" /> }
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-card-border bg-card/90 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-card-border">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-text-primary">
              CyberSafe AI
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-1.5 text-text-secondary hover:bg-card-solid lg:hidden focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setIsOpen(false); // Close sidebar on mobile
                }}
                className={`flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "text-text-secondary hover:bg-card-solid/65 hover:text-text-primary"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout / User Info footer */}
        <div className="border-t border-card-border p-4 bg-black/[0.04]">
          <div className="flex items-center justify-between rounded-xl p-2.5 hover:bg-card-solid/50 transition-colors">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-display font-semibold text-primary text-sm">
                AD
              </div>
              <div className="text-left overflow-hidden">
                <div className="truncate text-xs font-semibold text-text-primary">Admin User</div>
                <div className="truncate text-[10px] text-text-secondary">admin@cybersafe.ai</div>
              </div>
            </div>
            <Link
              href="/login"
              className="rounded-lg p-1.5 text-text-secondary hover:bg-danger/10 hover:text-danger transition-colors focus:outline-none"
              title="Logout"
            >
              <LogOut className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
