import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Locale-aware navigation primitives. Import `Link`, `redirect`, `useRouter`
 * and `usePathname` from HERE, never from `next/link` or `next/navigation` —
 * with `localePrefix: "as-needed"` the plain Next versions would send an
 * Arabic user from /ar/register to /login, dropping them into English.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
