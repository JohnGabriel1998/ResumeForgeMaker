const QUOTES = [
  {
    quote:
      "The live preview is the difference. I stopped exporting ten PDFs just to check whether a bullet still fit on the page.",
    name: "Maya Santos",
    role: "Product designer",
  },
  {
    quote:
      "Switching from the Developer template to Classic for a consulting application took seconds. The content stayed intact.",
    name: "Daniel Cho",
    role: "Software engineer",
  },
  {
    quote:
      "ATS mode is explained instead of being a mystery toggle. That is the kind of product thinking I look for in a portfolio piece, too.",
    name: "Priya Nair",
    role: "Engineering manager",
  },
];

export function Testimonials() {
  return (
    <section className="border-b py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <h2 className="font-heading text-3xl tracking-tight">What candidates notice</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {QUOTES.map((item) => (
            <figure key={item.name} className="rounded-2xl border bg-card p-5 shadow-sm">
              <blockquote className="text-sm leading-6">{item.quote}</blockquote>
              <figcaption className="mt-4 text-sm">
                <p className="font-medium">{item.name}</p>
                <p className="text-muted-foreground">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
