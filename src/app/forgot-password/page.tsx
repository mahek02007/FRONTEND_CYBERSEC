"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "../theme-context";
import { Shield, Mail, ArrowLeft, Terminal, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please fill in your email address.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-8 cyber-grid overflow-hidden">
      <div className="ambient-glow top-[5%] left-[-15%]" />
      <div className="ambient-glow-success bottom-[5%] right-[-15%]" />

      <div className="w-full max-w-5xl glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl relative z-10 border border-card-border">
        {/* Form Panel */}
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8 bg-background/40">
          <div>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Login
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
                CyberSafe AI
              </span>
            </div>

            {!submitted ? (
              <>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary mb-2">Reset Password</h2>
                <p className="text-text-secondary text-sm mb-6">
                  Enter your email and we'll send you recovery details to reset your password credentials.
                </p>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-danger/10 border border-danger/20 text-xs text-danger font-medium">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-text-secondary" htmlFor="email">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-secondary" />
                      <input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-background/50 border border-card-border rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-text-primary"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-2 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      "Send Recovery Link"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="space-y-6 py-4">
                <div className="h-12 w-12 rounded-xl bg-success/10 border border-success/30 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <h3 className="font-display font-bold text-2xl text-text-primary">Check Your Email</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  We've dispatched recovery credentials and instructions to <strong className="text-text-primary">{email}</strong>. Check your spam box if it doesn't arrive within 2 minutes.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl border border-card-border hover:bg-card-solid/40 text-xs font-semibold text-text-primary transition-all"
                >
                  Resend recovery email
                </button>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-text-secondary">
            Remembered your password?{" "}
            <Link href="/login" className="text-primary hover:text-blue-400 font-semibold">
              Log in
            </Link>
          </p>
        </div>

        {/* Illustration Panel */}
        <div className="hidden lg:col-span-6 bg-gradient-to-br from-primary/10 via-card-solid to-indigo-500/10 p-12 lg:flex flex-col justify-between border-l border-card-border relative">
          <div className="absolute inset-0 bg-primary/[0.02] backdrop-blur-[1px] pointer-events-none" />
          
          <div className="text-right">
            <span className="text-xs font-mono text-text-secondary select-none">
              advisor-node-03.sys
            </span>
          </div>

          <div className="space-y-6 relative z-10">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <div className="h-24 w-24 rounded-3xl bg-primary/10 border-2 border-primary flex items-center justify-center relative">
                  <Shield className="h-12 w-12 text-primary" />
                </div>
              </div>
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-display font-bold text-xl text-text-primary">
                Credential Restoration
              </h3>
              <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed">
                Verification codes are signed cryptographically and automatically expire after 10 minutes to protect credential integrity.
              </p>
            </div>

            {/* Terminal output mock */}
            <div className="p-4 rounded-xl bg-background/80 border border-card-border font-mono text-[10px] text-text-secondary space-y-1.5 shadow-inner">
              <div className="flex items-center gap-1.5 text-primary">
                <Terminal className="h-3.5 w-3.5" /> RECOVERY CONTROLLER
              </div>
              <div className="text-emerald-500">▶ token_generated: OK</div>
              <div>▶ expires_in: 600s</div>
              <div>▶ signature: hs256_sec_rest</div>
              <div className="animate-pulse">_</div>
            </div>
          </div>

          <div className="text-center text-[10px] text-text-secondary">
            Encryption Status: AES-256 Enabled
          </div>
        </div>
      </div>
    </div>
  );
}
