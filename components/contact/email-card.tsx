"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";

import { IconTile } from "@/components/shared/icon-tile";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/site";

const [name, domain] = CONTACT_EMAIL.split("@");

/** The email address, with a button to copy it. */
export function EmailCard() {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setIsCopied(true);
    } catch {
      toast.error("Couldn't copy it. Select the address and copy it yourself.");
    }
  }

  return (
    <div className="group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-[box-shadow,border-color] duration-400 ease-in-out hover:border-primary/40 hover:shadow-card">
      <IconTile icon={Mail} className="bg-tint-sand" />
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="min-w-0 flex-1 font-semibold wrap-anywhere hover:underline hover:underline-offset-4"
      >
        {/* On narrow phones the address may only break after the @. */}
        {name}@<wbr />
        {domain}
      </a>
      <Button variant="outline" size="sm" onClick={copyEmail}>
        {isCopied ? (
          <Check className="animate-in duration-300 zoom-in-50" />
        ) : (
          <Copy />
        )}
        <span aria-live="polite">{isCopied ? "Copied" : "Copy"}</span>
      </Button>
    </div>
  );
}
