import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { LoginForm } from "@/features/auth/login-form";
import { Logo } from "@/components/logo";

export const metadata = {
  title: "Log in",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-md gap-6 px-4 py-16">
        <div>
          <Logo />
          <h1 className="mt-6 text-2xl font-medium tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Optional. You can keep using ResumeForge without logging in.</p>
        </div>
        <LoginForm next={params.next || "/dashboard"} />
        <p className="text-sm text-muted-foreground">
          Need an account?{" "}
          <Link href="/register" className="text-foreground underline-offset-4 hover:underline">
            Create one
          </Link>
        </p>
        <p className="text-sm text-muted-foreground">
          Or skip this and{" "}
          <Link href="/start" className="text-foreground underline-offset-4 hover:underline">
            start building a resume
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
