"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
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
      className={compact ? "icon-btn" : "btn"}
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
      {compact ? null : copied ? "Copied" : "Copy email"}
    </button>
  );
}
