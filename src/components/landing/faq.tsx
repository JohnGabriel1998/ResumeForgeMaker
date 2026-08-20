const FAQS = [
  {
    q: "Do I need to register?",
    a: "No. You can create, edit, preview, and download a resume without an account. Sign up later only if you want a public URL or to keep resumes in the cloud.",
  },
  {
    q: "Will this work with applicant tracking systems?",
    a: "ATS-friendly mode drops decorative chrome, keeps semantic headings, and uses high-contrast text. No parser is perfect, but the structure is intentionally conservative.",
  },
  {
    q: "Can I keep more than one resume?",
    a: "Yes. Create, duplicate, rename, and delete resumes from the dashboard. Each document autosaves independently.",
  },
  {
    q: "How does PDF export work?",
    a: "Download PDF and Print Resume both use the browser print pipeline with A4 page rules. Choose Save as PDF in the print dialog for a faithful copy of the on-screen template.",
  },
  {
    q: "Who can see my resume?",
    a: "Drafts stay on your device until you choose to create an account. A public URL is optional and only goes live if you publish.",
  },
];

export function FaqSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <h2 className="font-heading text-3xl tracking-tight">FAQ</h2>
        <div className="mt-8 divide-y rounded-2xl border">
          {FAQS.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {item.q}
              </summary>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
