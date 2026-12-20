"use client";

import { useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";

import { SearchInput } from "@/components/shared/search-input";
import { getListHref } from "@/lib/list-filters";
import { useSearchText } from "@/lib/use-search-text";

/** A search box that keeps its text in the URL. */
export function SearchBar({
  label,
  search,
  basePath,
  skeleton,
  children,
}: {
  label: string;
  search: string;
  basePath: string;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();
  const { text, setText } = useSearchText(
    search,
    useCallback(
      (newSearch) =>
        startLoading(() =>
          router.replace(getListHref(basePath, { search: newSearch }), {
            scroll: false,
          }),
        ),
      [basePath, router],
    ),
  );

  return (
    <>
      <SearchInput
        label={label}
        text={text}
        onTextChange={setText}
        isLoading={isLoading}
        className="sm:max-w-sm"
      />
      {isLoading ? skeleton : children}
    </>
  );
}
