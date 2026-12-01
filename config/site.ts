export const baseURL = process.env.BASE_URL ?? 'https://somkidshop.com';

export function siteUrl(path: string) {
  return new URL(path, baseURL).toString();
}
