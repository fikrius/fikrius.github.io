// Runs after `next build`. GitHub Pages cannot send security headers, so this
// writes a Content-Security-Policy into each exported page. Only this site's
// own files, and the exact inline scripts Next.js generated, may run.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";

for (const name of (await readdir("out", { recursive: true })).filter((f) => f.endsWith(".html"))) {
  const file = `out/${name}`;
  const html = await readFile(file, "utf8");
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attributes)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...hashes].join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  const tag = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  if (!/<head[^>]*>/.test(html)) throw new Error(`${file} has no <head>`);
  await writeFile(file, html.replace(/<head[^>]*>/, (head) => head + tag));
  console.log(`CSP added to ${name}, ${hashes.size} inline scripts`);
}
