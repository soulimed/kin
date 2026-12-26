export function getEnvVar(key: string, fallback?: string): string {
  const value =
    typeof process !== 'undefined' && process.env
      ? process.env[key]
      : undefined;
  if (value !== undefined && value !== '') return value;
  if (fallback !== undefined) return fallback;
  throw new Error(`Missing required env var: ${key}`);
}
