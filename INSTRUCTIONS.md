# Build Zappd — AI Robotics Pre-Launch Website

## 1. Project overview

Build a beautiful, futuristic, responsive, production-ready waitlist website for **Zappd**.

**Product:** Zappd is an AI-powered robotics creation platform. Our vision is to become "Lovable for Robotics"—a place where anyone can describe what they want to build and eventually generate, customize, and develop robotics designs using AI.

**Brand message:**
- Headline: **From prompt to robot.**
- Eyebrow: **THE FUTURE OF ROBOT BUILDING**
- Subheadline: **Describe the robot you imagine. Help shape the future of building with AI.**
- Main CTA: **Join the Waitlist**

We are currently pre-launch. We do not have a functional CAD generation or robotics creation engine.

The purpose of this website is to:
1. Introduce Zappd's vision.
2. Capture emails from interested users.
3. Collect ideas about the robots people want to build.
4. Create an engaging, interactive experience before launch.
5. Encourage visitors to share their robot ideas with others.

**This is not an electronics education platform. It is an AI-powered robotics creation platform.**

## 2. Design philosophy

The website should feel like a combination of:

- Tony Stark's futuristic robotics engineering laboratory.
- Lovable's simple and intuitive AI creation experience.
- A premium, minimalist engineering design tool.
- An interactive 3D robotics workspace.

The interface should feel cinematic, precise, and sophisticated, but remain exceptionally easy to use.

Avoid traditional SaaS landing-page templates.

Avoid excessive feature grids, stock photos, generic AI gradients, and unnecessary marketing sections.

The homepage should feel like a real robotics workspace rather than an advertisement.

### Brand colors

Use the following palette consistently:

| Purpose | Hex |
|---|---|
| Primary vibrant yellow | `#FFE44D` |
| Secondary warm yellow | `#FFD43B` |
| Main background | `#090909` |
| Panel background | `#14130F` |
| Elevated panels | `#1C1A15` |
| Primary text | `#F5F5F0` |
| Secondary text | `#A5A5A0` |
| Muted borders | `#3C3726` |
| Selected outlines | `#FFE44D` |

The visual balance should be approximately 90% black, charcoal, and neutral tones, with yellow used strategically for actions, indicators, highlights, and interactions.

Avoid large areas of saturated yellow.

### Typography

- Main font: Geist or Space Grotesk.
- Technical labels: JetBrains Mono or IBM Plex Mono.
- Large, bold, clean headlines.
- Small uppercase monospaced engineering labels.
- Excellent readability and generous spacing.

### Visual details

- Subtle technical grids.
- Hairline borders.
- Delicate yellow glows.
- Smooth interface transitions.
- Floating engineering panels.
- Small CAD-style labels and crosshairs.
- Subtle depth and shadows.
- Rounded corners, but not overly soft or playful.

No excessive sci-fi effects, flashing interfaces, or visually distracting animations.

## 3. Homepage structure

Build a minimalist, primarily single-screen desktop experience.

The layout should consist of:

**A. Minimal navigation**

- Zappd wordmark on the left.
- Yellow accent on the period: `zappd.`
- "Join Waitlist" button on the right.
- No unnecessary menu items.
- Navigation remains accessible on mobile.

**B. Hero headline**

Centered at the upper portion of the page.

Eyebrow:
`THE FUTURE OF ROBOT BUILDING`

Headline:
`From prompt to robot.`

Subheadline:
`Describe the robot you imagine. Help shape the future of building with AI.`

Keep the copy minimal.

**C. Central robotics visualization**

The main visual centerpiece of the website.

This should resemble a futuristic engineering CAD viewport.

Show a beautiful 3D robotic assembly, ideally a white or metallic robot with visible joints, actuators, and mechanical details.

Use an existing, legally reusable GLB/GLTF robot asset if available.

If a suitable asset is not available, create a tasteful procedural robotic arm from 3D primitives as a fallback. Do not pretend this is a real production CAD assembly.

The visualization should dominate the center of the page.

**D. Floating robot idea prompt**

Position a prominent input panel near the bottom of the robotics visualization.

Example placeholder:
`What robot would you like to build?`

Include an input field with a yellow action button.

Below it, display a few clickable idea suggestions.

**E. Small footer**

Minimal footer containing:
- Zappd branding
- Copyright
- Contact or social links when configured
- Privacy policy

No large marketing sections are necessary.

## 4. Interactive 3D robotics viewer

Create a lightweight, responsive 3D experience.

Preferred technologies:
- React Three Fiber
- Three.js
- Drei where useful

Features:

1. Slowly rotating robot model on initial load.
2. Mouse drag to rotate the model.
3. Zoom with sensible limits.
4. Smooth camera movement.
5. Optional wireframe toggle.
6. Optional exploded assembly mode if the selected asset supports separate components.
7. Subtle yellow highlights on interactive components.
8. Small technical labels around selected parts.

Example labels:
- `JOINT_01`
- `GRIPPER`
- `BASE_ASSEMBLY`

Only show component names and technical details that actually correspond to the model. Do not invent torque specifications, dimensions, or manufacturing data.

The viewer should look like an advanced robotics engineering environment, not a video game.

Keep animations smooth and restrained.

On mobile, simplify the 3D presentation to maintain performance. Provide a static fallback if WebGL is unavailable.

Honor reduced-motion accessibility settings.

## 5. The signature experience: Prompt-to-Robot Teaser

This is the central interaction.

Visitors should be able to describe a robot idea even though the actual creation engine is not available.

**Important: This is an idea submission experience, NOT real robot or CAD generation.**

### Step 1 — Visitor describes a robot

Show the prompt:

`What would you build if you could build anything?`

Allow visitors to type their ideas.

Example:
"A small robot that sorts my LEGO pieces by color."

Underneath the input, provide three or four optional suggestions:

- A robotic arm that organizes my desk
- A small autonomous exploration rover
- A robot that waters my plants
- A robotic creature that reacts to music

Clicking a suggestion populates the prompt field.

The action button should say:

**Save my robot idea**

Do not label it "Generate Robot" or "Generate CAD."

Also provide an obvious way for people to join the waitlist without submitting an idea.

### Step 2 — Concept acknowledgment

When a visitor submits their idea, smoothly transition the workspace into a concept acknowledgment state.

Do not fake CAD generation or show an artificial AI loading sequence.

Display their original idea in a beautifully styled technical panel.

Example:

`ZAPPD / YOUR CONCEPT`

**Every robot starts with an idea.**

Your idea:
"A robot that sorts LEGO bricks by color and shape."

Status:
`IDEA CAPTURED`

Include a subtle yellow outline animation or technical scanning effect to make the moment feel rewarding.

This animation is purely visual, not presented as processing a CAD model.

The background robot can remain visible, slightly dimmed.

Show a CTA:

**Save my idea & join the waitlist**

### Step 3 — Waitlist registration

Open a beautiful floating signup modal or panel inside the same environment.

Headline:
**Your future robot starts here.**

Description:
"We're building Zappd to make robotics creation accessible through AI. Join the waitlist to get early access when we're ready."

Form fields:
- Email address (required)
- Original robot idea (automatically associated if supplied)
- Optional consent checkbox where appropriate

Button:
**Join the Waitlist**

Allow direct waitlist registration without a robot idea.

Form requirements:
- Validate email input.
- Display loading, success, and error states.
- Store submissions in a real backend/database.
- Prevent accidental duplicate submissions.
- Apply appropriate spam and rate-limit protection.
- Do not disclose visitor emails publicly.
- Only report successful registration after the backend confirms it.

### Step 4 — Personalized confirmation

After a successful signup, transition to:

**You're on the list.**

Subheadline:
"Your robot-building journey starts here."

If the visitor supplied a robot idea, invite them to name the robot.

Input:
`Give your future robot a name`

Example:
`BRICKBOT-01`

Then show a shareable robot concept card.

## 6. Shareable robot concept cards

This is an important part of our organic growth strategy.

After registering, visitors should be able to create a personalized concept card.

The card should use Zappd's visual identity:

- Near-black background.
- Vibrant yellow accents.
- Clean engineering typography.
- Minimal futuristic technical decoration.
- A simple geometric robot icon or neutral illustration.
- User-supplied project name and description.

Example card:

`ZAPPD / FUTURE BUILDER`

**MY FUTURE ROBOT**

**BRICKBOT-01**

"A robot that sorts LEGO bricks by color and shape."

`AN IDEA WAITING TO BE BUILT`

**From prompt to robot.**

`joinzappd.com`

The design should look premium enough that people want to share it on Instagram Stories, X, Threads, and LinkedIn.

### Card functionality

- User can edit the robot name.
- Card updates live.
- User can download the card as a PNG.
- Support a portrait social format, ideally 1080×1350.
- Allow sharing through the Web Share API when supported.
- Provide a fallback copy-to-clipboard action.
- Include Zappd's branding and site URL.

Use frontend rendering rather than generative AI.

Do not generate a robot CAD model or pretend an actual design was created.

For people who join without submitting an idea, display a generic **Future Robot Builder** share card.

### Optional referral links

If straightforward to implement securely, support a unique referral link for each signup.

Track referral signups without exposing personal email addresses or private robot ideas.

Publicly sharing a submitted idea must require the visitor's explicit choice.

Do not delay the basic waitlist launch just to build advanced referrals.

## 7. Animations and micro-interactions

Use subtle, purposeful animations.

Examples:
- Smooth hero entrance.
- Robot slowly rotating.
- Yellow border glow on input focus.
- Smooth transitions between concept and signup states.
- Prompt panel morphing into a concept panel.
- Technical lines gently tracing around UI elements.
- Card appearing with a subtle reveal.
- Responsive hover and press feedback.

Use Framer Motion / Motion if compatible with the existing project.

Animations should never block signup or require users to wait for an artificial generation process.

## 8. Backend and database

First inspect the existing repository and reuse its framework, UI system, and backend infrastructure where possible.

Do not unnecessarily replace the existing stack.

If this is a new project, a reasonable default is:
- Next.js with TypeScript
- Tailwind CSS
- React Three Fiber / Three.js
- Motion for transitions
- Supabase for waitlist storage

Use a secure server-side API for signup.

Suggested waitlist data:

- `id`
- `email`
- `robot_idea` (nullable)
- `robot_name` (nullable)
- `created_at`
- `referral_code` (if implemented)
- `referred_by` (nullable)
- `source`
- `consent_status`
- `consent_timestamp` (when applicable)

Requirements:
- Normalize emails.
- Enforce unique emails.
- Handle existing signups gracefully.
- Validate and length-limit all user input.
- Never expose database service credentials in the browser.
- Restrict database access appropriately.
- Provide a clear privacy notice.
- Do not publish personal information without permission.
- Implement actual persistent signup handling, not mock local state.

If credentials are unavailable, create the integration with clearly documented environment variables and a visible development-only state. Do not falsely display successful registration.

## 9. Product analytics

Track the following events:

- Homepage viewed
- Robot idea input started
- Example prompt selected
- Robot idea submitted
- Waitlist form opened
- Waitlist signup succeeded
- Waitlist signup failed
- Robot card created
- Card downloaded
- Share link copied or shared

Measure:
- Unique visitors
- Waitlist conversion rate
- Number of ideas submitted
- Most common robot idea categories
- Signup rate with and without an idea
- Sharing rate

Analytics must respect privacy and any applicable consent requirements.

The objective is to understand what prospective users actually want to build.

## 10. Responsive design

Desktop:
- Primarily one-screen layout.
- Large central robot viewport.
- Prompt input floating within the viewport.
- Headline clearly visible.
- Waitlist button accessible immediately.

Mobile:
- Compact navigation.
- Shorter headline spacing.
- Optimized robot viewer or static fallback.
- Prompt input clearly visible.
- Comfortable touch targets.
- Signup form that works with mobile keyboards.
- No horizontal overflow.
- Smooth performance on mid-range devices.

The mobile version should feel intentionally designed, not simply a squeezed desktop page.

## 11. UX and content rules

Zappd is pre-launch.

Never imply that users can currently generate working CAD models, simulate robots, or build functioning robot assemblies.

Avoid:
- "Your CAD model is ready."
- "Robot generation complete."
- Fake model generation progress.
- Fabricated testimonials.
- Fake waitlist counts.
- Fake robot specifications.
- Unimplemented buttons that appear functional.

Use honest language such as:
- "Share your robot idea."
- "Join the waitlist."
- "Your idea has been saved."
- "Be among the first to try Zappd."
- "An idea waiting to be built."

Keep the experience exciting without misrepresenting current functionality.

## 12. Final deliverable

Build a polished, working pre-launch website, not only a static visual mockup.

Deliver:
1. Responsive homepage.
2. Central robot visualization.
3. Interactive prompt-to-idea experience.
4. Working email waitlist integration.
5. Concept acknowledgment.
6. Personalized share-card editor.
7. Downloadable PNG cards.
8. Basic event tracking.
9. Loading, error, empty, and success states.
10. Setup documentation and environment configuration.

Provide reusable components and clear separation between the 3D visualization, the waitlist flow, and the share-card system.

Test the complete signup journey, including duplicate emails, database failures, mobile layouts, keyboard navigation, and share-card export.

## 13. Implementation priorities

Build in this order:

**Phase 1:** Visual identity, layout, and homepage.

**Phase 2:** Interactive robot viewer and prompt input.

**Phase 3:** Backend waitlist registration and idea storage.

**Phase 4:** Personalized shareable concept cards.

**Phase 5:** Micro-interactions, responsiveness, analytics, and final polish.

The website must be functional even without CAD generation, AI inference, or a robotics simulation engine.

## Final design goal

When somebody opens Zappd, they should feel like they've entered a futuristic robotics design studio.

Within seconds, they should understand the vision:

**From prompt to robot.**

They can describe something they've always wanted to build, register their interest, and share their future robot concept.

The experience should be memorable, beautiful, simple, and conversion-focused.

**Make it feel like the future of building robots is beginning—even though we're still building the technology behind it.**