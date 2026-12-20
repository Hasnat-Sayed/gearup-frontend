import { LoaderCircle, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchInput({
  label,
  text,
  onTextChange,
  isLoading,
  className,
}: {
  label: string;
  text: string;
  onTextChange: (text: string) => void;
  isLoading: boolean;
  className?: string;
}) {
  const Icon = isLoading ? LoaderCircle : Search;

  return (
    <div role="search" className={cn("relative", className)}>
      <Icon
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground",
          isLoading && "animate-spin",
        )}
      />
      <Input
        type="search"
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        maxLength={100}
        aria-label={label}
        placeholder={label}
        className="pl-9"
      />
    </div>
  );
}
