import { LandingPage } from "@/components/landing/landing-page";
import { getCurrentUser } from "@/features/auth/session";

export default async function HomePage() {
  const user = await getCurrentUser();
  return <LandingPage signedIn={Boolean(user)} />;
}
