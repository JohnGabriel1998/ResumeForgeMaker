import type { ResumeDesign } from "@/types/resume";

const FONT_CLASS: Record<ResumeDesign["font"], string> = {
  inter: "font-[family-name:var(--font-inter),ui-sans-serif,system-ui,sans-serif]",
  geist: "font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]",
  "ibm-plex": "font-[family-name:var(--font-ibm-plex),ui-sans-serif,system-ui,sans-serif]",
  lora: "font-[family-name:var(--font-lora),ui-serif,Georgia,serif]",
  "source-serif": "font-[family-name:var(--font-source-serif),ui-serif,Georgia,serif]",
  georgia: "font-[Georgia,'Times New Roman',serif]",
};

export function getResumeFontClass(font: ResumeDesign["font"]): string {
  return FONT_CLASS[font];
}

export function getEffectiveDesign(design: ResumeDesign): ResumeDesign {
  if (!design.atsFriendly) {
    return design;
  }

  return {
    ...design,
    primaryColor: "#111111",
    font:
      design.font === "lora" ||
      design.font === "source-serif" ||
      design.font === "georgia" ||
      design.font === "ibm-plex" ||
      design.font === "geist"
        ? design.font
        : "inter",
  };
}

export function getDensityScale(density: ResumeDesign["density"]): number {
  if (density === "compact") return 0.88;
  if (density === "spacious") return 1.14;
  return 1;
}
