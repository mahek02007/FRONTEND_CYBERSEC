"use client";

import React, { useState } from "react";
import { useTheme } from "../../app/theme-context";
import { Search, Bell, Sun, Moon, Menu, ChevronDown, User, ShieldAlert, LogOut, Check } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onMenuToggle: () => void;
  setCurrentView: (view: string) => void;
}

export default function Navbar({ onMenuToggle, setCurrentView }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "Critical Email Threat Blocked",
      desc: "Phishing mail spoofing 'billing@microsoft.com' blocked.",
      time: "2 mins ago",
      read: false,
      critical: true
    },
    {
      id: 2,
      title: "URL Scan Safe Verified",
      desc: "Domain 'paypal-security-update.com' parsed with 92% threat risk.",
      time: "1 hour ago",
      read: false,
      critical: true
    },
    {
      id: 3,
      title: "System Update Complete",
      desc: "Threat intelligence database updated to v4.2.0.",
      time: "5 hours ago",
      read: true,
      critical: false
    }
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-card-border bg-card/80 backdrop-blur-md px-6">
      {/* Left side: Hamburger for mobile, Search bar for desktop */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className="rounded-lg p-2 text-text-secondary hover:bg-card-solid lg:hidden focus:outline-none"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Bar */}
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search scans, threats, reports, settings..."
            className="w-full bg-background/50 border border-card-border rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-primary/50 text-text-primary"
          />
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-lg border border-card-border hover:bg-card-solid/50 text-text-secondary transition-all focus:outline-none"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications Button & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2.5 rounded-lg border border-card-border hover:bg-card-solid/50 text-text-secondary transition-all relative focus:outline-none"
            aria-label="View notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger animate-ping" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-80 rounded-2xl glass-card border border-card-border p-4 shadow-xl z-20"
                >
                  <div className="flex items-center justify-between border-b border-card-border pb-3 mb-3">
                    <span className="font-semibold text-xs text-text-primary">Notifications</span>
                    <button className="text-[10px] text-primary hover:text-blue-400 font-semibold focus:outline-none">
                      Mark all read
                    </button>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                          notif.read
                            ? "bg-background/20 border-transparent"
                            : "bg-primary/5 border-primary/10"
                        }`}
                      >
                        {notif.critical ? (
                          <ShieldAlert className="h-4 w-4 text-danger flex-shrink-0 mt-0.5" />
                        ) : (
                          <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="text-xs font-semibold text-text-primary leading-tight">
                            {notif.title}
                          </div>
                          <p className="text-[10px] text-text-secondary mt-0.5 leading-relaxed">
                            {notif.desc}
                          </p>
                          <span className="text-[9px] text-text-secondary mt-1 block">
                            {notif.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-card-border hover:bg-card-solid/50 text-text-primary transition-all focus:outline-none"
          >
            <div className="h-7 w-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center font-display font-bold text-primary text-xs">
              AD
            </div>
            <span className="text-xs font-semibold hidden sm:inline-block">Admin</span>
            <ChevronDown className="h-3 w-3 text-text-secondary" />
          </button>

          <AnimatePresence>
            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 rounded-2xl glass-card border border-card-border p-2 shadow-xl z-20"
                >
                  <button
                    onClick={() => {
                      setCurrentView("settings");
                      setShowProfileMenu(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs text-text-secondary hover:bg-card-solid hover:text-text-primary transition-colors text-left"
                  >
                    <User className="h-4 w-4" /> My Profile
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView("settings");
                      setShowProfileMenu(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs text-text-secondary hover:bg-card-solid hover:text-text-primary transition-colors text-left"
                  >
                    <User className="h-4 w-4" /> Account Settings
                  </button>
                  <div className="h-px bg-card-border my-1" />
                  <Link
                    href="/login"
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs text-danger hover:bg-danger/10 transition-colors text-left"
                  >
                    <LogOut className="h-4 w-4" /> Log Out
                  </Link>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
