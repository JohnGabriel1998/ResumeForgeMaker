"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ResumePreview } from "@/components/resume/resume-preview";
import { createDemoContent, createDemoDesign } from "@/lib/demo/john-gabriel";

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function HeroSection() {
  const resume = {
    content: createDemoContent(),
    design: createDemoDesign(),
  };

  return (
    <section className="relative overflow-hidden border-b">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <motion.div initial="hidden" animate="show" variants={fade}>
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Professional resume builder
          </p>
          <h1 className="font-heading max-w-xl text-4xl leading-[1.08] font-medium tracking-tight text-pretty sm:text-5xl lg:text-[3.4rem]">
            Build a Resume That Gets Noticed.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Create a professional, ATS-friendly resume in minutes with ResumeForge. No account required.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" render={<Link href="/start" />}>
              Create Resume
            </Button>
            <Button size="lg" variant="outline" render={<Link href="/templates" />}>
              Explore Templates
            </Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Templates</dt>
              <dd className="mt-1 text-lg font-medium">6 layouts</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Export</dt>
              <dd className="mt-1 text-lg font-medium">Print & PDF</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Sharing</dt>
              <dd className="mt-1 text-lg font-medium">Public URL</dd>
            </div>
          </dl>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-stone-100" />
          <div className="relative overflow-hidden rounded-[1.5rem] border bg-stone-50 p-4 shadow-sm">
            <ResumePreview resume={resume} scale={0.42} className="max-h-[540px]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
