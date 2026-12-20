import {
  Bike,
  Camera,
  Dumbbell,
  type LucideIcon,
  Mountain,
  Tent,
  Volleyball,
  Waves,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "water sports": Waves,
  camping: Tent,
  cycling: Bike,
  gym: Dumbbell,
  sports: Volleyball,
  tech: Camera,
};

export function getCategoryIcon(name: string) {
  return ICONS[name.trim().toLowerCase()] ?? Mountain;
}
