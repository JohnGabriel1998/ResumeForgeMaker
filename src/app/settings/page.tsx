import { AuthenticatedShell } from "@/components/layout/authenticated-shell";
import { SettingsForm } from "@/components/settings/settings-form";
import { getSettingsData } from "@/features/auth/settings-actions";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { profile } = await getSettingsData();

  return (
    <AuthenticatedShell title="Settings">
      <SettingsForm profile={profile} />
    </AuthenticatedShell>
  );
}
