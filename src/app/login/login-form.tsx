"use client";

import { FormEvent, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Mode = "login" | "register";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const next = searchParams.get("next") ?? "/account";
  const [mode, setMode] = useState<Mode>("login");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const heading = useMemo(
    () => (mode === "login" ? "Welcome back" : "Create an account"),
    [mode],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      name: formData.get("name") ? String(formData.get("name")) : undefined,
    };

    setError(null);

    startTransition(async () => {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Unable to sign in. Please try again.");
        return;
      }

      // Trigger header to re-fetch user data
      window.dispatchEvent(new CustomEvent('userLogin'));
      router.push(next);
    });
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-rose-50 via-white to-blue-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-lg">
        <div className="mb-6 space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
            Geosup
          </p>
          <h1 className="text-2xl font-semibold text-neutral-900">{heading}</h1>
          <p className="text-sm text-neutral-600">
            {mode === "login"
              ? "Sign in to manage projects and collaborate with our team."
              : "Create an account to start shopping and track your orders."}
          </p>
        </div>

        <div className="mb-4 flex gap-2 rounded-full bg-neutral-100 p-1 text-sm">
          <button
            className={`flex-1 rounded-full py-2 font-medium transition ${
              mode === "login" ? "bg-white shadow-sm" : "text-neutral-500"
            }`}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`flex-1 rounded-full py-2 font-medium transition ${
              mode === "register" ? "bg-white shadow-sm" : "text-neutral-500"
            }`}
            onClick={() => setMode("register")}
            type="button"
          >
            Register
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label className="block text-sm font-medium text-neutral-700">
              Name
              <input
                name="name"
                type="text"
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                autoComplete="name"
              />
            </label>
          )}
          <label className="block text-sm font-medium text-neutral-700">
            Email
            <input
              required
              name="email"
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
              autoComplete="email"
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Password
            <input
              required
              name="password"
              type="password"
              minLength={8}
              placeholder="••••••••"
              className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
          >
            {isPending ? "Working..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}


