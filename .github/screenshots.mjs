// Screenshots of a kit installed in the throwaway PNeX of the CI: its page in Kits,
// then each dashboard it brought. The person is signed in by the tokens of
// ~/.config/pnex/session.json, put where the app reads them.
// Usage: node screenshots.mjs <kit name> <organisation id> <folder>
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';

const [kit, org, out] = process.argv.slice(2);
const base = 'http://localhost:5150';
const session = JSON.parse(readFileSync(`${homedir()}/.config/pnex/session.json`, 'utf8'));
mkdirSync(out, { recursive: true });

const res = await fetch(`${base}/api/v1/dashboards?limit=20`, {
  headers: { authorization: `Bearer ${session.access_token}`, 'x-org-id': org },
});
if (!res.ok) throw new Error(`dashboards: ${res.status} ${await res.text()}`);
const { results } = await res.json();
// No Kits page: the throwaway PNeX has no tap, so it would show nothing.
const pages = results.map((d) => [`dashboard-${d.id}`, `/dashboards?id=${d.id}`]);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript((s) => {
  localStorage.setItem('pnex.access_token', s.access_token);
  localStorage.setItem('pnex.refresh_token', s.refresh_token);
  localStorage.setItem('pnex.org', s.org);
  localStorage.setItem('pnex.locale', 'en-US');
}, { ...session, org: String(org) });
for (const [name, path] of pages) {
  await page.goto(base + path);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  console.log(`${out}/${name}.png`);
}
await browser.close();
