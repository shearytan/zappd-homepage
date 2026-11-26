export type AnalyticsEvent =
  | "homepage_viewed"
  | "robot_idea_input_started"
  | "custom_prompt_entered"
  | "example_prompt_selected"
  | "robot_idea_submitted"
  | "waitlist_form_opened"
  | "waitlist_signup_succeeded"
  | "waitlist_signup_failed"
  | "model_interaction_started"
  | "wireframe_activated"
  | "component_explored"
  | "robot_card_created"
  | "card_downloaded"
  | "card_shared"
  | "share_link_copied";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

export function track(event: AnalyticsEvent): void {
  if (typeof window !== "undefined") window.plausible?.(event);
}
