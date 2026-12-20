"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createGearAction, updateGearAction } from "@/actions/gear";
import { GearPreview } from "@/components/provider/gear-preview";
import { PhotoPicker } from "@/components/provider/photo-picker";
import { usePhotoUploads } from "@/components/provider/use-photo-uploads";
import { FormError } from "@/components/shared/form-error";
import { SelectField } from "@/components/shared/select-field";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextAreaField } from "@/components/shared/text-area-field";
import { TextField } from "@/components/shared/text-field";
import { Button } from "@/components/ui/button";
import { applyFieldErrors } from "@/lib/actions/apply-field-errors";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { formatUnits } from "@/lib/format";
import { gearSchema, type GearValues } from "@/lib/validations/gear";
import type { Category, GearItem } from "@/types/gear";

const INVENTORY_PATH = "/dashboard/provider/gear";

export function GearForm({
  categories,
  gear,
}: {
  categories: Category[];
  gear?: GearItem;
}) {
  const router = useRouter();
  const [isOpeningPage, startOpeningPage] = useTransition();
  const form = useForm<GearValues>({
    resolver: zodResolver(gearSchema),
    defaultValues: {
      name: gear?.name ?? "",
      categoryId: gear?.categoryId ?? "",
      brand: gear?.brand ?? "",
      pricePerDay: gear && Number(gear.pricePerDay),
      quantityTotal: gear?.quantityTotal ?? 1,
      description: gear?.description ?? "",
      images: gear?.images ?? [],
    },
  });
  const { errors, isSubmitting, isSubmitted } = form.formState;
  const photos = useWatch({ control: form.control, name: "images" });
  const uploader = usePhotoUploads((url) =>
    changePhotos((current) => [...current, url]),
  );

  const unitsOut = gear ? gear.quantityTotal - gear.quantityAvailable : 0;
  const isSaving = isSubmitting || isOpeningPage;

  function changePhotos(update: (photos: string[]) => string[]) {
    form.setValue("images", update(form.getValues("images")), {
      shouldValidate: isSubmitted,
    });
  }

  async function onSubmit(values: GearValues) {
    if (values.quantityTotal < unitsOut) {
      form.setError(
        "quantityTotal",
        {
          message: `Keep at least ${unitsOut}. They are reserved or with renters.`,
        },
        { shouldFocus: true },
      );
      return;
    }

    const result = await callAction(() =>
      gear ? updateGearAction(gear.id, values) : createGearAction(values),
    );

    if (result.ok) {
      toast.success(gear ? "Changes saved" : "Gear published", {
        description: values.name,
      });
      startOpeningPage(() => router.push(INVENTORY_PATH));
      return;
    }

    if (applyFieldErrors(form, result.fieldErrors)) return;

    if (result.status === 400) {
      form.setError("root", { message: result.message });
    } else {
      showActionError(result);
    }
  }

  return (
    <div className="mt-7 grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="grid rise gap-5 rounded-2xl border bg-card p-5 shadow-card sm:p-6"
      >
        <TextField
          label="Name"
          placeholder="Jetboil Flash Stove Kit"
          error={errors.name?.message}
          {...form.register("name")}
        />
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-3">
          <SelectField
            label="Category"
            error={errors.categoryId?.message}
            {...form.register("categoryId")}
          >
            <option value="">Choose one</option>
            {categories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name.trim()}
              </option>
            ))}
          </SelectField>
          <TextField
            label="Brand (optional)"
            error={errors.brand?.message}
            {...form.register("brand")}
          />
          <TextField
            label="Price per day ($)"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            error={errors.pricePerDay?.message}
            {...form.register("pricePerDay", { valueAsNumber: true })}
          />
          <div>
            <TextField
              label="Units you own"
              type="number"
              inputMode="numeric"
              min={Math.max(unitsOut, 1)}
              error={errors.quantityTotal?.message}
              {...form.register("quantityTotal", { valueAsNumber: true })}
            />
            {unitsOut > 0 && !errors.quantityTotal && (
              <p className="mt-2 text-sm text-muted-foreground">
                {formatUnits(unitsOut)} reserved or with renters
              </p>
            )}
          </div>
        </div>
        <TextAreaField
          label="Description"
          rows={5}
          placeholder="What's included, the size, and who it suits."
          error={errors.description?.message}
          {...form.register("description")}
        />
        <PhotoPicker
          photos={photos}
          uploader={uploader}
          onChange={changePhotos}
          error={
            errors.images?.message ?? errors.images?.find?.(Boolean)?.message
          }
        />

        <FormError message={errors.root?.message} />
        <div className="flex flex-wrap gap-3 border-t pt-5">
          <SubmitButton
            variant="brand"
            isPending={isSaving || uploader.isUploading}
            disabled={isSaving || uploader.isUploading}
            pendingText={
              uploader.isUploading
                ? "Uploading photos…"
                : gear
                  ? "Saving…"
                  : "Publishing…"
            }
          >
            {gear ? "Save changes" : "Publish gear"}
          </SubmitButton>
          <Button variant="outline" size="lg" asChild>
            <Link href={INVENTORY_PATH}>Cancel</Link>
          </Button>
        </div>
      </form>

      <GearPreview
        control={form.control}
        categories={categories}
        photoPreviews={uploader.previews}
        unitsOut={unitsOut}
      />
    </div>
  );
}
