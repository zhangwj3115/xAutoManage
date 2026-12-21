import type { BrowserContext, Page } from "playwright";
import { X_HOME_URL, X_ORIGIN } from "../config.js";

export type LoginStatus = {
  loggedIn: boolean;
  reason: string;
  currentUrl: string;
};

/**
 * Heuristic check: auth_token cookie + not on a login/flow URL.
 * Does not scrape credentials; only inspects session cookies / URL.
 */
export async function detectLoginStatus(
  context: BrowserContext,
  page: Page,
): Promise<LoginStatus> {
  const currentUrl = page.url();
  const cookies = await context.cookies(X_ORIGIN);
  const hasAuthToken = cookies.some(
    (c) => c.name === "auth_token" && Boolean(c.value),
  );

  const onLoginFlow =
    /\/i\/flow\/login/i.test(currentUrl) ||
    /\/login/i.test(currentUrl) ||
    currentUrl.includes("redirect_after_login");

  if (hasAuthToken && !onLoginFlow) {
    return {
      loggedIn: true,
      reason: "Found auth_token cookie and page is not a login flow",
      currentUrl,
    };
  }

  if (hasAuthToken && onLoginFlow) {
    return {
      loggedIn: false,
      reason: "auth_token present but still on login flow — complete login in the browser",
      currentUrl,
    };
  }

  return {
    loggedIn: false,
    reason: "No auth_token cookie for x.com — not logged in",
    currentUrl,
  };
}

/** Navigate to X home (or stay if already there) and return login status. */
export async function openXAndCheckLogin(
  context: BrowserContext,
  page: Page,
): Promise<LoginStatus> {
  await page.goto(X_HOME_URL, { waitUntil: "domcontentloaded", timeout: 60_000 });
  // Give client-side redirects a moment (home → login when logged out)
  await new Promise((r) => setTimeout(r, 2_000));
  return detectLoginStatus(context, page);
}
