import {
  Bike,
  Camera,
  Dumbbell,
  Fish,
  Footprints,
  type LucideIcon,
  Mountain,
  MountainSnow,
  Snowflake,
  Tent,
  Volleyball,
  Waves,
} from "lucide-react";

/** The first match wins, so general words like "sport" stay last. */
const ICONS: [keywords: string[], icon: LucideIcon][] = [
  [["fish"], Fish],
  [["water", "kayak", "surf", "swim", "diving", "boat", "paddl"], Waves],
  [["gym", "fitness", "workout", "yoga", "skipping"], Dumbbell],
  [["snow", "winter", "ski"], Snowflake],
  [["climb", "boulder"], MountainSnow],
  [["camp", "tent"], Tent],
  [["bike", "biking", "cycl"], Bike],
  [["hik", "trek", "walk"], Footprints],
  [["tech", "photo", "camera"], Camera],
  [["sport", "ball"], Volleyball],
];

export function getCategoryIcon(name: string) {
  const text = name.toLowerCase();
  const match = ICONS.find(([keywords]) =>
    keywords.some((keyword) => text.includes(keyword)),
  );
  return match?.[1] ?? Mountain;
}
