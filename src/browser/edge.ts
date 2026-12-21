import fs from "node:fs";
import {
  chromium,
  type BrowserContext,
  type Page,
} from "playwright";
import { EDGE_PROFILE_DIR, HEADLESS } from "../config.js";

export type EdgeSession = {
  context: BrowserContext;
  page: Page;
  profileDir: string;
};

/**
 * Launch Microsoft Edge with a persistent user profile so cookies / login
 * survive across runs. Prefer channel `msedge` (installed Edge on Windows).
 */
export async function launchEdgePersistent(
  options: { headless?: boolean } = {},
): Promise<EdgeSession> {
  const headless = options.headless ?? HEADLESS;
  fs.mkdirSync(EDGE_PROFILE_DIR, { recursive: true });

  const context = await chromium.launchPersistentContext(EDGE_PROFILE_DIR, {
    channel: "msedge",
    headless,
    viewport: { width: 1280, height: 800 },
    locale: "zh-CN",
    args: [
      // Reduce first-run / profile noise on a fresh user-data-dir
      "--disable-features=TranslateUI",
      "--no-first-run",
      "--no-default-browser-check",
    ],
  });

  const page = context.pages()[0] ?? (await context.newPage());
  return { context, page, profileDir: EDGE_PROFILE_DIR };
}

export async function closeEdgeSession(session: EdgeSession): Promise<void> {
  await session.context.close();
}
