/** Canonical site origin (no trailing slash). Override with NEXT_PUBLIC_SITE_URL in env. */
export const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://zenitude.ai";

export function absoluteUrl(path: string): string {
    const p = path.startsWith("/") ? path : `/${path}`;
    return `${siteUrl}${p}`;
}
