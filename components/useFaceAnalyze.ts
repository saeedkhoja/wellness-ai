"use client";
import { useState, useCallback } from "react";

export type AnalyzeStatus = "idle" | "loading" | "done" | "error";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnalyzeResult = Record<string, any>;

export function openUpload() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("wellness:open-upload"));
  }
}

export function useFaceAnalyze() {
  const [status, setStatus]   = useState<AnalyzeStatus>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult]   = useState<AnalyzeResult | null>(null);
  const [error, setError]     = useState("");

  const process = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { setError("Please upload a JPG, PNG or WEBP image."); setStatus("error"); return; }
    if (file.size > 10_000_000) { setError("Image must be under 10 MB."); setStatus("error"); return; }

    const url = URL.createObjectURL(file);
    setPreview(url);
    setStatus("loading");
    setResult(null);
    setError("");

    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`);
      setResult(data);
      setStatus("done");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Analysis failed. Please try again.");
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setPreview(prev => { if (prev) URL.revokeObjectURL(prev); return null; });
    setStatus("idle");
    setResult(null);
    setError("");
  }, []);

  return { status, preview, result, error, process, reset };
}
