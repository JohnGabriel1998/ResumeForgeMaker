import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            ResumeForge helps software developers and professionals create ATS-friendly resumes with live preview, templates, and clean export.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Product</p>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <li><Link href="/templates" className="hover:text-foreground">Templates</Link></li>
            <li><Link href="/#features" className="hover:text-foreground">Features</Link></li>
            <li><Link href="/#pricing" className="hover:text-foreground">Pricing</Link></li>
            <li><Link href="/start" className="hover:text-foreground">Create resume</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Account</p>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <li><Link href="/login" className="hover:text-foreground">Log in</Link></li>
            <li><Link href="/register" className="hover:text-foreground">Sign up</Link></li>
            <li><Link href="/settings" className="hover:text-foreground">Settings</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ResumeForge. Built as a production-quality portfolio project.
      </div>
    </footer>
  );
}
