"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton({
  logoutLabel,
  submittingLabel,
  redirectTo,
}: {
  logoutLabel: string;
  submittingLabel: string;
  redirectTo: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push(redirectTo);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] disabled:opacity-60"
    >
      {loading ? submittingLabel : logoutLabel}
    </button>
  );
}
