"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, EyeOff, Tag, Tags } from "lucide-react";
import { AxiosError } from "axios";
import { loginUser, registerUser } from "@/services/auth.api";
import { useAuthStore } from "@/stores/auth.store";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register";

function extractErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const data = err.response?.data as
      | { message?: string | string[] }
      | undefined;
    if (Array.isArray(data?.message)) {
      return data.message[0] ?? "Request failed";
    }
    if (typeof data?.message === "string") {
      return data.message;
    }
    if (!err.response) {
      return "Cannot reach backend API. Make sure the server is running.";
    }
  }
  return "Authentication failed. Please try again.";
}

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect") || ROUTES.HOME;
  const initialMode: AuthMode =
    searchParams.get("mode") === "register" ? "register" : "login";
  const goBack = useAppBack(ROUTES.HOME);
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (res) => {
      setSession(res.user, res.accessToken, res.refreshToken);
      void queryClient.invalidateQueries();
      router.replace(redirectPath);
    },
    onError: (err) => {
      setErrorMsg(extractErrorMessage(err));
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (res) => {
      setSession(res.user, res.accessToken, res.refreshToken);
      void queryClient.invalidateQueries();
      router.replace(redirectPath);
    },
    onError: (err) => {
      setErrorMsg(extractErrorMessage(err));
    },
  });

  const isPending = loginMutation.isPending || registerMutation.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === "register" && name.trim().length < 2) {
      setErrorMsg("Name must be at least 2 characters.");
      return;
    }
    if (!email.trim()) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (password.length < 8 && mode === "register") {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }

    if (mode === "login") {
      loginMutation.mutate({ email: email.trim(), password });
    } else {
      registerMutation.mutate({
        name: name.trim(),
        email: email.trim(),
        password,
      });
    }
  };

  return (
    <>
      <div className="md:hidden">
        <div className="flex min-h-screen flex-col pb-24">
          <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goBack}
              className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-base font-extrabold text-slate-900">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h1>
          </header>

          <div className="px-4 pt-6">
            <div className="mb-5 flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5935D5] text-white shadow-sm">
                <Tag size={22} />
              </div>
              <h2 className="mt-3 text-lg font-extrabold text-slate-900">
                Welcome to Buy Me
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Sync your wishlist, set BDT price alerts, and track deals across
                Bangladesh stores.
              </p>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMsg(null);
                }}
                className={cn(
                  "rounded-lg py-2 text-xs font-bold transition",
                  mode === "login"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                )}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMsg(null);
                }}
                className={cn(
                  "rounded-lg py-2 text-xs font-bold transition",
                  mode === "register"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                )}
              >
                Create Account
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
            >
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="mb-1 block text-[11px] font-semibold text-slate-600"
                  >
                    Full Name
                  </label>
                  <Input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tanvir Ahmed"
                    required
                    className="h-10 rounded-lg border-slate-200 text-sm"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1 block text-[11px] font-semibold text-slate-600"
                >
                  Email Address
                </label>
                <Input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="h-10 rounded-lg border-slate-200 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1 block text-[11px] font-semibold text-slate-600"
                >
                  Password
                </label>
                <Input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "register" ? "Min. 8 characters" : "••••••••"
                  }
                  required
                  className="h-10 rounded-lg border-slate-200 text-sm"
                />
              </div>

              {errorMsg && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {errorMsg}
                </div>
              )}

              <Button
                type="submit"
                disabled={isPending}
                className="h-10 w-full rounded-lg bg-[#5B21B6] text-xs font-semibold text-white hover:bg-[#4C1D95]"
              >
                {isPending
                  ? "Please wait..."
                  : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="hidden min-h-[1024px] w-full flex-col items-center justify-center px-4 py-12 md:flex">
        <section className="flex w-full max-w-md flex-col gap-6 rounded-[16px] border border-[#E2E8F0] bg-white p-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-2.5"
              aria-label="BUY ME home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#532CD8] text-white">
                <Tags className="h-5 w-5" />
              </span>
              <span className="text-[20px] leading-7 font-semibold tracking-[-0.2px] text-[#172033]">
                BUY ME
              </span>
            </Link>

            <h1 className="mt-2 text-[24px] leading-8 font-semibold tracking-[-0.3px] text-[#172033]">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-[14px] leading-5 text-[#475569]">
              {mode === "login"
                ? "Sign in to manage your wishlist and price alerts."
                : "Create an account to manage your wishlist and price alerts."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "register" && (
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#172033]">
                  Full name
                </span>
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tanvir Ahmed"
                  required
                  className="h-[42px] rounded-[8px] border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[14px] leading-5 text-[#172033] placeholder:text-[#64748B] focus:border-[#532CD8] focus-visible:ring-2 focus-visible:ring-[#532CD8] focus:outline-none"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#172033]">
                Email address
              </span>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="h-[42px] rounded-[8px] border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[14px] leading-5 text-[#172033] placeholder:text-[#64748B] focus:border-[#532CD8] focus-visible:ring-2 focus-visible:ring-[#532CD8] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#172033]">
                Password
              </span>
              <span className="relative flex items-center">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "register" ? "Min. 8 characters" : "Enter your password"
                  }
                  required
                  className="h-[42px] rounded-[8px] border-[#E2E8F0] bg-white px-3.5 py-2.5 pr-10 text-[14px] leading-5 text-[#172033] placeholder:text-[#64748B] focus:border-[#532CD8] focus-visible:ring-2 focus-visible:ring-[#532CD8] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-3 text-[#64748B] hover:text-[#172033]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </span>
            </label>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-[8px] border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] leading-4 font-medium text-rose-700"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-[12px] leading-4 text-[#172033]">
                <input type="checkbox" className="design-checkbox" />
                <span>Remember me</span>
              </label>
              {mode === "login" && (
                <a
                  href="#forgot-password"
                  className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#532CD8] hover:underline"
                >
                  Forgot password?
                </a>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-[8px] bg-[#532CD8] py-2.5 text-[14px] leading-5 font-medium text-white transition-colors hover:bg-[#6C4CF1] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending
                ? "Please wait..."
                : mode === "login"
                  ? "Login"
                  : "Create account"}
            </button>
          </form>

          <div className="relative flex h-4 items-center justify-center">
            <span className="w-full border-t border-[#E2E8F0]" />
            <span className="shrink-0 bg-white px-3 text-[12px] leading-4 text-[#64748B]">
              or
            </span>
            <span className="w-full border-t border-[#E2E8F0]" />
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white py-2.5 text-[14px] leading-5 font-medium text-[#172033] hover:bg-[#F8FAFC]"
          >
            <span className="h-4 w-4" aria-hidden="true" />
            <span>Continue with Google</span>
          </button>

          <p className="text-center text-[12px] leading-4 text-[#475569]">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <a
                  href="#register"
                  onClick={(event) => {
                    event.preventDefault();
                    setMode("register");
                    setErrorMsg(null);
                  }}
                  className="font-medium text-[#532CD8] hover:underline"
                >
                  Create account
                </a>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setErrorMsg(null);
                  }}
                  className="font-medium text-[#532CD8] hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </section>
      </div>
    </>
  );
}
