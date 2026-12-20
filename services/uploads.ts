import "server-only";

import { ApiError } from "@/lib/api/api-error";

const UPLOAD_URL = "https://api.imgbb.com/1/upload";
const UPLOAD_TIMEOUT = 30_000;

export async function uploadToImgbb(photo: File) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("IMGBB_API_KEY is missing. Add it to .env.local.");
  }

  const body = new FormData();
  body.set("key", apiKey);
  body.set("image", photo, "gear.jpg");

  try {
    const response = await fetch(UPLOAD_URL, {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(UPLOAD_TIMEOUT),
    });
    const result: { data?: { url?: string } } = await response.json();
    if (response.ok && result.data?.url) return result.data.url;
    console.error(`ImgBB refused a photo with status ${response.status}.`);
  } catch {
    console.error("ImgBB couldn't be reached.");
  }

  throw new ApiError(
    400,
    "The photo couldn't be uploaded. Try again, or paste a link instead.",
  );
}
