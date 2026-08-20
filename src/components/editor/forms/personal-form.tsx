"use client";

import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLiveForm } from "@/features/editor/use-live-form";
import { personalSchema } from "@/lib/validation/resume";
import { TARGET_POSITIONS, type PersonalInfo, type ResumePreferences } from "@/types/resume";

const RELOCATION_OPTIONS = [
  { value: "Possible", label: "Possible — 転勤可" },
  { value: "Possible depending on conditions", label: "Possible depending on conditions — 条件によっては転勤可" },
  { value: "Not possible", label: "Not possible — 転勤不可" },
] as const;

export function PersonalForm({
  value,
  preferences,
  onChange,
  onPreferencesChange,
  mode = "all",
}: {
  value: PersonalInfo;
  preferences: ResumePreferences;
  onChange: (value: PersonalInfo) => void;
  onPreferencesChange: (value: ResumePreferences) => void;
  revision: number;
  mode?: "all" | "basic" | "position";
}) {
  const form = useLiveForm(value, onChange, personalSchema);
  const { register, formState } = form;
  const errors = formState.errors;
  const toggle = (key: keyof ResumePreferences, checked: boolean) => {
    onPreferencesChange({ ...preferences, [key]: checked });
  };

  const positionFields = (
    <>
      <Field label="Desired position" htmlFor="title" hint="Shown on the Japan Resume as 希望職種." error={errors.title?.message}>
        <Input id="title" placeholder="Frontend Developer" {...register("title")} />
      </Field>
      <Field label="Target position category" hint="Used for job-matching analysis.">
        <Select
          value={preferences.targetPosition}
          onValueChange={(next) => next && onPreferencesChange({ ...preferences, targetPosition: next })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TARGET_POSITIONS.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Preferred work locations" htmlFor="desiredLocations">
        <Input id="desiredLocations" placeholder="Tokyo, Kanagawa" {...register("desiredLocations")} />
      </Field>
      <Field label="Relocation">
        <Select
          value={RELOCATION_OPTIONS.some((item) => item.value === value.relocation) ? value.relocation : undefined}
          onValueChange={(next) => {
            if (!next) return;
            onChange({ ...value, relocation: next });
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select relocation preference" />
          </SelectTrigger>
          <SelectContent>
            {RELOCATION_OPTIONS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {!RELOCATION_OPTIONS.some((item) => item.value === value.relocation) ? (
        <Field label="Relocation (custom)" htmlFor="relocationCustom">
          <Input id="relocationCustom" placeholder="Possible depending on conditions" {...register("relocation")} />
        </Field>
      ) : null}
    </>
  );

  if (mode === "position") {
    return (
      <form className="grid gap-3" onSubmit={(event) => event.preventDefault()}>
        {positionFields}
      </form>
    );
  }

  return (
    <form className="grid gap-3" onSubmit={(event) => event.preventDefault()}>
      <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
        <Input id="fullName" autoComplete="name" {...register("fullName")} />
      </Field>
      {mode === "all" ? (
        <Field label="Desired position" htmlFor="title" error={errors.title?.message}>
          <Input id="title" placeholder="Frontend Developer" {...register("title")} />
        </Field>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} />
        </Field>
      </div>
      <Field label="Current location" htmlFor="location" error={errors.location?.message}>
        <Input id="location" placeholder="City, Country" {...register("location")} />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="LinkedIn" htmlFor="linkedin" error={errors.linkedin?.message}>
          <Input id="linkedin" {...register("linkedin")} />
        </Field>
        <Field label="GitHub" htmlFor="github" error={errors.github?.message}>
          <Input id="github" {...register("github")} />
        </Field>
      </div>
      <Field label="Portfolio / website" htmlFor="website" error={errors.website?.message}>
        <Input id="website" placeholder="https://" {...register("website")} />
      </Field>
      <Field
        label="Profile photo URL"
        htmlFor="photoUrl"
        hint="Optional. Hidden automatically in ATS-friendly mode."
        error={errors.photoUrl?.message}
      >
        <Input id="photoUrl" {...register("photoUrl")} />
      </Field>

      {mode === "basic" ? (
        <div className="grid gap-3 rounded-lg border px-3 py-3">
          <p className="text-sm font-medium">Japanese name fields</p>
          <Field label="氏名" htmlFor="nativeName" hint="Japanese name if you use one.">
            <Input id="nativeName" {...register("nativeName")} />
          </Field>
          <Field label="ふりがな" htmlFor="kanaName">
            <Input id="kanaName" placeholder="ヤマダ タロウ" {...register("kanaName")} />
          </Field>
          <Field label="Japanese level" htmlFor="japaneseLevel" hint="Example: JLPT N4. Only enter a level you hold.">
            <Input id="japaneseLevel" {...register("japaneseLevel")} />
          </Field>
        </div>
      ) : (
        <details className="rounded-lg border px-3 py-2">
          <summary className="cursor-pointer text-sm font-medium">Japanese application fields</summary>
          <div className="grid gap-3 pt-3">
            <Field label="氏名" htmlFor="nativeName" hint="Japanese name if you use one.">
              <Input id="nativeName" {...register("nativeName")} />
            </Field>
            <Field label="ふりがな" htmlFor="kanaName">
              <Input id="kanaName" placeholder="ヤマダ タロウ" {...register("kanaName")} />
            </Field>
            <Field label="Japanese level" htmlFor="japaneseLevel" hint="Example: JLPT N4. Only enter a level you hold.">
              <Input id="japaneseLevel" {...register("japaneseLevel")} />
            </Field>
            <Field label="Preferred work locations" htmlFor="desiredLocations">
              <Input id="desiredLocations" placeholder="Tokyo, Kanagawa" {...register("desiredLocations")} />
            </Field>
            <Field label="Relocation" htmlFor="relocation">
              <Input id="relocation" placeholder="Possible depending on conditions" {...register("relocation")} />
            </Field>
          </div>
        </details>
      )}
      <details className="rounded-lg border px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium">Sensitive details (off the PDF unless you turn them on)</summary>
        <div className="grid gap-3 pt-3">
          <Field label="Date of birth" htmlFor="birthDate">
            <Input id="birthDate" type="date" {...register("birthDate")} />
          </Field>
          <Field label="Gender" htmlFor="gender">
            <Input id="gender" {...register("gender")} />
          </Field>
          <Field label="Nationality" htmlFor="nationality">
            <Input id="nationality" {...register("nationality")} />
          </Field>
          <Field label="Visa / residence status" htmlFor="visaStatus">
            <Input id="visaStatus" {...register("visaStatus")} />
          </Field>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show 氏名 on resume
            <Switch checked={preferences.showNativeName} onCheckedChange={(checked) => toggle("showNativeName", Boolean(checked))} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show ふりがな on resume
            <Switch checked={preferences.showKanaName} onCheckedChange={(checked) => toggle("showKanaName", Boolean(checked))} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show date of birth
            <Switch checked={preferences.showBirthDate} onCheckedChange={(checked) => toggle("showBirthDate", Boolean(checked))} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show gender
            <Switch checked={preferences.showGender} onCheckedChange={(checked) => toggle("showGender", Boolean(checked))} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show nationality
            <Switch checked={preferences.showNationality} onCheckedChange={(checked) => toggle("showNationality", Boolean(checked))} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Show visa status
            <Switch checked={preferences.showVisa} onCheckedChange={(checked) => toggle("showVisa", Boolean(checked))} />
          </label>
        </div>
      </details>
    </form>
  );
}
