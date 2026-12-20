"use client";

import { createElement } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createCategoryAction } from "@/actions/categories";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { applyFieldErrors } from "@/lib/actions/apply-field-errors";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { getCategoryIcon } from "@/lib/category-icon";
import {
  categorySchema,
  type CategoryValues,
} from "@/lib/validations/category";

export function CategoryForm() {
  const form = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "" },
  });
  const { errors, isSubmitting } = form.formState;
  const name = useWatch({ control: form.control, name: "name" });

  async function onSubmit(values: CategoryValues) {
    const result = await callAction(() => createCategoryAction(values));

    if (result.ok) {
      toast.success("Category added", { description: values.name });
      form.reset();
    } else if (applyFieldErrors(form, result.fieldErrors)) {
      return;
    } else if (result.status === 400) {
      form.setError("name", { message: result.message });
    } else {
      showActionError(result);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5 self-start rounded-2xl border bg-card p-5 shadow-card xl:order-last"
    >
      <div>
        <h2 className="font-semibold">Add a category</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          People can browse it on the home page right away.
        </p>
      </div>
      <TextField
        label="Name"
        placeholder="Hiking"
        autoComplete="off"
        maxLength={30}
        error={errors.name?.message}
        {...form.register("name")}
      >
        {createElement(getCategoryIcon(name), {
          "aria-hidden": true,
          className:
            "pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-muted-foreground",
        })}
      </TextField>
      <SubmitButton isPending={isSubmitting} pendingText="Adding…">
        Add category
      </SubmitButton>
    </form>
  );
}
