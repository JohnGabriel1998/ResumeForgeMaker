const STEPS = [
  {
    step: "01",
    title: "Start editing",
    body: "Open the editor right away. No account, no setup, no payment.",
  },
  {
    step: "02",
    title: "Pick a template",
    body: "Start from a sample resume or a blank document, then switch layouts any time.",
  },
  {
    step: "03",
    title: "Edit with live preview",
    body: "Update sections, reorder content, and tune typography while the A4 preview keeps up.",
  },
  {
    step: "04",
    title: "Export when you are ready",
    body: "Print or save as PDF. Publishing a public URL is optional if you later create an account.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <h2 className="font-heading text-3xl tracking-tight">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {STEPS.map((item) => (
            <article key={item.step}>
              <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground">{item.step}</p>
              <h3 className="mt-3 font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
