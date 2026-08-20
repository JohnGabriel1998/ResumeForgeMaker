import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { RegisterForm } from "@/features/auth/register-form";
import { Logo } from "@/components/logo";

export const metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-md gap-6 px-4 py-16">
        <div>
          <Logo />
          <h1 className="mt-6 text-2xl font-medium tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Optional. You can already create and download resumes without an account.
          </p>
        </div>
        <RegisterForm />
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-foreground underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
        <p className="text-sm text-muted-foreground">
          Prefer not to register?{" "}
          <Link href="/start" className="text-foreground underline-offset-4 hover:underline">
            Continue without an account
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
