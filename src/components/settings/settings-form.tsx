"use client";

import { useState } from "react";
import { toast } from "sonner";
import { updatePassword, updateProfile } from "@/features/auth/settings-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import type { ProfileRow } from "@/features/resumes/mappers";

export function SettingsForm({ profile }: { profile: ProfileRow }) {
  const [pending, setPending] = useState(false);

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-8 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your profile and password.</p>
      </div>

      <section className="rounded-2xl border p-5">
        <h2 className="font-medium">Profile</h2>
        <form
          className="mt-4 grid gap-3"
          action={async (formData) => {
            setPending(true);
            const result = await updateProfile(formData);
            setPending(false);
            if (result.error) toast.error(result.error);
            else toast.success(result.success ?? "Saved");
          }}
        >
          <Field label="Full name" htmlFor="fullName">
            <Input id="fullName" name="fullName" defaultValue={profile.full_name} required />
          </Field>
          <Field label="Email" htmlFor="email" hint="Email is managed by authentication and cannot be edited here.">
            <Input id="email" value={profile.email} readOnly disabled />
          </Field>
          <Button type="submit" disabled={pending}>
            Save profile
          </Button>
        </form>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="font-medium">Password</h2>
        <form
          className="mt-4 grid gap-3"
          action={async (formData) => {
            setPending(true);
            const result = await updatePassword(formData);
            setPending(false);
            if (result.error) toast.error(result.error);
            else toast.success(result.success ?? "Password updated");
          }}
        >
          <Field label="New password" htmlFor="password">
            <Input id="password" name="password" type="password" minLength={8} required />
          </Field>
          <Field label="Confirm password" htmlFor="confirmPassword">
            <Input id="confirmPassword" name="confirmPassword" type="password" minLength={8} required />
          </Field>
          <Button type="submit" disabled={pending}>
            Update password
          </Button>
        </form>
      </section>
    </div>
  );
}
