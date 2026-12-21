/**
 * Smoke / reopen: launch Edge with the same persistent profile and report
 * whether the X session is still logged in.
 *
 * Usage (Windows): npm run open
 */
import { closeEdgeSession, launchEdgePersistent } from "../browser/edge.js";
import { openXAndCheckLogin } from "../browser/session.js";
import { EDGE_PROFILE_DIR } from "../config.js";

async function main(): Promise<void> {
  console.log("xAutoManage — open / smoke check");
  console.log(`Profile directory: ${EDGE_PROFILE_DIR}`);

  const session = await launchEdgePersistent({ headless: false });

  try {
    const status = await openXAndCheckLogin(session.context, session.page);

    console.log("");
    console.log(`loggedIn: ${status.loggedIn}`);
    console.log(`url:      ${status.currentUrl}`);
    console.log(`reason:   ${status.reason}`);
    console.log("");

    if (status.loggedIn) {
      console.log("Session reuse OK. Closing in a few seconds…");
      await new Promise((r) => setTimeout(r, 5_000));
    } else {
      console.error("Not logged in. Run: npm run login");
      process.exitCode = 1;
      await new Promise((r) => setTimeout(r, 3_000));
    }
  } finally {
    await closeEdgeSession(session);
  }
}

main().catch((err) => {
  console.error("open failed:", err);
  process.exitCode = 1;
});
