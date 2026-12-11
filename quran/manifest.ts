export type QuranFile = { name: string; lang: string; sha256: string; bytes: number };
export type Manifest = {
  format_version: number;
  released: string;
  built_at: string;
  checked_at: string;
  glyph_sha256: string;
  layout_sha256: string;
  files: QuranFile[];
};

const week = 7 * 24 * 60 * 60_000;

export type Decision =
  | { status: 200 | 304; file: QuranFile }
  | { status: 404; error: 'unavailable' | 'no_language' };

/** Quran Foundation's terms: never serve a copy last checked more than 7 days ago. */
export function decide(manifest: Manifest | null, lang: string, format: number, ifNoneMatch: string | null, now = Date.now()): Decision {
  if (!manifest || manifest.format_version !== format || !(now - Date.parse(manifest.checked_at) <= week)) {
    return { status: 404, error: 'unavailable' };
  }
  const file = manifest.files.find((f) => f.lang === lang);
  if (!file) return { status: 404, error: 'no_language' };
  return { status: ifNoneMatch === `"${file.sha256}"` ? 304 : 200, file };
}
