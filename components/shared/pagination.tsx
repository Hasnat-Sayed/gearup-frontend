import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Page links for any list. Shows nothing if there is only one page. */
export function Pagination({
  page,
  totalPages,
  getHref,
  className,
}: {
  page: number;
  totalPages: number;
  getHref: (page: number) => string;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pages"
      className={cn(
        "flex items-center justify-between gap-3 border-t pt-5",
        className,
      )}
    >
      <p className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </p>

      <ul className="flex items-center gap-1.5">
        <li>
          <StepLink href={page > 1 ? getHref(page - 1) : undefined}>
            Previous
          </StepLink>
        </li>
        {getPageNumbers(page, totalPages).map((number, index) => (
          // Phones only get Previous and Next.
          <li key={index} className="hidden sm:block">
            {number === null ? (
              <span className="px-1.5 text-muted-foreground">…</span>
            ) : (
              <Button
                asChild
                size="icon"
                variant={number === page ? "default" : "ghost"}
              >
                <Link
                  href={getHref(number)}
                  aria-label={`Page ${number}`}
                  aria-current={number === page ? "page" : undefined}
                >
                  {number}
                </Link>
              </Button>
            )}
          </li>
        ))}
        <li>
          <StepLink href={page < totalPages ? getHref(page + 1) : undefined}>
            Next
          </StepLink>
        </li>
      </ul>
    </nav>
  );
}

function StepLink({
  href,
  children,
}: {
  href: string | undefined;
  children: React.ReactNode;
}) {
  if (!href) {
    return (
      <Button variant="outline" disabled>
        {children}
      </Button>
    );
  }
  return (
    <Button asChild variant="outline">
      <Link href={href}>{children}</Link>
    </Button>
  );
}

/** Page 5 of 10 becomes 1 … 4 5 6 … 10. A null is a gap. */
function getPageNumbers(page: number, totalPages: number) {
  const numbers: (number | null)[] = [];

  for (let number = 1; number <= totalPages; number++) {
    const isEdge = number === 1 || number === totalPages;
    if (isEdge || Math.abs(number - page) <= 1) {
      numbers.push(number);
    } else if (numbers.at(-1) !== null) {
      numbers.push(null);
    }
  }
  return numbers;
}
