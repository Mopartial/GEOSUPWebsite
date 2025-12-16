"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";

type MeResponse = { user: { email: string | null; name: string | null } | null };

export default function AdminPage() {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [loadingMe, setLoadingMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");

  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();
  const isAdmin = useMemo(() => {
    if (!adminEmail) return false;
    const email = me?.user?.email?.toLowerCase();
    return email === adminEmail;
  }, [me, adminEmail]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setMe(data))
      .catch(() => setMe({ user: null }))
      .finally(() => setLoadingMe(false));
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const form = event.currentTarget;

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      priceCents: Number(formData.get("priceCents") ?? 0),
      imageUrl: (String(formData.get("imageUrl") ?? "") || uploadedUrl) || undefined,
    };

    startTransition(async () => {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 401 || res.status === 403) {
        setError("You must be the admin to add products.");
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Unable to create product.");
        return;
      }

      setSuccess("Product created!");
      form.reset();
      setUploadedUrl("");
    });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(null);
    setUploading(true);
    setUploadedUrl("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Unable to upload image.");
        return;
      }

      const data = await res.json();
      setUploadedUrl(data.url);
      setSuccess("Image uploaded. You can now save the product.");
    } finally {
      setUploading(false);
    }
  };

  if (!adminEmail) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <p className="mt-2 text-sm text-red-600">
          Admin email not configured. Set NEXT_PUBLIC_ADMIN_EMAIL and ADMIN_EMAIL in .env.
        </p>
      </div>
    );
  }

  if (loadingMe) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-sm text-neutral-600">Checking admin status…</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 space-y-3">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <p className="text-sm text-neutral-600">Access denied for this account.</p>
        <Link
          href="/login"
          className="text-sm font-medium text-rose-600 underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blue-50 text-neutral-900">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Admin
            </p>
            <h1 className="text-3xl font-semibold leading-tight">Add product</h1>
            <p className="text-sm text-neutral-600">
              Signed in as {me?.user?.email ?? "unknown"}.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
          >
            Back to store
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div>
            <label className="block text-sm font-semibold text-neutral-800">
              Name
              <input
                required
                name="name"
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                placeholder="Glass panel"
              />
            </label>
          </div>
          <div>
            <label className="block text-sm font-semibold text-neutral-800">
              Description
              <textarea
                name="description"
                rows={3}
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                placeholder="Specs, dimensions, coating, etc."
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-neutral-800">
              Price (USD cents)
              <input
                required
                name="priceCents"
                type="number"
                min={1}
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                placeholder="19900"
              />
            </label>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-neutral-800">Image</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-neutral-100 file:px-3 file:py-1 file:text-xs"
              />
              <input
                name="imageUrl"
                type="text"
                defaultValue={uploadedUrl}
                placeholder="Or paste image URL"
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs text-neutral-700 focus:border-neutral-400 focus:outline-none"
              />
              {uploadedUrl && (
                <p className="text-xs text-neutral-500 break-all">
                  Saved as <span className="font-mono">{uploadedUrl}</span>
                </p>
              )}
              {uploading && (
                <p className="text-xs text-neutral-500">Uploading image…</p>
              )}
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
          >
            {isPending ? "Saving..." : "Create product"}
          </button>
        </form>
      </div>
    </div>
  );
}

