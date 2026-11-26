# First ten articles research record

## Publication update

On 2026-11-26, the founder requested publication of all ten articles. Their frontmatter now has `draft: false`, and the article registry records that authorization. All ten article routes return HTTP 200 locally, the blog lists them, and the homepage displays the latest three. The production build includes all ten article paths. No public hosting deployment was performed; no hosting deployment configuration was found in this workspace. The research and draft-validation record below describes the original delivery and is retained as history. Publication authorization does not constitute independent technical review.

Verified 2026-11-26. All articles are local drafts pending human review. The latest request to write ten articles overrides the setup-only phase in BLOG_INSTRUCTIONS.md. No application changes, image assets, publication or Sanity work form part of this batch. BLOG_INSTRUCTIONS.md supplied the founder's editorial guidance; no existing zappd-editorial production documents were found. RTK.md was absent. The existing content/blog directory contained only .gitkeep.

Primary pages were opened and read through the web tool. ROS public documentation blocked access; official raw repository sources supplied the supported interface claims instead. Other attempted ROS paths returned 404 and are not cited. Documentation tracking latest/main/rolling is mutable and should be checked again before publication. Historical research is explicitly dated. No experiments or hardware builds were performed. Illustrative cases and calculations are editorial examples, not measured results.

The articles are narrative synthesis. Their recommendations are editorial interpretations, not findings attributed to the sources. Sources provide the narrow mechanisms and documented configurations named below. Human review must assess technical interpretation, voice, intended audience and citation placement. No independent approval is claimed.

## 001 The missing abstraction layer in robotics

Draft: `content/blog/the-missing-abstraction-layer-in-robotics.md`

Central argument: Easier robot creation needs interfaces that preserve engineering assumptions, not merely interfaces that accept ordinary language.

Verified claims and limits: ROS separates stream/request/ongoing-task interfaces. CadQuery layers simplify lower level geometry operations. Proposed cross-tool assumption tracking and revision criteria are editorial interpretations, not available Zappd capabilities.

Primary URLs read:
- https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/Interfaces-Topics-Services-Actions.rst
- https://cadquery.readthedocs.io/en/latest/primer.html

Suggested visual: Conceptual assumption-and-revision diagram. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 002 What vision-language-action models actually generalize

Draft: `content/blog/what-vision-language-action-models-generalize.md`

Central argument: RT-2 and the original OpenVLA show why robot generalization needs a more precise vocabulary than understanding the world.

Verified claims and limits: RT-2 co-fine-tunes robot trajectories and web vision-language tasks using action tokens. Original OpenVLA has 7B parameters and 970k trajectories. Its project separates direct WidowX/Google evaluation and adapted Franka examples. No current ranking claimed.

Primary URLs read:
- https://robotics-transformer2.github.io/
- https://openvla.github.io/

Suggested visual: Documented comparison of original research evaluation axes, redrawn with attribution. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 003 Text-to-CAD must preserve design intent

Draft: `content/blog/text-to-cad-must-preserve-design-intent.md`

Central argument: A useful generated part needs editable relationships and explicit assumptions as well as a convincing shape.

Verified claims and limits: CadQuery uses OpenCascade BREP. Sketch documentation lists geometric constraints and labels the 2D constraint solver experimental. Bracket and manufacturing scenarios are hypothetical, not validated designs.

Primary URLs read:
- https://cadquery.readthedocs.io/en/latest/primer.html
- https://cadquery.readthedocs.io/en/latest/sketch.html

Suggested visual: Conceptual parameterized bracket, explicitly unvalidated. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 004 The mechanical intelligence inside a robot gripper

Draft: `content/blog/mechanical-intelligence-in-robot-grippers.md`

Central argument: Yale OpenHand shows how compliance and underactuation can simplify grasping while creating specific limits.

Verified claims and limits: Model T uses four underactuated compliant fingers and one actuator through a pulley differential. OpenHand documents tendon-driven designs and mixed printed/cast fabrication. No universal grasping claim or force specification is repeated.

Primary URLs read:
- https://www.eng.yale.edu/grablab/openhand/model_t.html
- https://www.eng.yale.edu/grablab/openhand/

Suggested visual: Documented Model T pulley/finger diagram, permissions and attribution required. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 005 ROS 2 for software engineers who need the robot to finish

Draft: `content/blog/ros-2-for-software-engineers.md`

Central argument: Topics, services and actions describe different conversations. Their distinction helps software engineers reason about robot behavior.

Verified claims and limits: ROS interface source defines topics/services/actions. Action source documents goal feedback and cancellation/preemption. Timing examples and suggested observation age policy are editorial engineering reasoning; no real-time guarantee.

Primary URLs read:
- https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/Interfaces-Topics-Services-Actions.rst
- https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/interfaces/About-Actions.rst

Suggested visual: Conceptual sorter message lifecycle. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 006 What simulation can tell you before the robot touches anything

Draft: `content/blog/simulation-and-the-reality-gap.md`

Central argument: Contact models and domain randomization are useful because their assumptions can be examined, not because simulation certifies reality.

Verified claims and limits: MuJoCo 3.3.0 documents soft contact and compares model approximations. Tobin 2017 full paper describes visual randomization, localization and grasping experiments. Visual and dynamics transfer are distinguished. No reproduced performance numbers claimed.

Primary URLs read:
- https://mujoco.readthedocs.io/en/3.3.0/computation/
- https://arxiv.org/html/1703.06907v1

Suggested visual: Conceptual simulator assumptions and physical comparison loop. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 007 Open-source robotics needs more than a code license

Draft: `content/blog/open-source-robotics-needs-more-than-code.md`

Central argument: LeRobot and OpenVLA illustrate why code, model weights, data and hardware need separate provenance records.

Verified claims and limits: LeRobot v0.4.0 LICENSE is Apache-2.0. OpenVLA README separates MIT code from base-model restrictions for its checkpoints. Artifact manifest is a proposed workflow, not legal clearance. Need exact revision pin for OpenVLA before publication.

Primary URLs read:
- https://raw.githubusercontent.com/huggingface/lerobot/v0.4.0/LICENSE
- https://github.com/openvla/openvla#pretrained-vlas

Suggested visual: Conceptual artifact provenance table. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 008 Anatomy of the SO-101 open robot arm

Draft: `content/blog/anatomy-of-the-so-101-robot-arm.md`

Central argument: The SO-101 shows how CAD, a bill of materials, teleoperation and calibration combine into a usable research platform.

Verified claims and limits: SO repository contains STEP/STL, BOM and revision-specific SO100/SO101 documentation. LeRobot documents six 1/345 follower motors, different leader gearing and calibration correspondence. No kit price, payload or autonomous performance guarantee.

Primary URLs read:
- https://github.com/TheRobotStudio/SO-ARM100
- https://huggingface.co/docs/lerobot/so101
- https://huggingface.co/docs/lerobot/so101#calibrate

Suggested visual: Documented SO101 exploded view only after verifying revision and reuse terms. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 009 Why robot arm payload starts at the shoulder

Draft: `content/blog/robot-arm-payload-starts-at-the-shoulder.md`

Central argument: A simple torque example explains why reach, distal mass and operating conditions matter more than a single motor torque number.

Verified claims and limits: Modern Robotics derives tau = transpose(J) times wrench. ROBOTIS distinguishes stall and continuous output. Invented static example includes 0.20 kg at 0.30 m, 0.15 kg at 0.25 m, 0.25 kg at 0.15 m, giving 1.32435 N m with g=9.81. Omits dynamics/losses and cannot select an actuator.

Primary URLs read:
- https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/
- https://emanual.robotis.com/docs/en/dxl/x/xm430-w350/

Suggested visual: Conceptual free-body diagram of the illustrative calculation. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## 010 Choose your first robot by narrowing its task

Draft: `content/blog/choose-your-first-robot-by-narrowing-the-task.md`

Central argument: A bounded sorting experiment gives beginners a clearer path than starting with an open-ended helper robot.

Verified claims and limits: Tobin 2017 supports treating visual variation explicitly. ROS action lifecycle supports distinguishing an ongoing goal from completion. Sorting task, nine of ten target and thirty second timeout are proposed illustrations only, not research results or hardware claims.

Primary URLs read:
- https://arxiv.org/html/1703.06907v1
- https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/ROS-Framework/interfaces/About-Actions.rst

Suggested visual: Conceptual bounded tabletop task and trial log. No visual produced.

Human review remaining: check technical interpretation and inline support; confirm current linked documentation at publication; review tone and metadata. Check illustrative assumptions where present. Status drafted; human review pending.

## Relationships without public draft links

001 relates to 003 through design intent; 002 to 007 through research reuse; 004 to 009 through mechanical tradeoffs; 005 to 010 through observable task completion; 006 to 002 through evaluation conditions; 008 to 007 through artifact provenance. Public related links are omitted until target articles are approved.

## Batch verification

Verified with the existing `parseBlogPost` function and its strict Zod schema using Node's TypeScript stripping. Exactly ten Markdown drafts have unique valid kebab slugs, date 2026-11-26, author Zappd, draft true, no hero metadata and no body H1. `listPublishedBlogPosts` returns zero for this batch. Registry has ten distinct records, all drafted/pending, with existing article and research paths.

Body word counts exclude YAML and the Sources section, replace inline Markdown links with visible labels, and split on whitespace. Counts include section headings. They are editorial length counts, not reading-time estimates.

| Article | Body words |
|---|---:|
| 001 | 881 |
| 002 | 843 |
| 003 | 870 |
| 004 | 862 |
| 005 | 863 |
| 006 | 879 |
| 007 | 893 |
| 008 | 887 |
| 009 | 851 |
| 010 | 925 |
| Total | 8754 |

Seventeen distinct cited primary URLs appear across the ten drafts, with at least two per draft. Some URLs refer to different sections of the same document. Sources were reviewed for their named claims; these counts do not imply seventeen independent research studies.

`npm test` passed all 27 tests across four files. `npm run build` passed compilation, TypeScript checking and static generation. Prose was checked manually for unsupported product claims, repeated arguments, citation fit and generic conclusions. A literal scan found no long dashes or selected stock AI phrases. This is the writer's review; independent editorial and technical review remains pending.
