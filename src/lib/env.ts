const EXAMPLE_URL_PARTS = [
  "placeholder",
  "your-project",
  "example.supabase.co",
  "localhost",
];

const EXAMPLE_KEY_PARTS = ["your-anon-key", "placeholder", "example"];

function looksLikeExampleUrl(url: string): boolean {
  const normalized = url.toLowerCase();
  return EXAMPLE_URL_PARTS.some((part) => normalized.includes(part));
}

function looksLikeExampleKey(key: string): boolean {
  const normalized = key.toLowerCase();
  return EXAMPLE_KEY_PARTS.some((part) => normalized.includes(part)) || key.length < 40;
}

export function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
}

export function getSupabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
}

export function isSupabaseConfigured(): boolean {
  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey();
  if (!url || !key) {
    return false;
  }
  if (!url.startsWith("https://") || !url.includes(".supabase.co")) {
    return false;
  }
  if (looksLikeExampleUrl(url) || looksLikeExampleKey(key)) {
    return false;
  }
  return true;
}

export function getAppUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    "http://localhost:3000",
  ];

  for (const candidate of candidates) {
    const value = candidate?.trim();
    if (!value) continue;
    const href = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    try {
      return new URL(href).origin;
    } catch {
      continue;
    }
  }

  return "http://localhost:3000";
}

export function describeAuthError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (message.toLowerCase().includes("fetch")) {
    return "Could not reach Supabase. Check NEXT_PUBLIC_SUPABASE_URL in .env.local, then restart npm run dev.";
  }
  return message;
}
