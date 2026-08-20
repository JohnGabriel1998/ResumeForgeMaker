"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FileText, LayoutTemplate, LogOut, Settings, LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { signOut } from "@/features/auth/actions";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar({
  name,
  email,
  guest = false,
}: {
  name: string;
  email: string;
  guest?: boolean;
}) {
  const pathname = usePathname();
  const links = guest ? LINKS.filter((link) => link.href !== "/settings") : LINKS;

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-sidebar md:flex">
      <div className="flex h-14 items-center border-b px-4">
        <Logo />
      </div>
      <nav className="grid gap-1 p-3">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm",
                active ? "bg-foreground text-background" : "hover:bg-muted",
              )}
            >
              <Icon className="size-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t p-3">
        <p className="truncate text-sm font-medium">{name || "Guest"}</p>
        <p className="truncate text-xs text-muted-foreground">{email}</p>
        {guest ? (
          <Button variant="ghost" size="sm" className="mt-3 w-full justify-start" render={<Link href="/register" />}>
            Optional: create account
          </Button>
        ) : (
          <form action={signOut} className="mt-3">
            <Button type="submit" variant="ghost" size="sm" className="w-full justify-start">
              <LogOut data-icon="inline-start" />
              Log out
            </Button>
          </form>
        )}
      </div>
    </aside>
  );
}

export function AppTopbar({
  name,
  title,
  children,
  guest = false,
}: {
  name: string;
  title: string;
  children?: ReactNode;
  guest?: boolean;
}) {
  const router = useRouter();

  return (
    <header className="flex h-14 items-center gap-3 border-b bg-background px-4">
      <FileText className="size-4 text-muted-foreground md:hidden" />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="hidden text-xs text-muted-foreground sm:block">{name}</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        {children}
        {guest ? (
          <Button variant="outline" size="sm" className="md:hidden" onClick={() => router.push("/dashboard")}>
            Resumes
          </Button>
        ) : (
          <Button variant="outline" size="sm" className="md:hidden" onClick={() => router.push("/settings")}>
            Account
          </Button>
        )}
      </div>
    </header>
  );
}
