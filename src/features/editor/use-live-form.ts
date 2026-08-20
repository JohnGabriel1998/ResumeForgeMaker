"use client";

import { useEffect, useRef } from "react";
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Resolver,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodType } from "zod";

export function useLiveForm<T extends FieldValues>(
  value: T,
  onChange: (value: T) => void,
  schema: ZodType<T>,
): UseFormReturn<T> {
  const form = useForm<T>({
    defaultValues: value as DefaultValues<T>,
    resolver: zodResolver(schema as never) as Resolver<T>,
    mode: "onBlur",
  });
  const skip = useRef(true);

  useEffect(() => {
    const subscription = form.watch((data) => {
      if (skip.current) {
        skip.current = false;
        return;
      }
      onChange(data as T);
    });
    return () => subscription.unsubscribe();
  }, [form, onChange]);

  return form;
}
