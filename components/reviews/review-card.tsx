import { ReviewComment } from "@/components/reviews/review-comment";
import { StarRating } from "@/components/reviews/star-rating";
import { formatDate, getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/review";

const TINTS = [
  "bg-tint-sky",
  "bg-tint-lilac",
  "bg-tint-sand",
  "bg-tint-sage",
  "bg-tint-blush",
];

export function ReviewCard({ review }: { review: Review }) {
  const { rating, comment, customer, createdAt } = review;

  return (
    <article className="group flex w-full gap-3.5 rounded-2xl border bg-card px-4 py-3.5 lg:py-4.5 transition-[translate,border-color,box-shadow] duration-400 ease-in-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-card motion-reduce:transition-none">
      <span
        aria-hidden="true"
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none",
          getTint(customer.name),
        )}
      >
        {getInitials(customer.name)}
      </span>
      <div className="min-w-0 flex-1 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 lg:flex-nowrap">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 lg:flex-nowrap">
            <h3
              title={customer.name}
              className="font-semibold wrap-anywhere lg:truncate"
            >
              {customer.name}
            </h3>
            <time
              dateTime={createdAt}
              className="shrink-0 text-muted-foreground"
            >
              {formatDate(createdAt)}
            </time>
          </div>
          <StarRating rating={rating} />
        </div>
        {comment ? (
          <ReviewComment comment={comment} />
        ) : (
          <p className="mt-1 text-muted-foreground">
            Left a rating without a comment.
          </p>
        )}
      </div>
    </article>
  );
}

function getTint(name: string) {
  let sum = 0;
  for (const letter of name) sum += letter.charCodeAt(0);
  return TINTS[sum % TINTS.length];
}
