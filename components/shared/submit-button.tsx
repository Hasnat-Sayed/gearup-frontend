import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SubmitButton({
  isPending,
  pendingText,
  children,
  ...props
}: React.ComponentProps<typeof Button> & {
  isPending: boolean;
  pendingText: string;
}) {
  return (
    <Button type="submit" size="lg" aria-busy={isPending} {...props}>
      {isPending && <LoaderCircle className="animate-spin" />}
      {isPending ? pendingText : children}
    </Button>
  );
}
