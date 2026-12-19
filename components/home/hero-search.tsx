import { Suspense } from "react";
import Form from "next/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { getCategories } from "@/services/categories";

/** Opens the browse page with the search in the URL. */
export function HeroSearch() {
  return (
    <Form
      action="/gear"
      role="search"
      className="flex flex-col gap-2 rounded-2xl border bg-card p-2 shadow-card sm:flex-row"
    >
      <Input
        type="search"
        name="search"
        aria-label="Search gear"
        placeholder="Kayak, tent, mountain bike"
        className="border-transparent sm:flex-1"
      />
      <Suspense fallback={<CategorySelect names={[]} />}>
        <LiveCategorySelect />
      </Suspense>
      <Button type="submit" variant="brand">
        Find gear
      </Button>
    </Form>
  );
}

async function LiveCategorySelect() {
  const categories = await getCategories().catch(() => []);
  return <CategorySelect names={categories.map(({ name }) => name)} />;
}

function CategorySelect({ names }: { names: string[] }) {
  return (
    <NativeSelect
      name="category"
      aria-label="Category"
      defaultValue=""
      wrapperClassName="sm:w-44"
      className="border-transparent bg-secondary"
    >
      <option value="">All categories</option>
      {names.map((name) => (
        // The backend needs the exact name, so only the label is trimmed.
        <option key={name} value={name}>
          {name.trim()}
        </option>
      ))}
    </NativeSelect>
  );
}
