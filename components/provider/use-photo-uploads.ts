"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

import { uploadPhotoAction } from "@/actions/uploads";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { shrinkPhoto } from "@/lib/photos";

export type PhotoUpload = {
  id: string;
  file: File;
  preview: string;
  hasFailed: boolean;
};

export type PhotoUploader = ReturnType<typeof usePhotoUploads>;

export function usePhotoUploads(onUploaded: (url: string) => void) {
  const [uploads, setUploads] = useState<PhotoUpload[]>([]);
  // Photos by their new address, shown until ImgBB is ready to serve them.
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const removedIds = useRef(new Set<string>());

  async function upload({ id, file, preview }: PhotoUpload) {
    const url = await sendPhoto(file);
    if (removedIds.current.has(id)) return;

    if (url) {
      setPreviews((current) => ({ ...current, [url]: preview }));
      onUploaded(url);
      setUploads((current) => current.filter((item) => item.id !== id));
    } else {
      setUploads((current) => setFailed(current, id, true));
    }
  }

  function add(files: File[]) {
    const added = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
      hasFailed: false,
    }));
    setUploads((current) => [...current, ...added]);
    added.forEach(upload);
  }

  function retry(item: PhotoUpload) {
    setUploads((current) => setFailed(current, item.id, false));
    upload(item);
  }

  function remove({ id, preview }: PhotoUpload) {
    removedIds.current.add(id);
    setUploads((current) => current.filter((item) => item.id !== id));
    URL.revokeObjectURL(preview);
  }

  const isUploading = uploads.some(({ hasFailed }) => !hasFailed);

  return { uploads, previews, isUploading, add, retry, remove };
}

async function sendPhoto(file: File) {
  const formData = new FormData();
  try {
    formData.set("photo", await shrinkPhoto(file), "gear.jpg");
  } catch {
    toast.error("This photo can't be opened", { description: file.name });
    return undefined;
  }

  const result = await callAction(() => uploadPhotoAction(formData));
  if (result.ok) return result.data;
  showActionError(result);
}

function setFailed(uploads: PhotoUpload[], id: string, hasFailed: boolean) {
  return uploads.map((item) =>
    item.id === id ? { ...item, hasFailed } : item,
  );
}
