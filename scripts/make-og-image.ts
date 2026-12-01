// Draws the link-preview image (public/og-image.png) shown when booksor.com is shared in messages and on social sites.
// Run once after changing the design: node scripts/make-og-image.ts
//
// It's laid out in HTML and screenshotted with headless Chrome, so it can use the site's own fonts (woff2,
// which resvg can't read). Set CHROME to the browser's path if it isn't in the usual macOS place.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'public', 'og-image.png');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH = 1200;
const HEIGHT = 630;

const font = (pkg: string, file: string) =>
  pathToFileURL(join(ROOT, 'node_modules', '@fontsource-variable', pkg, 'files', file)).href;

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: Literata; font-weight: 200 900; src: url(${font('literata', 'literata-latin-wght-normal.woff2')}); }
  @font-face { font-family: Literata; font-style: italic; font-weight: 200 900; src: url(${font('literata', 'literata-latin-wght-italic.woff2')}); }
  @font-face { font-family: Inter; font-weight: 100 900; src: url(${font('inter', 'inter-latin-wght-normal.woff2')}); }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 34px;
    background:
      radial-gradient(ellipse 70% 60% at 50% 42%, #fffdf8 0%, transparent 70%),
      #f6f1e7;
    color: #2b2520;
    font-family: Inter, sans-serif;
    text-align: center;
  }
  /* A thin frame, like a page edge */
  body::before {
    content: '';
    position: absolute;
    inset: 22px;
    border: 1.5px solid #e6dfd2;
    border-radius: 22px;
  }
  .brand { display: flex; align-items: center; gap: 14px; font-family: Literata; font-size: 40px; font-weight: 600; letter-spacing: -0.01em; }
  h1 { font-family: Literata; font-size: 92px; font-weight: 600; line-height: 1.04; letter-spacing: -0.025em; }
  h1 em { color: #8a3b2e; font-weight: 500; }
  .lead { color: #7a6f63; font-size: 29px; }
  .foot {
    position: absolute;
    bottom: 52px;
    display: flex;
    gap: 14px;
    color: #a8846a;
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
</style>
</head>
<body>
  <div class="brand">
    <svg viewBox="0 0 32 32" width="52" height="52">
      <path d="M4 7.5C4 6.7 4.7 6 5.5 6H13a3 3 0 0 1 3 3v17a2.5 2.5 0 0 0-2.5-2.5H5.5C4.7 23.5 4 22.8 4 22z" fill="#8a3b2e"/>
      <path d="M28 7.5C28 6.7 27.3 6 26.5 6H19a3 3 0 0 0-3 3v17a2.5 2.5 0 0 1 2.5-2.5h8c.8 0 1.5-.7 1.5-1.5z" fill="#8a3b2e" opacity=".65"/>
    </svg>
    Booksor
  </div>
  <h1>Read the Bible,<br><em>beautifully.</em></h1>
  <p class="lead">Search every verse, listen, highlight and share.</p>
  <div class="foot"><span>Free</span><span>·</span><span>No ads</span><span>·</span><span>No tracking</span></div>
</body>
</html>`;

const dir = mkdtempSync(join(tmpdir(), 'booksor-og-'));
try {
  const page = join(dir, 'og.html');
  writeFileSync(page, html);
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${WIDTH},${HEIGHT}`,
    '--virtual-time-budget=2000', // let the fonts load before the shot
    `--screenshot=${OUT}`,
    pathToFileURL(page).href,
  ], { stdio: 'ignore' });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`✓ og-image.png (${WIDTH}×${HEIGHT}, ${(statSync(OUT).size / 1024).toFixed(1)} KB)`);
