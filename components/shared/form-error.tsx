import { CircleAlert } from "lucide-react";

export function FormError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="flex items-center gap-2.5 rounded-lg bg-tint-blush px-3.5 py-3 text-sm text-destructive"
    >
      <CircleAlert className="size-4.5 shrink-0" />
      {message}
    </p>
  );
}
