import { ROLE_LABELS } from "@/components/layout/nav-config";
import { Badge } from "@/components/ui/badge";
import type { Role } from "@/types/user";

const VARIANTS = {
  CUSTOMER: "sky",
  PROVIDER: "sand",
  ADMIN: "lilac",
} as const;

export function RoleBadge({ role }: { role: Role }) {
  return <Badge variant={VARIANTS[role]}>{ROLE_LABELS[role]}</Badge>;
}
