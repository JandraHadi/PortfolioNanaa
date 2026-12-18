import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const publicDir = () => join(process.cwd(), 'public');

/**
 * Build-time check: does a file referenced as a public URL
 * (e.g. "/photo-01.jpeg") actually exist in /public?
 * Lets components show a graceful empty state until real files are added.
 */
export function publicFileExists(url: string): boolean {
  return existsSync(join(publicDir(), url.replace(/^\/+/, '')));
}

/**
 * Finds the CV PDF without hard-coding a name: looks in /public and /public/cv,
 * preferring a file with "cv" in its name. Returns a public URL or null.
 */
export function findCvPdf(): string | null {
  for (const dir of ['', 'cv']) {
    try {
      const pdfs = readdirSync(join(publicDir(), dir)).filter((f) => f.toLowerCase().endsWith('.pdf'));
      const pick = pdfs.find((f) => /cv/i.test(f)) ?? pdfs[0];
      if (pick) return `/${dir ? dir + '/' : ''}${pick}`;
    } catch {
      /* directory missing: keep looking */
    }
  }
  return null;
}
