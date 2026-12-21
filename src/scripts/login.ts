/**
 * Interactive Edge login for X.
 * Opens Microsoft Edge with a persistent profile, navigates to X login,
 * waits for you to sign in manually, then verifies the session.
 *
 * Usage (Windows): npm run login
 */
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { closeEdgeSession, launchEdgePersistent } from "../browser/edge.js";
import { detectLoginStatus, openXAndCheckLogin } from "../browser/session.js";
import { EDGE_PROFILE_DIR, X_LOGIN_URL } from "../config.js";

async function waitForEnter(prompt: string): Promise<void> {
  const rl = readline.createInterface({ input, output });
  try {
    await rl.question(prompt);
  } finally {
    rl.close();
  }
}

async function main(): Promise<void> {
  console.log("xAutoManage — Edge login");
  console.log(`Profile directory: ${EDGE_PROFILE_DIR}`);
  console.log("Opening Microsoft Edge…\n");

  const session = await launchEdgePersistent({ headless: false });

  try {
    const existing = await openXAndCheckLogin(session.context, session.page);
    if (existing.loggedIn) {
      console.log("Already logged in with this profile.");
      console.log(`URL: ${existing.currentUrl}`);
      console.log(`Check: ${existing.reason}`);
      await waitForEnter(
        "\nPress Enter to close the browser (session stays in the profile)… ",
      );
      return;
    }

    console.log("Not logged in yet. Opening X login page…");
    await session.page.goto(X_LOGIN_URL, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });

    console.log(`
============================================================
  Complete login in the Edge window (username / password /
  2FA / email challenge — whatever X asks for).

  Credentials are NEVER read by this script.
  They stay only in the local Edge profile:
    ${EDGE_PROFILE_DIR}
============================================================
`);

    await waitForEnter(
      "After you are fully logged in and see the X home timeline, press Enter here… ",
    );

    // Refresh status from whatever page the user ended on
    let status = await detectLoginStatus(session.context, session.page);
    if (!status.loggedIn) {
      console.log("Still not detected as logged in — opening /home once more…");
      status = await openXAndCheckLogin(session.context, session.page);
    }

    if (status.loggedIn) {
      console.log("\nLogin OK — session saved in the Edge profile.");
      console.log(`URL: ${status.currentUrl}`);
      console.log(`Check: ${status.reason}`);
      console.log('\nNext: run `npm run open` to reuse this login without signing in again.');
    } else {
      console.error("\nLogin NOT detected.");
      console.error(`URL: ${status.currentUrl}`);
      console.error(`Check: ${status.reason}`);
      console.error("Keep the window open, finish login, then run `npm run login` again.");
      process.exitCode = 1;
    }

    await waitForEnter("\nPress Enter to close the browser… ");
  } finally {
    await closeEdgeSession(session);
  }
}

main().catch((err) => {
  console.error("login failed:", err);
  process.exitCode = 1;
});
