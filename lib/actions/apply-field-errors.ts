import type { FieldValues, Path, UseFormReturn } from "react-hook-form";

import type { FieldErrors } from "@/lib/api/api-error";

export function applyFieldErrors<T extends FieldValues>(
  form: Pick<UseFormReturn<T>, "getValues" | "setError">,
  fieldErrors: FieldErrors,
) {
  const formFields = Object.keys(form.getValues());
  const matches = Object.entries(fieldErrors).filter(([field]) =>
    formFields.includes(field.split(".")[0]),
  );

  matches.forEach(([field, message], index) => {
    form.setError(
      field as Path<T>,
      { type: "server", message },
      { shouldFocus: index === 0 },
    );
  });

  return matches.length > 0;
}
