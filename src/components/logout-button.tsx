"use client";

import { useTransition } from "react";

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/";
    });
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-full border border-neutral-200 px-4 py-2 text-sm transition hover:border-neutral-400"
      disabled={isPending}
    >
      {isPending ? "Signing out..." : "Logout"}
    </button>
  );
}

