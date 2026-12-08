import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Server-side check that a file referenced from /public really exists.
 * Used so the site never renders a video player (or any other control)
 * for media that has not been supplied yet. Drop the file into /public
 * and rebuild — the control appears automatically.
 */
export function publicFileExists(publicPath: string): boolean {
  const relative = publicPath.replace(/^\/+/, "");
  if (!relative || relative.includes("..")) return false;
  return existsSync(path.join(process.cwd(), "public", relative));
}

export type HeroVideoSources = { mp4?: string; webm?: string } | null;

/** Hero background video, resolved from /public/videos at build/render time. */
export function resolveHeroVideo(): HeroVideoSources {
  const mp4 = publicFileExists("/videos/desmi-hero.mp4") ? "/videos/desmi-hero.mp4" : undefined;
  const webm = publicFileExists("/videos/desmi-hero.webm") ? "/videos/desmi-hero.webm" : undefined;
  return mp4 || webm ? { mp4, webm } : null;
}

/** Optional plant-tour film, shown in a modal only when the file exists. */
export function resolvePlantTourVideo(): string | null {
  return publicFileExists("/videos/desmi-plant-tour.mp4") ? "/videos/desmi-plant-tour.mp4" : null;
}
