"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export function ReviewComment({ comment }: { comment: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [isCut, setIsCut] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const element = text.current;
    if (!element || isOpen) return;

    const observer = new ResizeObserver(() =>
      setIsCut(element.scrollHeight > element.clientHeight),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isOpen]);

  return (
    <div className="mt-1 flex items-end gap-3">
      <p
        ref={text}
        className={cn(
          "min-w-0 flex-1 wrap-anywhere whitespace-pre-line",
          !isOpen && "line-clamp-3 lg:line-clamp-1",
        )}
      >
        {comment}
      </p>
      {isCut && (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="-mb-0.5 animated-underline shrink-0 cursor-pointer font-medium"
        >
          {isOpen ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
