import { describe, expect, it } from "vitest";
import { experienceReducer, initialExperienceState } from "@/lib/experience-state";
import { signupInputSchema } from "@/lib/waitlist-contract";

describe("signup input boundary", () => {
  it("normalizes email and trims an optional idea", () => {
    expect(signupInputSchema.parse({ email: "  Builder@Example.COM ", robotIdea: "  A garden rover  " })).toEqual({
      email: "builder@example.com",
      robotIdea: "A garden rover",
    });
  });

  it("rejects invalid addresses and ideas beyond the advertised limit", () => {
    expect(signupInputSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
    expect(signupInputSchema.safeParse({ email: "a@example.com", robotIdea: "x".repeat(501) }).success).toBe(false);
  });

  it("does not emit an empty optional idea", () => {
    expect(signupInputSchema.parse({ email: "a@example.com", robotIdea: "  " })).toEqual({ email: "a@example.com" });
  });
});

describe("waitlist experience state", () => {
  it("keeps the selected idea through signup and only confirms after backend acknowledgment", () => {
    const idea = "A rover for the moon";
    const selected = experienceReducer(initialExperienceState, { type: "suggestion_selected", value: idea });
    const concept = experienceReducer(selected, { type: "idea_submitted" });
    expect(concept.screen).toBe("concept");
    expect(concept.idea).toBe(idea);

    const signup = experienceReducer(concept, { type: "signup_opened" });
    expect(signup.screen).toBe("signup");
    const failed = experienceReducer(signup, { type: "signup_failed", message: "Storage unavailable" });
    expect(failed.screen).toBe("signup");
    expect(failed.signup).toEqual({ status: "error", message: "Storage unavailable" });

    const confirmed = experienceReducer(failed, { type: "signup_succeeded", result: { status: "joined" } });
    expect(confirmed.screen).toBe("confirmed");
    expect(confirmed.idea).toBe(idea);
  });

  it("supports a direct waitlist path without an idea", () => {
    const signup = experienceReducer(initialExperienceState, { type: "signup_opened" });
    const confirmed = experienceReducer(signup, { type: "signup_succeeded", result: { status: "joined" } });
    expect(confirmed.screen).toBe("confirmed");
    expect(confirmed.idea).toBeNull();
  });
});
