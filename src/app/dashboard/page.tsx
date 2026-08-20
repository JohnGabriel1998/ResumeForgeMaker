import { Suspense } from "react";
import { AuthenticatedShell } from "@/components/layout/authenticated-shell";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { GuestDashboard } from "@/components/dashboard/guest-dashboard";
import { listResumes } from "@/features/resumes/actions";
import { getCurrentUser } from "@/features/auth/session";

export const metadata = {
  title: "Dashboard",
};

async function DashboardData() {
  const resumes = await listResumes();
  return <DashboardView resumes={resumes} />;
}

export default async function DashboardPage() {
  const user = await getCurrentUser();

  return (
    <AuthenticatedShell title="Dashboard">
      {user ? (
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardData />
        </Suspense>
      ) : (
        <GuestDashboard />
      )}
    </AuthenticatedShell>
  );
}
