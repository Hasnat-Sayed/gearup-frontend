import "server-only";

import { cookies } from "next/headers";
import { unstable_rethrow } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";
import type { ApiResponse, ApiSuccess } from "@/lib/api/types";

const REQUEST_TIMEOUT = 15_000;

type QueryValue = string | number | boolean | null | undefined;

type ServerFetchOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, QueryValue>;
  headers?: HeadersInit;
  /** Sends the logged-in user's token. These responses are never cached. */
  auth?: boolean;
  /** Caches a public response for this many seconds. */
  revalidate?: number;
  tags?: string[];
};

/** Calls the GearUp backend from the server. Throws an ApiError on failure. */
export async function serverFetch<T>(
  path: string,
  options: ServerFetchOptions = {},
): Promise<ApiSuccess<T>> {
  const { method = "GET", body, query, auth, revalidate, tags } = options;

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (body !== undefined) headers.set("Content-Type", "application/json");
  if (auth) {
    const accessToken = (await cookies()).get("accessToken")?.value;
    if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const canCache = method === "GET" && !auth && revalidate !== undefined;

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      ...(canCache ? { next: { revalidate, tags } } : { cache: "no-store" }),
    });
  } catch (error) {
    // Next.js uses thrown errors internally, so let those pass through.
    unstable_rethrow(error);
    throw ApiError.network();
  }

  const result = await parseJson<T>(response);

  if (!result.success) {
    throw ApiError.fromResponse(response.status, result);
  }
  return result;
}

function buildUrl(path: string, query: Record<string, QueryValue> = {}) {
  const baseUrl = process.env.BACKEND_API_URL;
  if (!baseUrl) {
    throw new Error("BACKEND_API_URL is missing. Add it to .env.local.");
  }

  const url = new URL(`/api${path}`, baseUrl);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  return url;
}

async function parseJson<T>(response: Response): Promise<ApiResponse<T>> {
  try {
    return await response.json();
  } catch {
    throw new ApiError(
      response.status,
      "GearUp sent back something unexpected. Please try again.",
    );
  }
}
