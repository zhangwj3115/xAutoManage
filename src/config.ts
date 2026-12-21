import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Project root (repo root). */
export const PROJECT_ROOT = path.resolve(__dirname, "..");

/**
 * Persistent Microsoft Edge user-data directory.
 * Default: `<project>/.xautomanage/edge-profile`
 * Override with env `XAUTOMANAGE_PROFILE_DIR` (absolute path recommended on Windows).
 */
export const EDGE_PROFILE_DIR =
  process.env.XAUTOMANAGE_PROFILE_DIR?.trim() ||
  path.join(PROJECT_ROOT, ".xautomanage", "edge-profile");

/** X (Twitter) home URL used for login / session checks. */
export const X_HOME_URL = "https://x.com/home";

/** X login entry URL. */
export const X_LOGIN_URL = "https://x.com/i/flow/login";

/** X site origin for cookie / URL checks. */
export const X_ORIGIN = "https://x.com";

export const HEADLESS = process.env.XAUTOMANAGE_HEADLESS === "true";
