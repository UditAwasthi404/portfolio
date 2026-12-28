"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";

export default function CopyEmail({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={compact ? "icon-btn" : "editorial-link cursor-pointer bg-transparent border-x-0 border-t-0"}
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      {copied ? "Copied" : compact ? "Copy" : "Copy email"}
    </button>
  );
}
