---
name: nexora-content
description: "Content, lecture depth, animation scaling, labeled diagram, and SEO/AI-discoverability preferences for Nexora. Read this skill whenever creating or updating Nexora pages, lectures, 3D scenes, or 2D interactive diagrams."
---

# Nexora Content & Interactive Learning Preferences

This skill captures the owner's core content and pedagogical standards for **Nexora**.

## 1. Brand & Home Page Narrative
- **Identity first:** Lead the home page hero with **Nexora**, its tagline (*"See the mechanism. Own the idea."*), and its motive (helping learners understand systems by manipulating live 3D mechanisms instead of memorizing frozen textbook diagrams).
- **Show how Nexora teaches before showing topics:** Walk visitors through why static formulas hide behavior and how Nexora breaks concepts down across 3D scroll acts, then present 3 starter laboratories at the end.
- **Card-free editorial surfaces:** Avoid wrapping hero text or story sections in stacked card boxes; use open typography over subtle directional contrast scrims with softened 3D background opacity so text always stays dominant.
- **Pre-render loading gate:** Hold a branded loading screen until the 3D WebGL scene builds and renders its first frame.

## 2. Three-Tier Lecture Depth (`Precise` · `Medium` · `Detailed`)
Every topic lecture must offer a three-level depth switcher so learners can choose the granularity they need:
1. **Precise**
   - Concise intuition, governing formula, key takeaway, and essential vocabulary.
   - Displays **1 primary animation** (the flagship 3D or 2D simulation) so beginners see the core mechanism without cognitive overload.
2. **Medium**
   - Step-by-step physical or chemical mechanism, variable relationships, component breakdown, and practical application limits.
   - Displays **2 to 3 interactive animations** (e.g., 3D lab + labeled 2D cross-section / vector / curve diagram).
3. **Detailed**
   - Extensive deep dive: derivations or quantitative worked examples, common misconceptions, microscopic-to-macroscopic connections, edge cases, and multi-question comprehension checks.
   - Displays the **full suite (3 to 5+ animations)** combining 3D WebGL models and specialized 2D SVG/Canvas animations across multiple representations.

## 3. Multi-Animation & Labeled Interactive Diagram Rules
- **Topic-specific animations:** Every topic must load animations tailored directly to its own phenomenon (never reuse generic chapter-wide filler across distinct topics like Gravitation, Refraction, Radioactivity, Equilibrium, or Electrochemistry).
- **Post-animation description & lecture continuation:** Immediately after every interactive animation panel, include a structured walkthrough block describing what the learner is observing in that model, an analytical note (in Detailed tier), and a narrative transition continuing the lecture to the next concept.
- **Multiple animations per lecture:** Never rely on a single static or lonely animation when a concept spans multiple mechanisms (e.g., macro motion vs force-time graph vs friction boundary; circuit loop vs I-V curve vs power dissipation; atomic shell vs energy-level emission vs periodic trend).
- **Mandatory headings & labels:** Every 3D and 2D animation panel must display a clear heading, concise subtitle, and visible part labels (both on-canvas/SVG callouts and interactive legend items).
- **Mandatory hover / focus inspection:** Every labeled part in both 3D WebGL scenes (via `THREE.Raycaster` + `userData.partInfo`) and 2D SVG/Canvas animations (via pointer hover + keyboard focus) must reveal a tooltip or live inspector readout explaining what that component is, what it does, and how it responds to parameter changes.
- **Dynamic scaling with depth:** Switching between `Precise`, `Medium`, and `Detailed` must visibly add or remove companion animations and detail blocks immediately.

## 4. SEO & AI-Agent Discoverability
- **Semantic structure:** Use clear `<h1>`–`<h3>` hierarchy, `<article>`, `<section>`, `<dl>` definitions, and plain-language summaries so both human readers and AI agents extract concepts accurately.
- **Metadata & JSON-LD:** Maintain `<meta name="description">`, Open Graph metadata, and dynamic Schema.org `JSON-LD` (`WebSite`, `EducationalOrganization`, and `LearningResource` per active topic) alongside `llms.txt` at the web root.
- **Direct-answer clarity:** Open every lecture with a crisp, self-contained explanation and formula block so search engines and AI assistants can cite exact definitions, variables, and units cleanly.
