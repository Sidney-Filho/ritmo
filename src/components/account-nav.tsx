import NavLink from "@/components/nav-link";
import { parseProfile } from "@/lib/account-profile";
import { getCurrentUser } from "@/lib/auth";
import { getSupabaseConfig } from "@/lib/supabase/config";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function UserIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="10" cy="7" r="3.25" />
      <path d="M3.75 16.5c.6-2.9 3.1-4.5 6.25-4.5s5.65 1.6 6.25 4.5" />
    </svg>
  );
}

function LoginIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 4.5H5.5A1.5 1.5 0 0 0 4 6v8a1.5 1.5 0 0 0 1.5 1.5H8M9 10h7m-2.5-2.75L16 10l-2.5 2.75" />
    </svg>
  );
}

/** "Log in" for visitors, the person's name for signed-in users. Hidden when login is not configured. */
export default async function AccountNav() {
  if (!getSupabaseConfig()) return null;

  const user = await getCurrentUser();

  if (!user) {
    return <NavLink href="/login" label="Log in" icon={<LoginIcon />} />;
  }

  const { displayName } = parseProfile(user.metadata, user.email);

  return (
    <NavLink
      href="/account"
      label={displayName}
      icon={<UserIcon />}
      matchPrefix
    />
  );
}
