"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../theme-context";
import { Shield, Eye, EyeOff, Mail, Lock, User, ArrowLeft, Terminal } from "lucide-react";

export default function SignupPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!agreeTerms) {
      setError("You must agree to the Terms of Service.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 1200);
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
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
                CyberSafe AI
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary mb-2">Create Account</h2>
            <p className="text-text-secondary text-sm mb-6">
              Protect your business and communication vectors now.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-danger/10 border border-danger/20 text-xs text-danger font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="name">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-secondary" />
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-background/50 border border-card-border rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-text-primary"
                    required
                  />
                </div>
              </div>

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

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4.5 w-4.5 text-text-secondary" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create secure password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-background/50 border border-card-border rounded-xl pl-11 pr-11 py-2.5 text-sm focus:outline-none focus:border-primary/50 text-text-primary"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-text-secondary hover:text-text-primary focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-start gap-2 cursor-pointer select-none text-xs text-text-secondary leading-normal">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="h-4 w-4 rounded border-card-border bg-background text-primary focus:ring-primary/20 accent-primary mt-0.5"
                    required
                  />
                  <span>
                    I agree to the{" "}
                    <a href="#" className="text-primary hover:text-blue-400 font-semibold">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-primary hover:text-blue-400 font-semibold">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-2 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            <div className="relative flex items-center justify-center my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-card-border"></div>
              </div>
              <span className="relative px-3 bg-card-solid text-xs text-text-secondary">
                Or continue with
              </span>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-2.5 rounded-xl border border-card-border bg-background/20 hover:bg-card-solid/40 text-text-primary text-sm font-semibold transition-all flex items-center justify-center gap-2.5"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign up with Google
            </button>
          </div>

          <p className="text-center text-xs text-text-secondary">
            Already have an account?{" "}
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
              advisor-node-02.sys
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
                Secure Account Setup
              </h3>
              <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed">
                Unlock autonomous AI scanners, downloadable reports, secure history logs, and the safety chatbot advisor.
              </p>
            </div>

            {/* Terminal output mock */}
            <div className="p-4 rounded-xl bg-background/80 border border-card-border font-mono text-[10px] text-text-secondary space-y-1.5 shadow-inner">
              <div className="flex items-center gap-1.5 text-primary">
                <Terminal className="h-3.5 w-3.5" /> ACCOUNT INITIALIZATION
              </div>
              <div className="text-emerald-500">▶ generating_keypair: SUCCESS</div>
              <div>▶ entropy_source: dev_urandom</div>
              <div>▶ algorithm: ed25519</div>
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
