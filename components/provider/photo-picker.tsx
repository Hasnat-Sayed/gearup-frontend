"use client";

import { useEffect, useId, useState } from "react";
import { ImagePlus, LoaderCircle, RotateCw, X } from "lucide-react";
import { toast } from "sonner";

import { GearImage } from "@/components/gear/gear-image";
import { PhotoLinkField } from "@/components/provider/photo-link-field";
import {
  type PhotoUpload,
  usePhotoUploads,
} from "@/components/provider/use-photo-uploads";
import { IconTile } from "@/components/shared/icon-tile";
import { getFileProblem, MAX_PHOTOS, PHOTO_TYPES } from "@/lib/photos";
import { cn } from "@/lib/utils";

const TILE =
  "relative h-24 w-32 overflow-hidden rounded-xl border bg-secondary animate-in fade-in-0 zoom-in-95 duration-300 motion-reduce:animate-none";

type PhotoPickerProps = {
  photos: string[];
  onChange: (update: (photos: string[]) => string[]) => void;
  onUploadingChange?: (isUploading: boolean) => void;
  error?: string;
};

export function PhotoPicker({
  photos,
  onChange,
  onUploadingChange,
  error,
}: PhotoPickerProps) {
  const errorId = useId();
  const { uploads, previews, add, retry, remove } = usePhotoUploads(addPhoto);
  const room = MAX_PHOTOS - photos.length - uploads.length;
  const isUploading = uploads.some(({ hasFailed }) => !hasFailed);

  useEffect(() => {
    onUploadingChange?.(isUploading);
  }, [isUploading, onUploadingChange]);

  function addPhoto(url: string) {
    onChange((current) => [...current, url]);
  }

  function addFiles(files: File[]) {
    const usable = files.filter((file) => {
      const problem = getFileProblem(file);
      if (problem) toast.error(file.name, { description: problem });
      return !problem;
    });
    if (usable.length > room) {
      toast.error(`You can add up to ${MAX_PHOTOS} photos`);
    }
    add(usable.slice(0, Math.max(room, 0)));
  }

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="text-sm font-medium">Photos</legend>

      {room > 0 && <DropZone onFiles={addFiles} hasError={Boolean(error)} />}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}

      {photos.length + uploads.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {photos.map((url, index) => (
            <li key={url} className={TILE}>
              {previews[url] ? (
                <LocalPhoto src={previews[url]} alt={`Photo ${index + 1}`} />
              ) : (
                <GearImage src={url} alt={`Photo ${index + 1}`} sizes="8rem" />
              )}
              {index === 0 ? (
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-black">
                  Cover
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onChange((current) => [
                      url,
                      ...current.filter((photo) => photo !== url),
                    ])
                  }
                  className="absolute bottom-1.5 left-1.5 cursor-pointer rounded-full bg-black/65 px-2 py-0.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-black"
                >
                  Make cover
                </button>
              )}
              <RemoveButton
                label={`Remove photo ${index + 1}`}
                onClick={() =>
                  onChange((current) =>
                    current.filter((photo) => photo !== url),
                  )
                }
              />
            </li>
          ))}
          {uploads.map((item) => (
            <UploadTile
              key={item.id}
              upload={item}
              onRetry={() => retry(item)}
              onRemove={() => remove(item)}
            />
          ))}
        </ul>
      )}

      {room > 0 && <PhotoLinkField photos={photos} onAdd={addPhoto} />}
    </fieldset>
  );
}

function DropZone({
  onFiles,
  hasError,
}: {
  onFiles: (files: File[]) => void;
  hasError: boolean;
}) {
  const [isOver, setIsOver] = useState(false);

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsOver(false);
        onFiles([...event.dataTransfer.files]);
      }}
      className={cn(
        "group mt-2 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-5 py-7 text-center transition-colors duration-300 hover:border-primary/50 hover:bg-accent/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
        hasError && "border-destructive",
        isOver && "border-primary bg-accent",
      )}
    >
      <input
        type="file"
        multiple
        accept={PHOTO_TYPES.join()}
        className="sr-only"
        onChange={(event) => {
          onFiles([...(event.target.files ?? [])]);
          // Lets the same file be chosen again after it was removed.
          event.target.value = "";
        }}
      />
      <IconTile icon={ImagePlus} className="bg-tint-sand" />
      <span className="mt-3 text-sm">
        Drop photos here or{" "}
        <span className="font-semibold underline underline-offset-4">
          browse
        </span>
      </span>
      <span className="mt-1 text-sm text-muted-foreground">
        JPG, PNG or WebP, up to {MAX_PHOTOS} photos
      </span>
    </label>
  );
}

function UploadTile({
  upload: { file, preview, hasFailed },
  onRetry,
  onRemove,
}: {
  upload: PhotoUpload;
  onRetry: () => void;
  onRemove: () => void;
}) {
  return (
    <li className={TILE}>
      <LocalPhoto src={preview} alt="" className="opacity-40" />
      {hasFailed ? (
        <button
          type="button"
          onClick={onRetry}
          className="absolute inset-0 flex cursor-pointer items-center justify-center gap-1.5 bg-black/45 text-sm font-medium text-white transition-colors duration-300 hover:bg-black/60"
        >
          <RotateCw className="size-4" aria-hidden="true" />
          Try again
        </button>
      ) : (
        <span
          role="status"
          className="absolute inset-0 flex items-center justify-center"
        >
          <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
          <span className="sr-only">Uploading {file.name}</span>
        </span>
      )}
      <RemoveButton label={`Remove ${file.name}`} onClick={onRemove} />
    </li>
  );
}

function LocalPhoto({ src, alt, className }: React.ComponentProps<"img">) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- already on this device
    <img
      src={src}
      alt={alt}
      className={cn("size-full object-cover", className)}
    />
  );
}

function RemoveButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute top-1.5 right-1.5 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black transition-[background-color,scale] duration-300 hover:scale-110 hover:bg-white motion-reduce:transition-none"
    >
      <X className="size-4" aria-hidden="true" />
    </button>
  );
}
