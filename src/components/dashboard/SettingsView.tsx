"use client";

import React, { useState } from "react";
import { useTheme } from "../../app/theme-context";
import { User, Bell, Shield, Key, Globe, Eye, EyeOff, Save, Loader2 } from "lucide-react";

export default function SettingsView() {
  const { theme, toggleTheme } = useTheme();
  const [profileName, setProfileName] = useState("Admin User");
  const [profileEmail, setProfileEmail] = useState("admin@cybersafe.ai");
  const [language, setLanguage] = useState("English (US)");
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [threatAlerts, setThreatAlerts] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    setTimeout(() => {
      setSaving(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fadeIn">
      {/* Heading */}
      <div>
        <h1 className="font-display font-bold text-2xl text-text-primary">System Settings</h1>
        <p className="text-text-secondary text-sm">Configure user profiles, notification alerts, language settings, and privacy permissions.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
          <h3 className="font-display font-bold text-sm text-text-primary flex items-center gap-2">
            <User className="h-4.5 w-4.5 text-primary" /> Profile Settings
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary">Full Name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full bg-background/50 border border-card-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary/50 text-text-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary">Email Address</label>
              <input
                type="email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className="w-full bg-background/50 border border-card-border rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary/50 text-text-primary"
              />
            </div>
          </div>
        </div>

        {/* System Preferences Card */}
        <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
          <h3 className="font-display font-bold text-sm text-text-primary flex items-center gap-2">
            <Globe className="h-4.5 w-4.5 text-primary" /> System Preferences
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Theme Select Mock */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-text-secondary block">Display Theme Mode</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { if (theme !== "dark") toggleTheme(); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    theme === "dark"
                      ? "bg-primary border-primary text-white"
                      : "border-card-border text-text-secondary hover:bg-card-solid"
                  }`}
                >
                  Dark Mode
                </button>
                <button
                  type="button"
                  onClick={() => { if (theme !== "light") toggleTheme(); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    theme === "light"
                      ? "bg-primary border-primary text-white"
                      : "border-card-border text-text-secondary hover:bg-card-solid"
                  }`}
                >
                  Light Mode
                </button>
              </div>
            </div>

            {/* Language Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary">System Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-background/50 border border-card-border rounded-xl px-3 py-2.5 text-xs text-text-primary focus:outline-none"
              >
                <option value="English (US)">English (US)</option>
                <option value="Spanish (ES)">Spanish (ES)</option>
                <option value="German (DE)">German (DE)</option>
                <option value="French (FR)">French (FR)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications Card */}
        <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
          <h3 className="font-display font-bold text-sm text-text-primary flex items-center gap-2">
            <Bell className="h-4.5 w-4.5 text-primary" /> Security Alert Notifications
          </h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-2 hover:bg-card-solid/25 rounded-xl cursor-pointer select-none">
              <div>
                <span className="text-xs font-semibold text-text-primary block">Real-time Threat Push Notifications</span>
                <span className="text-[10px] text-text-secondary block">Alert immediately when critical link scams are blocked.</span>
              </div>
              <input
                type="checkbox"
                checked={pushNotif}
                onChange={(e) => setPushNotif(e.target.checked)}
                className="h-4 w-4 rounded text-primary focus:ring-primary/20 accent-primary"
              />
            </label>
            <label className="flex items-center justify-between p-2 hover:bg-card-solid/25 rounded-xl cursor-pointer select-none">
              <div>
                <span className="text-xs font-semibold text-text-primary block">Weekly Digest Email Report</span>
                <span className="text-[10px] text-text-secondary block">Send consolidated safety scores to admin email address.</span>
              </div>
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
                className="h-4 w-4 rounded text-primary focus:ring-primary/20 accent-primary"
              />
            </label>
          </div>
        </div>

        {/* Privacy Card */}
        <div className="p-6 rounded-2xl glass-card border border-card-border space-y-4">
          <h3 className="font-display font-bold text-sm text-text-primary flex items-center gap-2">
            <Shield className="h-4.5 w-4.5 text-primary" /> Privacy & Quarantine Data
          </h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-2 hover:bg-card-solid/25 rounded-xl cursor-pointer select-none">
              <div>
                <span className="text-xs font-semibold text-text-primary block">Anonymous threat intelligence metadata sharing</span>
                <span className="text-[10px] text-text-secondary block">Share anonymous heuristic threat markers with community core feeds.</span>
              </div>
              <input
                type="checkbox"
                checked={dataSharing}
                onChange={(e) => setDataSharing(e.target.checked)}
                className="h-4 w-4 rounded text-primary focus:ring-primary/20 accent-primary"
              />
            </label>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3">
          {savedSuccess && (
            <span className="text-xs font-semibold text-success animate-fadeIn">
              ✓ Preferences saved successfully!
            </span>
          )}
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving Changes
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Preferences
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
