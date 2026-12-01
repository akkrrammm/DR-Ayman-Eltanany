// Runs before every build. Next keeps the responses of fetches made while
// pre-rendering in .next/cache/fetch-cache and reuses them in later builds —
// and hosts like Vercel restore .next/cache between deploys. The site's
// content comes from the CMS through fetch, so a stale entry would publish
// old content after an edit. Clearing it makes every build read the CMS fresh.
import { rmSync } from "node:fs";
import { join } from "node:path";

rmSync(join(process.cwd(), ".next", "cache", "fetch-cache"), { recursive: true, force: true });
