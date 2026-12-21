/**
 * Extension points for later milestones — NOT implemented yet.
 *
 * Roadmap hooks (do not call from login/open scripts):
 * - CommentMonitor: watch replies / mentions on your posts
 * - DoubaoReplier: generate reply text via Doubao AI
 * - ReciprocalEngager: like / comment back on engagers
 * - GrowthPlanner: soft growth actions (follow, engage targets)
 *
 * Keep browser session helpers in `src/browser/` and plug new modules here
 * so login / profile reuse stays shared.
 */

export type ExtensionContext = {
  /** Absolute path to the persistent Edge profile. */
  profileDir: string;
};

/** Placeholder — comment monitoring (milestone 2). */
export interface CommentMonitor {
  start(ctx: ExtensionContext): Promise<void>;
  stop(): Promise<void>;
}

/** Placeholder — Doubao AI replies (milestone 2). */
export interface DoubaoReplier {
  draftReply(input: { commentText: string; postContext?: string }): Promise<string>;
}

/** Placeholder — reciprocal engagement (milestone 3). */
export interface ReciprocalEngager {
  engageWith(userHandle: string): Promise<void>;
}

/** Placeholder — growth actions (milestone 4). */
export interface GrowthPlanner {
  runDailyBudget(): Promise<void>;
}

export const EXTENSIONS_IMPLEMENTED = false as const;
