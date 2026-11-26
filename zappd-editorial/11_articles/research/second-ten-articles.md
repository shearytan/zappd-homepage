# Second ten articles research record

## Publication update

On 2026-11-26, the founder authorized publication of articles 011–020. Their frontmatter now has `draft: false` and the registry records that authorization. The original research and draft checks below are retained as delivery history. This updates the local application; no public hosting deployment is configured here. Publication authorization does not constitute independent technical review.

Verified 2026-11-26. Ten new full articles are drafts pending human review. The latest write-ten-more request overrides the infrastructure-first instruction in BLOG_INSTRUCTIONS.md. Existing published articles 001–010 and their registry records are preserved. No application, dependency, Sanity, hero asset or publishing work is included. RTK.md remains absent.

Primary URLs below were opened and read through the web tool. Some ROS web documentation returned access-denied pages; official raw repository examples and REP text replace those sources. Initial Cartographer/Nav2 paths failed; no claims rely on them. Initial guessed GelSight arXiv identifiers resolved to unrelated papers and were discarded, never cited. The current digit.ml landing page concerns a newer sensor, so the article cites the original 2020 paper instead. A Prusa annealing path failed and is unused. Agility/IFR initial paths failed; the dated GXO release and official IFR PDF were used.

No hardware experiments, policy training, manufacturing tests or economic audit were performed. Illustrations are hypothetical and explicitly identified in the articles. Editorial interpretations are expressed as reasoning, not attributed founder experience. No independent approval or numerical quality score is claimed. Human review must check technical interpretation, voice, source applicability and mutable-source freshness before publication. Sources sections contain direct links; no draft-to-draft links or absent image references are included.

## 011 A robot can reach a point and still struggle to move there

Article: `content/blog/inverse-kinematics-reach-is-not-usable-motion.md`

Central argument: Inverse kinematics finds poses. Singularities explain why a reachable pose can leave little useful freedom for the next movement.

Source versions and dates: Modern Robotics online book supplements, sections 6.2 and 5.3, accessed 2026-11-26; mutable pages, no revision pinned.

Material claim mapping and limits: 6.2 supports iterative inverse kinematics, initial-guess dependence and Jacobian updates. 5.3 supports rank loss and missing instantaneous directions. Planar elbow choices, orientation budgeting and diagnostic sequence are explanatory synthesis. No hardware motion tested.

Exact primary URLs read:
- https://modernrobotics.northwestern.edu/nu-gm-book-resource/6-2-numerical-inverse-kinematics-part-1-of-2/
- https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/

Suggested visual: Conceptual two-link arm in bent and straight configurations, with instantaneous velocity directions. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 012 A collision-free path still needs a clock

Article: `content/blog/motion-planning-paths-need-time.md`

Central argument: Motion planning and time parameterization solve different problems. Their handoff matters when a robot must carry an object around obstacles.

Source versions and dates: MoveIt Rolling/main concepts and time-parameterization guides accessed 2026-11-26. Mutable documentation; confirm against installed version before implementation.

Material claim mapping and limits: Concepts supports attached-object and self-collision checking, constraints and pipeline adapters. Time guide supports configured speed/acceleration limits, TOTG resampling/path tolerance and subsequent jerk smoothing. Tray transport and recordkeeping are hypothetical reasoning. No claim of dynamic feasibility from kinematic planning.

Exact primary URLs read:
- https://moveit.picknik.ai/main/doc/concepts/motion_planning.html
- https://moveit.picknik.ai/main/doc/examples/time_parameterization/time_parameterization_tutorial.html

Suggested visual: Conceptual geometric route beside timestamped joint position and velocity plots. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 013 Why a robot map can change after the robot comes home

Article: `content/blog/slam-map-drift-and-loop-closure.md`

Central argument: SLAM estimates both motion and surroundings. Drift, loop closure and coordinate frames explain why a corrected map can move while the robot stays still.

Source versions and dates: Cartographer ROS master walkthrough, copyright 2018, and REP 105 created 2010-10-27, both accessed 2026-11-26; mutable official repository text.

Material claim mapping and limits: Cartographer supports local submaps, accepted local drift and global loop-closure constraints. REP 105 supports continuous drifting odom and potentially discontinuous map-referenced localization. Corridor and doorway cases are hypothetical. No Nav2-specific claims or precision figures.

Exact primary URLs read:
- https://raw.githubusercontent.com/cartographer-project/cartographer_ros/master/docs/source/algo_walkthrough.rst
- https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst

Suggested visual: Conceptual before/after pose graph and explicit map/odom relationship. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 014 What a robot can learn after its fingers touch

Article: `content/blog/tactile-sensing-after-contact.md`

Central argument: Optical tactile sensors turn contact deformation into useful observations. DIGIT and GelSight show why seeing a grasp differs from sensing it.

Source versions and dates: GelSight Sensors 17(12), 2762, 2017-11-29; DIGIT arXiv:2005.14679v1, 2020-05-29, full HTML papers accessed 2026-11-26.

Material claim mapping and limits: GelSight supports optical elastomer deformation, marker-based cues and inferred geometry/force/slip. DIGIT supports compact design, material/interface importance and learned marble manipulation. No sensor resolution numbers, force guarantees or current product comparison. Suggested synchronized trials are hypothetical.

Exact primary URLs read:
- https://www.mdpi.com/1424-8220/17/12/2762
- https://arxiv.org/html/2005.14679v1

Suggested visual: Conceptual cutaway of camera, lighting and deformable contact layer. Redraw mechanics without implying validated dimensions. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 015 Why imitation learning needs more than the next action

Article: `content/blog/action-chunking-and-demonstration-timing.md`

Central argument: ACT predicts action sequences rather than isolated commands. Its temporal design changes how demonstrations should be collected and understood.

Source versions and dates: ALOHA RSS 2023 project and arXiv:2304.13705v1, 2023-04-23, full HTML paper accessed 2026-11-26. These are two primary artifacts of the same study, not independent replications.

Material claim mapping and limits: Project supports teleoperation, compounding error and action chunks. Paper supports overlapping temporal ensemble and CVAE demonstration modeling. Pauses, timing review and insertion examples are synthesis. No success rates or portable demonstration-count promise.

Exact primary URLs read:
- https://tonyzhaozh.github.io/aloha/
- https://arxiv.org/html/2304.13705v1

Suggested visual: Conceptual overlapping action chunks aligned with observations and the selected action. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 016 A robot world model must predict the consequences of actions

Article: `content/blog/robot-world-models-prediction-and-control.md`

Central argument: PlaNet and the original Dreamer show how learned dynamics support control, and why plausible predictions alone leave the important question unanswered.

Source versions and dates: PlaNet arXiv:1811.04551v5, 2019-06-04, and original Dreamer arXiv:1912.01603v3, 2020-03-17; abstracts and project information accessed 2026-11-26. Scope is mechanism-level historical synthesis, not reproduction.

Material claim mapping and limits: PlaNet abstract supports image-learned latent dynamics, online planning and deterministic/stochastic transitions. Dreamer abstract supports latent imagined trajectories and gradient-based behavior learning. Prediction exploitation and pushing examples are reasoned illustrations, not reported physical experiments. No current rankings or physical deployment claims.

Exact primary URLs read:
- https://arxiv.org/abs/1811.04551
- https://arxiv.org/abs/1912.01603

Suggested visual: Conceptual action-conditioned branching predictions with predicted versus actual task outcome. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 017 A CAD assembly is only the beginning of a robot description

Article: `content/blog/cad-to-urdf-needs-more-than-meshes.md`

Central argument: URDF needs motion relationships, collision geometry and inertial properties that a convincing CAD rendering does not automatically establish.

Source versions and dates: Official ros/urdf_tutorial ros2 branch 06-flexible.urdf and 07-physics.urdf accessed 2026-11-26. Mutable examples, not component engineering data.

Material claim mapping and limits: Flexible example shows parent/child links, origins, axes, types and limits. Physics example shows separate visual, collision and inertial entries. CAD export pitfalls and proposed review are explanatory reasoning. Tutorial numeric values are expressly not measurements for new hardware.

Exact primary URLs read:
- https://raw.githubusercontent.com/ros/urdf_tutorial/ros2/urdf/06-flexible.urdf
- https://raw.githubusercontent.com/ros/urdf_tutorial/ros2/urdf/07-physics.urdf

Suggested visual: Conceptual overlay of link frame, joint axis, visual mesh and simplified collision shape. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 018 A printed robot part has a direction the CAD file cannot show

Article: `content/blog/printed-robot-parts-have-a-process-direction.md`

Central argument: Layer orientation, heat and manufacturing settings affect printed parts. Material names alone cannot explain a robot bracket’s behavior.

Source versions and dates: Prusa modeling guide and Layer separation and splitting FDM article 1806 accessed 2026-11-26; mutable manufacturer guidance, no universal strength claim.

Material claim mapping and limits: Modeling guide supports print orientation, supports, process-aware geometry and tolerances. Layer-separation guide supports cooling/temperature and bond-related delamination. Mounting ear and camera bracket examples are hypothetical. No material ranking, validated strength, operating temperatures or safety assurances.

Exact primary URLs read:
- https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135
- https://help.prusa3d.com/article/layer-separation-and-splitting-fdm_1806

Suggested visual: Conceptual alternate print orientations with layer lines and illustrative load direction, explicitly unvalidated. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 019 Why matching CAD dimensions do not guarantee an assembly

Article: `content/blog/assembly-tolerances-beyond-nominal-cad.md`

Central argument: Nominal dimensions hide the variation that determines fit. A simple tolerance stack explains why parts can each be acceptable and still bind together.

Source versions and dates: Prusa modeling guide and SKF Bearing Installation and Maintenance Guide official PDF accessed 2026-11-26. SKF PDF edition date not established; its introductory limitation says reference guide, not design manual.

Material claim mapping and limits: Prusa supports non-universal fit allowances. SKF shaft/housing fit section supports loading, temperature, clearance and support considerations. Invented 9.95–10.00 mm shaft and 10.05–10.10 mm hole yield 0.05–0.15 mm diametral gap. Arithmetic only, not fit selection advice. Worst-case stack discussion is elementary geometric synthesis.

Exact primary URLs read:
- https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135
- https://cdn.skfmediahub.skf.com/api/public/0901d1968024f02a/pdf_preview_medium/0901d1968024f02a_pdf_preview_medium.pdf

Suggested visual: Conceptual tolerance intervals for invented shaft/hole values; label explicitly not manufacturing dimensions. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## 020 Humanoid economics begins between the demonstrations

Article: `content/blog/humanoid-economics-useful-work-between-demonstrations.md`

Central argument: The 2024 GXO and Agility deployment announcement points toward workflow integration, utilization and recovery as the questions behind useful robot labor.

Source versions and dates: GXO press release dated 2024-06-27; IFR World Robotics 2025 Service Robots executive summary reports 2024. Accessed 2026-11-26.

Material claim mapping and limits: GXO supports announced agreement, previous pilot, tote transfer, orchestration and RaaS. It is an interested-party announcement, not independently audited ROI. IFR supports application ordering and RaaS context; report sample caveats apply and categories are not humanoid-specific. Utilization/recovery framework is proposed analysis. No current deployment status, price, savings or ROI asserted.

Exact primary URLs read:
- https://gxo.com/news_article/gxo-signs-industry-first-multi-year-agreement-with-agility-robotics/
- https://ifr.org/img/worldrobotics/Executive_Summary_WR_2025_Service_Robots.pdf

Suggested visual: Conceptual station workflow with waiting, transfer, acceptance and exception states; no invented performance chart. No visual produced.

Human review pending. Recheck source applicability and technical explanation before publication.

## Batch validation

Body counts exclude frontmatter and Sources, replace Markdown links with visible labels and split on whitespace; section headings are included. These are length checks, not quality scores.

| ID | Body words |
|---|---:|
| 011 | 860 |
| 012 | 846 |
| 013 | 836 |
| 014 | 841 |
| 015 | 848 |
| 016 | 865 |
| 017 | 834 |
| 018 | 852 |
| 019 | 818 |
| 020 | 840 |

Final checks passed on 2026-11-26 using the existing parseBlogPost strict schema and listPublishedBlogPosts with explicit 2026-11-26 date. Twenty total Markdown files have unique valid slugs. SHA-256 comparison against the pre-write snapshot confirms all ten original article files are unchanged. Ten new drafts have the required date and author, no body H1, no hero references and at least two distinct primary source URLs each. All ten meet the 800–1200 body-word range. Registry has twenty ordered unique IDs and slugs, original publication states preserved, new drafted/pending states and existing article/research paths. New internal links target existing published articles only. A literal prose scan found no long dashes.

`npm test` passed 27 tests in 4 files. `npm run build` passed compilation, TypeScript and static generation; it lists ten published blog paths and omits the new drafts. No independent editorial or technical approval is implied. Publication remains pending human review. Git diff was unavailable because this workspace has no Git repository; original-file preservation was verified with content hashes instead.
