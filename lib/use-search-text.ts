import { useEffect, useState } from "react";

const TYPING_PAUSE = 400;

/** The text of a search box. Calls onSearch once the user stops typing. */
export function useSearchText(
  search: string,
  onSearch: (search: string) => void,
) {
  const [text, setText] = useState(search);
  const [shownSearch, setShownSearch] = useState(search);

  // The URL's search changed, by this input or by a link or the back button.
  // Only copy it here if the user isn't already typing something new.
  if (search !== shownSearch) {
    if (text.trim() === shownSearch) setText(search);
    setShownSearch(search);
  }

  const newSearch = text.trim();

  useEffect(() => {
    if (newSearch === search) return;

    const timer = setTimeout(() => onSearch(newSearch), TYPING_PAUSE);
    return () => clearTimeout(timer);
  }, [newSearch, search, onSearch]);

  return { text, setText, newSearch };
}
