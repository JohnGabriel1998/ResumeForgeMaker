const BENEFITS = [
  "Autosave with an explicit saved state, plus undo and redo",
  "Section visibility and drag-and-drop ordering",
  "Validation with Zod on both the client and the server",
  "Responsive editor: three panels, two panels, or mobile tabs",
  "Accessible forms, focus states, and semantic headings",
  "Deployment-ready environment variables and Vercel build",
];

export function BenefitsSection() {
  return (
    <section className="border-b py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl tracking-tight">Built the way a hiring manager reads</h2>
          <p className="mt-3 text-muted-foreground">
            Strong hierarchy, readable spacing, and an optional ATS-friendly mode. The goal is a resume that looks considered on screen and still parses as plain, structured text.
          </p>
        </div>
        <ul className="grid gap-3">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="rounded-xl border bg-card px-4 py-3 text-sm">
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
