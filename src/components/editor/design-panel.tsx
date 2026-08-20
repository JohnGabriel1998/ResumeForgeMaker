"use client";

import { COLOR_PRESETS, FONT_OPTIONS, getTemplateDesignDefaults, TEMPLATE_META } from "@/lib/resume/defaults";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { TEMPLATE_IDS, type ResumeDesign, type TemplateId } from "@/types/resume";

function SliderField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <span className="text-xs text-muted-foreground">{display}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(next) => {
          const selected = Array.isArray(next) ? next[0] : next;
          if (typeof selected === "number") onChange(selected);
        }}
      />
    </div>
  );
}

export function DesignPanel({
  design,
  onChange,
}: {
  design: ResumeDesign;
  onChange: (design: ResumeDesign | ((prev: ResumeDesign) => ResumeDesign)) => void;
}) {
  const patch = (partial: Partial<ResumeDesign>) => onChange({ ...design, ...partial });

  return (
    <div className="grid gap-6">
      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">Design</h2>
        <Field label="Template">
          <Select
            value={design.template}
            onValueChange={(value) => {
              if (value) patch({ ...getTemplateDesignDefaults(value as TemplateId) });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEMPLATE_IDS.map((id) => (
                <SelectItem key={id} value={id}>
                  {TEMPLATE_META[id].name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <p className="text-xs text-muted-foreground">{TEMPLATE_META[design.template].description}</p>
      </section>

      <Separator />

      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">Typography</h2>
        <Field label="Font">
          <Select
            value={design.font}
            onValueChange={(value) => {
              if (value) patch({ font: value as ResumeDesign["font"] });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_OPTIONS.map((font) => (
                <SelectItem key={font.id} value={font.id}>
                  {font.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <SliderField
          label="Body size"
          value={design.fontSize}
          min={8}
          max={13}
          step={0.5}
          display={`${design.fontSize}pt`}
          onChange={(fontSize) => patch({ fontSize })}
        />
        <SliderField
          label="Heading size"
          value={design.headingSize}
          min={10}
          max={18}
          step={0.5}
          display={`${design.headingSize}pt`}
          onChange={(headingSize) => patch({ headingSize })}
        />
        <SliderField
          label="Line height"
          value={design.lineHeight}
          min={1.2}
          max={1.8}
          step={0.05}
          display={design.lineHeight.toFixed(2)}
          onChange={(lineHeight) => patch({ lineHeight })}
        />
      </section>

      <Separator />

      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">Colors</h2>
        <Field label="Primary color">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={design.primaryColor}
              onChange={(event) => patch({ primaryColor: event.target.value })}
              className="size-8 cursor-pointer rounded-md border bg-transparent p-0.5"
              aria-label="Primary color"
            />
            <span className="text-xs text-muted-foreground">{design.primaryColor}</span>
          </div>
        </Field>
        <div className="flex flex-wrap gap-2">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={`Use ${color}`}
              onClick={() => patch({ primaryColor: color })}
              className="size-6 rounded-full border"
              style={{ background: color }}
            />
          ))}
        </div>
      </section>

      <Separator />

      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">Spacing</h2>
        <SliderField
          label="Section spacing"
          value={design.sectionSpacing}
          min={8}
          max={28}
          step={1}
          display={`${design.sectionSpacing}px`}
          onChange={(sectionSpacing) => patch({ sectionSpacing })}
        />
        <SliderField
          label="Page margins"
          value={design.pageMargin}
          min={12}
          max={24}
          step={1}
          display={`${design.pageMargin}mm`}
          onChange={(pageMargin) => patch({ pageMargin })}
        />
      </section>

      <Separator />

      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">Layout</h2>
        <Field label="Density">
          <Select
            value={design.density}
            onValueChange={(value) => {
              if (value) patch({ density: value as ResumeDesign["density"] });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="compact">Compact</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="spacious">Spacious</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <div className="flex items-start justify-between gap-3 rounded-lg border p-3">
          <div>
            <p className="text-sm font-medium">ATS-friendly</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Removes decorative layout, icons, and low-contrast styling so applicant tracking systems can parse the text more reliably.
            </p>
          </div>
          <Switch
            checked={design.atsFriendly}
            onCheckedChange={(checked) => patch({ atsFriendly: Boolean(checked) })}
            aria-label="ATS-friendly mode"
          />
        </div>
      </section>
    </div>
  );
}
