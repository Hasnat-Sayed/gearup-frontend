"use server";

import { runAction } from "@/lib/actions/run-action";
import { ApiError } from "@/lib/api/api-error";
import { getSession } from "@/lib/auth/get-session";
import { MAX_UPLOAD_SIZE, PHOTO_TYPES } from "@/lib/photos";
import { uploadToImgbb } from "@/services/uploads";

export async function uploadPhotoAction(formData: FormData) {
  return runAction(async () => {
    // ImgBB knows nothing about GearUp accounts, so check who is asking here.
    const user = await getSession();
    if (user?.role !== "PROVIDER" && user?.role !== "ADMIN") {
      throw new ApiError(403, "Only providers can upload photos.");
    }

    const photo = formData.get("photo");
    const isPhoto =
      photo instanceof File &&
      PHOTO_TYPES.includes(photo.type) &&
      photo.size > 0 &&
      photo.size <= MAX_UPLOAD_SIZE;
    if (!isPhoto) throw new ApiError(400, "This file isn't a usable photo.");

    return uploadToImgbb(photo);
  });
}
