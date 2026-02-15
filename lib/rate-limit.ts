const WINDOW_MS = 60_000;

const store = new Map<string, number[]>();

function prune(key: string) {
  const now = Date.now();
  const timestamps = store.get(key) ?? [];
  const valid = timestamps.filter((t) => now - t < WINDOW_MS);
  if (valid.length === 0) store.delete(key);
  else store.set(key, valid);
  return valid;
}

export function isRateLimited(key: string, maxPerWindow: number): boolean {
  const valid = prune(key);
  if (valid.length >= maxPerWindow) return true;
  valid.push(Date.now());
  store.set(key, valid);
  return false;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}
