import type { SignupResult } from "@/lib/waitlist-contract";

export type SignupState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string }
  | { status: "success"; result: Extract<SignupResult, { status: "joined" | "already_joined" }> };

export type ExperienceState = {
  screen: "prompt" | "concept" | "signup" | "confirmed";
  draft: string;
  idea: string | null;
  email: string;
  robotName: string;
  signup: SignupState;
};

export const initialExperienceState: ExperienceState = {
  screen: "prompt",
  draft: "",
  idea: null,
  email: "",
  robotName: "",
  signup: { status: "idle" },
};

export type ExperienceAction =
  | { type: "draft_changed"; value: string }
  | { type: "suggestion_selected"; value: string }
  | { type: "idea_submitted" }
  | { type: "idea_edit_requested" }
  | { type: "signup_opened" }
  | { type: "signup_closed" }
  | { type: "email_changed"; value: string }
  | { type: "signup_started" }
  | { type: "signup_failed"; message: string }
  | { type: "signup_succeeded"; result: Extract<SignupResult, { status: "joined" | "already_joined" }> }
  | { type: "robot_name_changed"; value: string };

export function experienceReducer(state: ExperienceState, action: ExperienceAction): ExperienceState {
  switch (action.type) {
    case "draft_changed":
      return { ...state, draft: action.value };
    case "suggestion_selected":
      return { ...state, draft: action.value };
    case "idea_submitted": {
      const idea = state.draft.trim();
      return idea ? { ...state, idea, screen: "concept" } : state;
    }
    case "idea_edit_requested":
      return { ...state, screen: "prompt", draft: state.idea ?? "", idea: null };
    case "signup_opened":
      return state.signup.status === "submitting"
        ? state
        : { ...state, screen: "signup", signup: { status: "idle" } };
    case "signup_closed":
      return state.signup.status === "submitting"
        ? state
        : { ...state, screen: state.idea ? "concept" : "prompt" };
    case "email_changed":
      return { ...state, email: action.value };
    case "signup_started":
      return state.signup.status === "submitting" ? state : { ...state, signup: { status: "submitting" } };
    case "signup_failed":
      return { ...state, signup: { status: "error", message: action.message } };
    case "signup_succeeded":
      return {
        ...state,
        screen: "confirmed",
        signup: { status: "success", result: action.result },
      };
    case "robot_name_changed":
      return { ...state, robotName: action.value };
  }
}
