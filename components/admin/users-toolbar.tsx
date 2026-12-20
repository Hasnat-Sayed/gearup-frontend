"use client";

import { useCallback, useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";

import { ROLE_LABELS } from "@/components/layout/nav-config";
import { SearchInput } from "@/components/shared/search-input";
import { NativeSelect } from "@/components/ui/native-select";
import { useSearchText } from "@/lib/use-search-text";
import { getUsersHref, type UserFilters } from "@/lib/user-filters";
import { USER_STATUS } from "@/lib/user-status";

export function UsersToolbar({
  filters: urlFilters,
  skeleton,
  children,
}: {
  filters: UserFilters;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();
  const [filters, setFilters] = useOptimistic(urlFilters);

  const updateFilters = useCallback(
    (changes: Partial<UserFilters>, history: "push" | "replace" = "push") => {
      const newFilters = { ...filters, ...changes, page: 1 };

      startLoading(() => {
        setFilters(newFilters);
        router[history](getUsersHref(newFilters), { scroll: false });
      });
    },
    [filters, router, setFilters],
  );

  const { text, setText, newSearch } = useSearchText(
    filters.search,
    useCallback(
      (search) => updateFilters({ search }, "replace"),
      [updateFilters],
    ),
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 sm:flex">
        <SearchInput
          label="Search name or email"
          text={text}
          onTextChange={setText}
          isLoading={isLoading}
          className="col-span-2 sm:flex-1 lg:max-w-sm"
        />
        <NativeSelect
          aria-label="Role"
          value={filters.role}
          onChange={({ target }) =>
            updateFilters({
              search: newSearch,
              role: target.value as UserFilters["role"],
            })
          }
          wrapperClassName="sm:w-40"
        >
          <option value="">All roles</option>
          {Object.entries(ROLE_LABELS).map(([role, label]) => (
            <option key={role} value={role}>
              {label}
            </option>
          ))}
        </NativeSelect>
        <NativeSelect
          aria-label="Status"
          value={filters.status}
          onChange={({ target }) =>
            updateFilters({
              search: newSearch,
              status: target.value as UserFilters["status"],
            })
          }
          wrapperClassName="sm:w-40"
        >
          <option value="">Any status</option>
          {Object.entries(USER_STATUS).map(([status, { label }]) => (
            <option key={status} value={status}>
              {label}
            </option>
          ))}
        </NativeSelect>
      </div>
      {isLoading ? skeleton : children}
    </>
  );
}
