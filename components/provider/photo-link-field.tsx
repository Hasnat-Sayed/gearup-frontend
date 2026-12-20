"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";

import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { canLoadPhoto } from "@/lib/photos";

export function PhotoLinkField({
  photos,
  onAdd,
}: {
  photos: string[];
  onAdd: (url: string) => void;
}) {
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  async function addLink() {
    const url = link.trim();
    if (!url || isChecking) return;

    if (!URL.canParse(url) || new URL(url).protocol !== "https:") {
      setError("Paste a full link that starts with https://");
      return;
    }
    if (photos.includes(url)) {
      setError("This photo is already added.");
      return;
    }

    setIsChecking(true);
    const isPhoto = await canLoadPhoto(url);
    setIsChecking(false);

    if (!isPhoto) {
      setError("This link doesn't open a photo. Copy the photo's own address.");
      return;
    }
    onAdd(url);
    setLink("");
  }

  return (
    <div className="mt-4 flex items-start gap-2.5">
      <TextField
        label="Or paste a photo link"
        type="url"
        placeholder="https://images.unsplash.com/photo-…"
        className="min-w-0 flex-1"
        value={link}
        error={error}
        onChange={(event) => {
          setLink(event.target.value);
          setError("");
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          // Enter would send the whole gear form.
          event.preventDefault();
          addLink();
        }}
      />
      <Button
        type="button"
        variant="outline"
        className="mt-5.5"
        disabled={!link.trim() || isChecking}
        onClick={addLink}
      >
        {isChecking && <LoaderCircle className="animate-spin" />}
        Add
      </Button>
    </div>
  );
}
