import Link from "next/link";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    detail: "For building your first resume",
    items: ["No account required", "All six templates", "PDF and print export", "Saved on this device"],
    cta: "Create Resume",
    href: "/start",
    featured: true,
  },
  {
    name: "Portfolio",
    price: "Included",
    detail: "This project does not require payment",
    items: ["No credit card", "No paywall", "Full editor access", "Designed to demonstrate a complete product"],
    cta: "Explore templates",
    href: "/templates",
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="border-b py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <h2 className="font-heading text-3xl tracking-tight">Simple access, no checkout</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          ResumeForge is ready to use immediately. Accounts are optional if you later want a public URL or to sync across devices.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-2xl border p-6 ${plan.featured ? "bg-foreground text-background" : "bg-card"}`}
            >
              <p className="text-sm opacity-80">{plan.name}</p>
              <p className="mt-2 text-3xl font-medium">{plan.price}</p>
              <p className="mt-1 text-sm opacity-80">{plan.detail}</p>
              <ul className="mt-6 grid gap-2 text-sm">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button
                className="mt-6"
                variant={plan.featured ? "secondary" : "outline"}
                render={<Link href={plan.href} />}
              >
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
