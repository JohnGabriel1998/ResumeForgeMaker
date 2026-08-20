import type { ReactNode } from "react";
import { AppSidebar, AppTopbar } from "@/components/layout/app-shell";
import { getCurrentUser, getProfile } from "@/features/auth/session";

export async function AuthenticatedShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex min-h-screen bg-background">
        <AppSidebar name="Guest" email="Saved on this device" guest />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppTopbar name="Guest" title={title} guest />
          {children}
        </div>
      </div>
    );
  }

  const { profile } = await getProfile();

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar name={profile.full_name} email={profile.email || user.email || ""} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar name={profile.full_name} title={title} />
        {children}
      </div>
    </div>
  );
}
