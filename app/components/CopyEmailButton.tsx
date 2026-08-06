"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = status === "copied" ? "Email copied" : status === "error" ? "Copy failed" : "Copy email";

  return (
    <div className="copy-email">
      <button type="button" onClick={copyEmail}>
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? "Email address copied to clipboard." : null}
        {status === "error" ? "Could not copy the email address. Use the email link instead." : null}
      </span>
    </div>
  );
}
