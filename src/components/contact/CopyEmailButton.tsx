"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-serif text-2xl tracking-[-0.015em] text-[#18181B] transition-colors hover:text-[#A8543B] sm:text-3xl"
      >
        {email}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        data-testid="copy-email-button"
        aria-label={`Copy ${email} to clipboard`}
        className="inline-flex items-center gap-1.5 border border-[#E6E3DC] bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[#18181B] transition-colors hover:border-[#18181B]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#A8543B]" strokeWidth={1.5} />
            <span className="text-[#A8543B]">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Copy</span>
          </>
        )}
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </div>
  );
}
