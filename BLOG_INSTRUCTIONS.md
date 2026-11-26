# Zappd — Editorial Infrastructure & Content System Setup

## 1. Your role

Act as a senior editorial strategist, robotics researcher, technical writer, SEO strategist and content systems architect.

Your task is to establish a comprehensive, scalable editorial infrastructure for Zappd, an AI-powered robotics creation platform.

This infrastructure will eventually be used by AI writing agents to research, plan, write, review and publish 100+ high-quality articles.

Do not start generating the articles yet. Your immediate task is to create the folders, populate the knowledge base, establish editorial guidelines and develop the content production system.

## 2. Understand Zappd

Zappd is an AI-powered robotics creation platform with the long-term vision of making robot building accessible to more people.

The concept is similar to what AI-powered development platforms have done for software creation, but applied to robotics and physical engineering.

Zappd's envisioned capabilities include:

- Turning natural-language descriptions into robotics designs.
- AI-assisted CAD generation and modification.
- Exploring and reusing existing robotics components.
- Understanding mechanical assemblies and how components fit together.
- Exploring open-source robotics designs.
- Helping people turn abstract ideas into potentially buildable physical systems.
- Lowering the technical barriers to robotics creation.

Zappd is currently at an early stage of development. Its website primarily communicates the product vision, captures interest and collects early builder signups.

Do not present envisioned capabilities as already available.

Zappd is not primarily an electronics education platform, a robotics tutorial website, a traditional CAD tool or a generic AI chatbot.

Its broader mission is to change how people create physical technology.

### Core philosophy

- You should not need an engineering degree to start building robots.
- Engineering should become more accessible without sacrificing technical understanding.
- Human imagination should not be unnecessarily limited by technical interfaces.
- AI can introduce new abstractions for physical creation.
- Open-source technology can accelerate innovation in robotics.
- The ability to create physical technology could eventually become as accessible as software creation.
- AI should augment engineering judgment, not eliminate the need for it.

Treat these as guiding editorial perspectives rather than established factual conclusions.

## 3. Editorial objectives

Build an editorial publication that:

- Establishes Zappd as a credible voice in robotics and physical AI.
- Attracts curious builders, engineers, software developers, makers and technology enthusiasts.
- Explores the future of robotics and physical creation.
- Makes complex engineering concepts understandable.
- Develops original perspectives on technological developments.
- Generates long-term organic search traffic.
- Builds an audience before the product fully launches.
- Encourages readers to explore, experiment and build.
- Converts relevant readers into early Zappd builders.

The publication should provide independent value even to readers who never use Zappd.

Avoid treating the blog as a collection of product advertisements.

## 4. Create the folder structure

Create the following directory structure inside the project workspace.

```text
zappd-editorial/
│
├── README.md
├── AGENTS.md
│
├── 00_instructions/
│   ├── MASTER_PROMPT.md
│   ├── writing_workflow.md
│   ├── editorial_rules.md
│   ├── agent_roles.md
│   └── file_management_rules.md
│
├── 01_brand_context/
│   ├── about_zappd.md
│   ├── mission_and_vision.md
│   ├── founder_philosophy.md
│   ├── product_capabilities.md
│   ├── brand_positioning.md
│   └── terminology.md
│
├── 02_writing_voice/
│   ├── tone_of_voice.md
│   ├── editorial_style_guide.md
│   ├── writing_examples.md
│   ├── anti_patterns.md
│   ├── vocabulary.md
│   └── tone_calibration.md
│
├── 03_audience/
│   ├── target_audience.md
│   ├── reader_personas.md
│   ├── audience_pain_points.md
│   ├── reader_intent.md
│   └── audience_knowledge_levels.md
│
├── 04_content_strategy/
│   ├── content_pillars.md
│   ├── editorial_direction.md
│   ├── article_formats.md
│   ├── topic_clusters.md
│   ├── content_gap_analysis.md
│   ├── competitor_analysis.md
│   ├── 100_article_plan.csv
│   └── publishing_calendar.csv
│
├── 05_knowledge_base/
│   ├── mechanical_engineering.md
│   ├── robotics_fundamentals.md
│   ├── robotics_software.md
│   ├── electronics_and_control.md
│   ├── ai_and_robotics.md
│   ├── embodied_ai.md
│   ├── cad_and_computational_design.md
│   ├── simulation_and_digital_twins.md
│   ├── manufacturing.md
│   ├── open_source_robotics.md
│   ├── robotics_industry.md
│   ├── industry_players.md
│   ├── emerging_technologies.md
│   └── technical_glossary.md
│
├── 06_research_sources/
│   ├── research_guidelines.md
│   ├── trusted_sources.md
│   ├── academic_institutions.md
│   ├── research_papers.csv
│   ├── github_repositories.csv
│   ├── open_source_cad_resources.csv
│   ├── robotics_companies.csv
│   ├── industry_publications.md
│   ├── datasets.md
│   └── citation_rules.md
│
├── 07_article_templates/
│   ├── thought_leadership.md
│   ├── technical_deep_dive.md
│   ├── industry_analysis.md
│   ├── future_exploration.md
│   ├── project_breakdown.md
│   ├── beginner_guide.md
│   ├── technology_comparison.md
│   ├── historical_analysis.md
│   ├── research_explainer.md
│   └── article_brief_template.md
│
├── 08_seo_and_distribution/
│   ├── seo_strategy.md
│   ├── keyword_strategy.csv
│   ├── internal_linking.md
│   ├── metadata_guidelines.md
│   ├── distribution_guidelines.md
│   ├── cta_guidelines.md
│   └── content_repurposing.md
│
├── 09_quality_control/
│   ├── editorial_checklist.md
│   ├── fact_checking.md
│   ├── article_scoring.md
│   ├── originality_check.md
│   ├── duplication_rules.md
│   ├── ai_writing_detection.md
│   └── publication_requirements.md
│
├── 10_visual_guidelines/
│   ├── editorial_visual_identity.md
│   ├── technical_illustrations.md
│   ├── cover_image_guidelines.md
│   ├── image_prompt_templates.md
│   └── image_attribution.md
│
├── 11_articles/
│   ├── briefs/
│   ├── research/
│   ├── drafts/
│   ├── in_review/
│   ├── approved/
│   ├── published/
│   └── article_registry.csv
│
└── 12_system_management/
    ├── progress_tracker.csv
    ├── editorial_decisions.md
    ├── feedback_log.md
    ├── knowledge_update_log.md
    └── changelog.md
```

Use Markdown for human-readable documents, CSV for structured data and JSON where machine-readable configuration is necessary.

Do not create empty placeholder documents. Every system document must contain meaningful, actionable information. Tracking files may begin with documented schemas and empty records where appropriate.

## 5. Establish the writing voice

Zappd's editorial voice should reflect the founder's intellectual personality.

The tone should be:

- Curious and exploratory.
- Conversational and intelligent.
- Direct and concise.
- Occasionally contrarian.
- Future-oriented.
- Technically grounded.
- Analytical without being excessively academic.
- Visionary but realistic.
- Opinionated when supported by reasoning.
- Accessible without oversimplifying.
- Human rather than corporate.
- Independent rather than promotional.

Write like a technology builder investigating how the world works, not a teacher delivering a predetermined lesson.

### Writing philosophy

The reader should leave an article with a new perspective, a deeper understanding of a technology or an interesting idea to explore.

Good writing should combine:

- Intellectual curiosity.
- Technical substance.
- Original interpretation.
- Real-world examples.
- Meaningful implications.
- A clear editorial perspective.

### Example of the preferred tone

Software became easier to build when we stopped requiring everyone to understand computers at the lowest level. Robotics hasn't experienced that same shift yet.

### Example of a strong editorial perspective

China has mastered robot bodies. Now it's racing to build their brains.

### Example of the underlying philosophy

A few years ago, the argument was that you didn't need a computer science degree to become a software engineer. Perhaps the next question is whether you need an engineering degree to start building robots.

### Writing styles to avoid

- Corporate marketing language.
- Generic AI-generated introductions.
- Excessive em dashes.
- Excessive rhetorical questions.
- Repeated three-part sentence structures.
- Motivational clichés.
- Unnecessarily dramatic statements.
- Empty philosophical language.
- Excessive use of bullet points in editorial articles.
- One-sentence paragraphs throughout an entire article.
- Repetitive conclusions.
- Forced product mentions.
- Artificially provocative opinions.
- Invented personal stories.
- Unsupported technical claims.

Avoid expressions such as:

- In today's rapidly evolving technological landscape.
- The possibilities are endless.
- A game-changer in the world of robotics.
- Revolutionizing the way we build.
- Unlocking the full potential of AI.
- Let's dive into.
- It's not just about X, it's about Y.
- Imagine a world where.
- The future is here.

Do not mechanically prohibit individual words. Evaluate whether the language feels natural, specific and meaningful.

Create before-and-after writing examples across technical, analytical, opinion and speculative article formats.

Clearly label AI-generated writing examples as synthetic. Do not attribute them to the founder as authentic writing.

Create a section where genuine founder-written articles can be added later for further tone calibration.

## 6. Define the target audience

Develop detailed reader personas covering:

1. Software engineers transitioning into robotics.
2. Robotics hobbyists and independent builders.
3. Engineering students.
4. Hardware makers.
5. AI engineers interested in physical systems.
6. Technology enthusiasts.
7. Startup founders and innovators.
8. Designers interested in computational design.
9. People without traditional engineering backgrounds who want to build robots.

For each persona, identify:

- Technical knowledge level.
- Goals and motivations.
- Barriers to getting started.
- Common questions.
- Search behavior.
- Preferred content formats.
- Relevant technical topics.
- Reasons they might become interested in Zappd.

Separate validated audience information from audience hypotheses.

## 7. Develop the content pillars

Organize the initial 100 articles into the following content allocation:

| Content pillar | Articles |
|---|---:|
| Future of robotics | 15 |
| AI and physical intelligence | 15 |
| Robotics engineering | 15 |
| CAD and computational design | 12 |
| Open-source robotics | 12 |
| Robot project breakdowns | 12 |
| Industry and emerging trends | 10 |
| Democratizing engineering | 9 |
| Total | 100 |

For every pillar, define:

- Editorial purpose.
- Target audiences.
- Core topics.
- Subtopics.
- Search opportunities.
- Technical depth.
- Potential cornerstone articles.
- Internal linking opportunities.
- Relevance to Zappd.
- Topics or angles to avoid.

The content should balance discoverability through search with original thought leadership.

Do not make every article about AI-generated robots or the democratization of engineering. Develop a broad and technically credible robotics publication.

## 8. Research and develop the knowledge base

Conduct research to populate the technical knowledge base.

Cover topics including:

### Mechanical systems

- Robot anatomy.
- Degrees of freedom.
- Kinematics and dynamics.
- Actuators and transmissions.
- Mechanical joints.
- Structural design.
- Materials.
- Mechanical constraints.

### Robotics software

- Robot Operating System.
- Motion planning.
- Localization.
- SLAM.
- Navigation.
- Control systems.
- Computer vision.
- Simulation.
- Robot perception.

### AI and embodied intelligence

- Vision-language-action models.
- Robotics foundation models.
- Reinforcement learning.
- Imitation learning.
- World models.
- Sim-to-real transfer.
- Robot manipulation.
- Autonomous agents in physical environments.

### Computational design

- CAD representations.
- Parametric modeling.
- Generative design.
- Geometry generation.
- Assembly constraints.
- Text-to-CAD.
- AI-assisted engineering.
- Engineering validation.
- Design for manufacturing.

### Open-source robotics

- Open-source robot designs.
- CAD repositories.
- Robotics software frameworks.
- Hardware platforms.
- Open datasets.
- Licensing.
- Reproducibility.
- Community-driven engineering.

### Manufacturing

- 3D printing.
- CNC machining.
- Fabrication.
- Component sourcing.
- Material selection.
- Assembly.
- Prototyping.
- Design feasibility.

### Industry

- Humanoid robotics.
- Industrial automation.
- Consumer robotics.
- Agricultural robotics.
- Space robotics.
- Medical robotics.
- Autonomous systems.
- Robotics supply chains.
- Emerging business models.

Each knowledge base document should include:

- Overview.
- Fundamental concepts.
- Relevant terminology.
- How the technology works.
- Practical applications.
- Technical challenges.
- Current limitations.
- Emerging developments.
- Relevant research and primary sources.
- Potential article opportunities.
- Date of last verification.

Do not create generic encyclopedia summaries. Build a useful research foundation specifically designed to support editorial production.

## 9. Research the robotics ecosystem

Identify and organize credible sources, including:

- Academic research laboratories.
- Robotics research papers.
- Robotics companies.
- Open-source robotics projects.
- Open-source CAD models.
- Hardware repositories.
- Simulation platforms.
- Engineering documentation.
- Robotics datasets.
- Industry publications.
- Technical blogs.
- Standards organizations.

Prioritize original research, official documentation, peer-reviewed papers and verified project repositories.

For GitHub repositories and open-source CAD resources, record:

- Project name.
- Repository URL.
- Project description.
- Robotics category.
- Hardware or software classification.
- Available CAD formats, when applicable.
- License.
- Documentation quality.
- Build instructions availability.
- Maintenance activity.
- Potential editorial use cases.
- Last verification date.

Do not assume that publicly accessible files are open source. Verify their licenses.

Never invent URLs, repositories, papers, authors, statistics or citations.

If internet access is unavailable, clearly mark the affected research as requiring verification instead of fabricating information.

## 10. Conduct content landscape research

Research existing robotics publications, technical blogs, AI companies, hardware communities and engineering content platforms.

Investigate:

- What topics they cover.
- Their editorial positioning.
- Their target audiences.
- Their technical depth.
- Common article formats.
- Topics that appear oversaturated.
- Topics that are underserved.
- Interesting emerging discussions.
- Opportunities for Zappd to differentiate.

The goal is not to copy competing publications.

Identify opportunities where Zappd can provide deeper technical explanations, original synthesis, a more accessible perspective or a distinct editorial argument.

Record findings and supporting sources in `competitor_analysis.md` and `content_gap_analysis.md`.

## 11. Generate the 100-article plan

Create exactly 100 distinct article briefs in `100_article_plan.csv`.

Every article must have a meaningful purpose and a unique editorial angle.

Include the following columns:

```csv
article_id,title,slug,content_pillar,topic_cluster,article_format,target_reader,knowledge_level,search_intent,primary_keyword,secondary_keywords,core_argument,unique_angle,reader_takeaway,research_questions,suggested_sources,related_articles,cornerstone_article,evergreen_or_timely,estimated_word_count,visual_requirements,cta_type,priority,status
```

### Article planning requirements

- Ensure titles are interesting, specific and human.
- Avoid clickbait that cannot be supported by the article.
- Balance technical content with broader industry perspectives.
- Include beginner, intermediate and advanced articles.
- Include both search-driven and editorial-driven topics.
- Establish cornerstone articles and supporting topic clusters.
- Identify meaningful internal linking relationships.
- Include a variety of article formats.
- Avoid repeatedly discussing the same argument under different titles.
- Do not invent keyword search volumes or SEO metrics.
- Do not force every article to target a commercial keyword.

### Example editorial directions

- Why Robotics Hasn't Had Its ChatGPT Moment Yet
- The Missing Abstraction Layer in Robotics
- What Actually Happens When a Robot Learns to Walk?
- Why Generating CAD Is Harder Than Generating Code
- The Mechanical Intelligence Hidden Inside a Robot
- Can Open-Source Robotics Repeat the Success of Linux?
- Why the Robot Brain Is Only Half the Problem
- The Economics of Building a Humanoid Robot
- What a Robot Needs to Understand Before It Can Pick Up a Cup
- Why Simulation Is Becoming Central to Robotics Development
- What Happens When CAD Becomes a Conversational Interface?
- Anatomy of an Open-Source Robot Arm

These are examples of editorial direction, not mandatory titles.

Research and evaluate the opportunities before finalizing the article plan.

## 12. Establish article templates

Create reusable article templates for:

- Thought leadership.
- Technical deep dives.
- Industry analysis.
- Future exploration.
- Robot project breakdowns.
- Beginner guides.
- Technology comparisons.
- Historical analysis.
- Research explainers.

Each template should define:

- When to use the format.
- Its editorial purpose.
- Suggested article structure.
- Appropriate opening styles.
- Expected evidence and technical depth.
- Visual opportunities.
- Common mistakes.
- Appropriate conclusion styles.
- Recommended word-count range.

Templates should guide the writer without making every article follow an identical structure.

## 13. Establish research and writing workflows

Design the article production workflow as follows:

### Stage 1: Article selection

- Select an article from the approved content plan.
- Review its target reader and editorial objective.
- Check existing and planned articles for overlap.

### Stage 2: Research

- Collect primary and secondary sources.
- Verify technical claims.
- Identify competing explanations and perspectives.
- Record uncertainties and limitations.
- Establish a research-backed editorial angle.

### Stage 3: Brief and outline

- Define the central argument.
- Identify what the reader should learn.
- Select an appropriate article format.
- Organize the supporting evidence.
- Identify visual opportunities.

### Stage 4: Writing

- Write according to the established editorial voice.
- Use concrete examples.
- Explain mechanisms and trade-offs.
- Avoid unnecessary repetition.
- Distinguish fact, interpretation and speculation.

### Stage 5: Review

- Verify every material factual claim.
- Confirm that references exist and support the claims.
- Review technical accuracy.
- Evaluate originality.
- Check tone consistency.
- Check for unnecessary promotional language.
- Identify generic AI writing patterns.

### Stage 6: Packaging

- Prepare article metadata.
- Suggest internal links.
- Prepare a visual asset brief.
- Record citations and references.
- Update the article registry.
- Submit for human review.

No article should be marked approved or published without appropriate review.

## 14. Establish SEO and distribution guidelines

Create an SEO strategy focused on topical authority rather than keyword stuffing.

Include:

- Topic clusters.
- Cornerstone content.
- Search intent.
- Natural keyword usage.
- URL slug conventions.
- Title conventions.
- Meta descriptions.
- Internal linking.
- External references.
- Content freshness.
- Duplicate search intent prevention.
- Article update strategy.

Create guidelines for repurposing articles into:

- Instagram reels.
- X posts and threads.
- LinkedIn posts.
- Substack newsletters.
- YouTube video outlines.
- Short technical explainers.

Maintain a distinction between the Zappd editorial voice and the founder's personal social media voice.

Do not sacrifice article quality to accommodate SEO.

## 15. Establish visual guidelines

Zappd's visual direction should feel like a futuristic engineering studio.

The visual identity should be inspired by:

- Experimental robotics laboratories.
- Engineering workspaces.
- Technical interfaces.
- CAD assemblies.
- Mechanical blueprints.
- Exploded component diagrams.
- Computational design.
- Dark industrial environments.
- Vibrant electric-yellow accents.

Avoid generic stock images of humanoid robots, blue holograms, glowing AI brains and meaningless futuristic graphics.

Prioritize visuals that communicate actual engineering concepts.

For each article, the future writing agent should recommend relevant visuals, such as:

- Technical diagrams.
- Robot anatomy illustrations.
- Exploded CAD views.
- System architecture diagrams.
- Conceptual illustrations.
- Engineering comparisons.
- Research visualizations.
- Annotated component breakdowns.

Clearly distinguish conceptual visuals from documented engineering designs.

Do not present AI-generated technical illustrations as validated engineering drawings.

## 16. Establish editorial quality control

Create an article scoring system using the following criteria:

| Criteria | Weight |
|---|---:|
| Technical and factual accuracy | 20% |
| Depth of insight | 20% |
| Originality and editorial perspective | 15% |
| Writing tone alignment | 15% |
| Research and evidence quality | 10% |
| Reader usefulness | 10% |
| Readability | 5% |
| SEO and internal linking | 5% |

Set a preliminary target score of 85/100.

However, an article must not pass if it contains:

- Fabricated references.
- Material factual inaccuracies.
- Unverified technical claims presented as facts.
- Plagiarized content.
- Misrepresentation of Zappd's capabilities.
- Unsupported safety or engineering assurances.
- Substantial overlap with another article.

The AI's self-assessment is a preliminary quality filter, not independent validation.

For AI writing detection, focus on identifiable editorial problems rather than claiming that automated tools can reliably determine authorship.

## 17. Establish article storage conventions

Every future article should have a unique identifier and its own production folder.

Example:

```text
001-why-robotics-hasnt-had-its-chatgpt-moment/
├── brief.md
├── research.md
├── outline.md
├── article.md
├── metadata.json
├── references.md
├── visual_brief.md
└── review.md
```

Use consistent filenames, article IDs and URL slugs.

The article registry should track:

- Article ID.
- Title.
- Slug.
- Content pillar.
- Current status.
- Current version.
- Research verification date.
- Quality score.
- Human review status.
- Publication date.
- Last updated date.
- Related articles.
- Required revisions.
- Article folder path.

Define how an article moves through production stages without creating conflicting copies or losing its version history.

## 18. Configure AI agent instructions

Create a root `AGENTS.md` that explains how future AI agents should work inside the editorial repository.

It should instruct every agent to:

1. Read the master editorial instructions.
2. Understand Zappd's current product positioning.
3. Load relevant writing guidelines.
4. Read the selected article brief.
5. Review the relevant technical knowledge base.
6. Research and verify external information.
7. Check existing articles for overlap.
8. Follow the appropriate article template.
9. Complete the quality-control process.
10. Update the article registry and progress tracker.

Do not require agents to load the entire knowledge base for every article. Define a context-loading strategy that selects only the relevant files.

Establish distinct responsibilities for:

- Content strategist.
- Research agent.
- Technical writer.
- Editorial reviewer.
- Fact-checking agent.
- SEO reviewer.
- Visual content planner.

These roles may be executed by a single AI agent in separate stages or by multiple specialized agents.

## 19. System management

Create a system for recording:

- Editorial decisions.
- Founder feedback.
- Writing preferences.
- Rejected article patterns.
- Research corrections.
- Changes to brand positioning.
- Knowledge base updates.
- Improvements to writing instructions.

Founder-approved decisions should take priority over previously generated AI assumptions.

Distinguish between confirmed information, researched information, proposed strategies and unresolved assumptions.

The system should improve as more articles are produced and reviewed.

## 20. Execution order

Execute the setup in the following phases:

### Phase 1 — Editorial foundation

Create the directory structure, brand context, writing voice, audience guidelines and master instructions.

### Phase 2 — Research foundation

Research the robotics industry, technical domains, open-source ecosystem and relevant publications. Populate the knowledge base and research directories.

### Phase 3 — Content strategy

Develop content pillars, topic clusters, competitor analysis, content gaps and the 100-article plan.

### Phase 4 — Production infrastructure

Create article templates, writing workflows, agent instructions, SEO guidelines and visual guidelines.

### Phase 5 — Quality assurance

Create editorial quality controls, fact-checking requirements, tracking files and management processes.

### Phase 6 — System audit

Review the entire directory to ensure:

- All required files exist.
- Documents are populated with useful content.
- Research sources are verifiable.
- Brand positioning is consistent.
- Planned product capabilities are clearly distinguished from current capabilities.
- Exactly 100 unique article briefs exist.
- Article IDs and slugs are unique.
- Internal linking references are valid.
- CSV files have consistent schemas.
- No major topic duplication exists.
- Future writing agents have sufficient instructions.
- No contradictory editorial rules exist.

## 21. Important operating instructions

- Actually create the directories and files in the project workspace.
- Do not simply describe what should be created.
- Do not leave important documents as empty templates.
- Do not generate shallow content merely to complete the folder structure.
- Do not fabricate research.
- Do not invent founder experiences or opinions.
- Do not invent customer information.
- Do not make unsupported assumptions about product capabilities.
- Do not modify the Zappd application or website code.
- Do not overwrite existing founder-approved documentation.
- Preserve existing useful files and integrate them appropriately.
- Keep documents modular and easy for AI agents to retrieve.
- Avoid unnecessary duplication across documents.
- Maintain one authoritative source for each major editorial rule.
- Record unresolved assumptions and research limitations.
- Prioritize quality, usefulness and maintainability over file length.
- Do not write the 100 full articles during this setup task.

## 22. Final deliverables

After completing the setup, provide:

1. The complete directory tree.
2. A summary of every major directory.
3. The total number of files created.
4. The 100-article allocation by content pillar.
5. The proposed cornerstone articles.
6. The article production workflow.
7. A summary of research completed.
8. A list of unresolved assumptions.
9. A list of information requiring founder input.
10. A system audit report.
11. Recommended next steps for beginning article production.

The final result should be a functional, research-backed editorial infrastructure that can support consistent, high-quality content production for Zappd over the long term.

Begin by inspecting the existing project workspace and identifying any relevant Zappd documentation. Then create and populate the editorial system according to the execution phases above.