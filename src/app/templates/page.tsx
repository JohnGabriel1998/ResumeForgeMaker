import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AuthenticatedShell } from "@/components/layout/authenticated-shell";
import { TemplatesGallery } from "@/components/templates/templates-gallery";
import { getCurrentUser } from "@/features/auth/session";

export const metadata = {
  title: "Templates",
};

export default async function TemplatesPage() {
  const user = await getCurrentUser();

  if (user) {
    return (
      <AuthenticatedShell title="Templates">
        <div className="mx-auto w-full max-w-6xl p-4 md:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-medium tracking-tight">Templates</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Every template uses the same resume data. Pick a layout, then refine it in the editor.
            </p>
          </div>
          <TemplatesGallery signedIn />
        </div>
      </AuthenticatedShell>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-16">
        <h1 className="font-heading text-4xl tracking-tight">Templates</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Four professional layouts, one data model. Open any template and start editing immediately.
        </p>
        <div className="mt-10">
          <TemplatesGallery signedIn={false} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
