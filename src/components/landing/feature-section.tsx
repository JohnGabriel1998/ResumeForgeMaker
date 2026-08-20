"use client";

import { motion } from "framer-motion";
import { Eye, FileDown, Globe2, LayoutTemplate, ShieldCheck, SlidersHorizontal } from "lucide-react";

const FEATURES = [
  {
    icon: LayoutTemplate,
    title: "Six professional templates",
    body: "Modern, Classic, Executive, Developer, Japan IT, and Japan Resume layouts share one data model, so switching designs never means rewriting content.",
  },
  {
    icon: Eye,
    title: "Live preview",
    body: "The canvas updates as you type. Reorder sections, duplicate roles, and see pagination-friendly A4 output immediately.",
  },
  {
    icon: SlidersHorizontal,
    title: "Design controls",
    body: "Type, color, spacing, density, and ATS-friendly mode are first-class settings rather than buried theme hacks.",
  },
  {
    icon: FileDown,
    title: "Print and PDF export",
    body: "A4 page size, clean print styles, and multi-page support so long experience descriptions do not clip.",
  },
  {
    icon: Globe2,
    title: "Public resume URL",
    body: "Publish a shareable page with optional download and contact links. Unpublish whenever you want.",
  },
  {
    icon: ShieldCheck,
    title: "Account-aware security",
    body: "Supabase Auth and Row Level Security keep drafts private. The server never trusts a client-supplied user id.",
  },
];

export function FeatureSection() {
  return (
    <section id="features" className="border-b py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl tracking-tight">A resume product, not a form wizard</h2>
          <p className="mt-3 text-muted-foreground">
            ResumeForge is structured like a real SaaS editor: documents, templates, autosave, and authorization are all part of the core loop.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.04, duration: 0.35 }}
              className="rounded-2xl border bg-card p-5 shadow-sm"
            >
              <feature.icon className="mb-4 size-5" />
              <h3 className="font-medium">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
