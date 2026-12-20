export const MAX_PHOTOS = 6;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_UPLOAD_SIZE = 4 * 1024 * 1024;

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const LONGEST_SIDE = 1600;

/** Why a chosen file can't be used, or undefined when it is fine. */
export function getFileProblem({ type, size }: File) {
  if (!PHOTO_TYPES.includes(type)) return "Use a JPG, PNG or WebP photo.";
  if (size > MAX_FILE_SIZE) return "Use a photo under 15 MB.";
}

/**
 * Phone photos are often too big for a Vercel function (4.5 MB), so they are
 * made smaller here first. This also removes the GPS location saved in them.
 */
export async function shrinkPhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(
    1,
    LONGEST_SIDE / Math.max(bitmap.width, bitmap.height),
  );

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser can't resize photos.");
  // JPG has no transparency, so see-through parts would turn black.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Resize failed."))),
      "image/jpeg",
      0.85,
    );
  });
}

/** Checks that a pasted link really opens a photo. */
export function canLoadPhoto(url: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = url;
  });
}
