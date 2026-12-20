export type ListFilters<Status extends string> = {
  status?: Status;
  page: number;
};

type SearchParams = Record<string, string | string[] | undefined>;

// The backend fails on an unknown status, so a wrong one shows everything.
export function parseListFilters<Status extends string>(
  params: SearchParams,
  isStatus: (value: string) => value is Status,
): ListFilters<Status> {
  const status = String(params.status ?? "");

  return {
    status: isStatus(status) ? status : undefined,
    page: parsePage(params.page),
  };
}

export function parsePage(value: string | string[] | undefined) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? Math.min(page, 1000) : 1;
}

export function parseSearch(value: string | string[] | undefined) {
  return String(value ?? "")
    .trim()
    .slice(0, 100);
}

export function getListHref(
  basePath: string,
  {
    search,
    status,
    page = 1,
  }: Partial<ListFilters<string>> & { search?: string },
) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function getStatusTabs(
  basePath: string,
  statuses: Record<string, { label: string }>,
) {
  return [
    { value: "", label: "All", href: basePath },
    ...Object.entries(statuses).map(([status, { label }]) => ({
      value: status,
      label,
      href: getListHref(basePath, { status }),
    })),
  ];
}
