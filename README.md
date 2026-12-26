# Talent & Performance Intelligence Lab

[**Open the interactive demo**](https://liamwjeyre.github.io/talent-development-lab/)

An independent portfolio prototype by Liam Worthington-Eyre, demonstrating evidence-led people development, transparent coaching preparation, shared learning plans and the operational case for better preparation workflows.

## Personal project case study

[Read the full case study](https://liamwjeyre.github.io/talent-development-lab/case-study.html) · [Open the interactive prototype](https://liamwjeyre.github.io/talent-development-lab/)

**Make contributions visible and development conversations meaningful.**

- **Business problem:** Review preparation can become time-consuming and inconsistent when achievements and valuable non-metric work are spread across different systems. The risk is that people are recognised for what is easiest to measure, not necessarily what matters.
- **Experience informing the design:** I currently lead a team of 10 and previously covered more than 30 colleagues across teams during periods without backfill. I have supported the development of approximately 20 colleagues who subsequently progressed or were promoted. At Shopify, I developed an evidence ledger for work outside core metrics and a competency/urgency matrix to improve preparation and development planning.
- **Solution decision:** I chose a shared contextual evidence ledger, voluntary career exploration and human-led coaching preparation rather than automated employee assessments. Evidence can be clarified, shared or withdrawn. The prototype deliberately avoids ranking individuals, inferring readiness or making promotion recommendations.
- **Enterprise implementation proposal:** Co-design a narrow development-conversation pilot with managers, specialists and appropriate HR/privacy stakeholders; define permitted and prohibited uses. Agree evidence ownership, correction, access, retention and review expectations; train supervisors on contextual, balanced conversations. Pilot shared records and coaching preparation with a voluntary cohort, gather feedback from both sides and revise the workflow before wider use.
- **Success measures:** Review preparation time, Quality of evidence, Development follow-through, Employee experience.

**Prototype evidence (not production results):** The demo includes six fictional learner profiles and 18 fictional evidence records. It creates a deterministic coaching brief from context-agreed shared records and allows preparation-capacity scenarios. My career progression experience is separate from the fictional demo; neither the lab nor the metrics make employment decisions.

## Explore the workspace

- Overview of fictional evidence and shared learning activities (counts describe records, not people).
- Six fictional learner profiles with voluntary learning interests.
- Contextual evidence ledger of 18 fictional entries, with clarification, sharing and withdrawal controls.
- Coaching discussion brief builder: select context-agreed, shared records for one learner; download a plain-text conversation guide.
- Three voluntary career exploration pathways and a self-selected interest matrix.
- Nine initial development actions with shared support, checkpoint and activity status; add fictional actions.
- Adjustable preparation time scenario: conversations × (current − assisted minutes) ÷ 60.
- Methodology, temporary review log, reset controls and shared-evidence CSV download.

## Design and limitations

All records and scenario values are fictional. The workflow uses deterministic templates, not a live AI model. The prototype was built with AI assistance, and illustrates how organised evidence can support human-led conversations. It does not evaluate employee performance, infer competency or readiness, rank people, allocate work, or recommend promotions or other employment decisions. It is not a production HR system. Sharing markers demonstrate interaction logic, not real consent or security. No employer data, code, measured outcomes, credentials, or internal processes are reproduced.

No external dependencies, network requests, authentication, persistence or production-grade audit controls are included. State resets on reload. Real deployment requires qualified review, authorised data, appropriate privacy and security controls, accessible correction, retention rules and independent human oversight. The illustrative capacity calculation excludes implementation, change and quality-assurance costs.

## Run locally

Open `index.html` in a browser. No installation required.
To regenerate the standalone page from its components:

```sh
node build.js
node test.js
```

Optional browser smoke tests use Playwright and a separately installed Chromium:
```sh
npm install --no-save playwright
npx playwright install chromium
node test-browser.js
```

## Source

- `engine.js` — fictional dataset, evidence sharing and consent-state transitions, deterministic brief rendering, action validation and capacity calculations.
- `app.js` — interface and session state.
- `template.html` — responsive visual design and page structure.
- `build.js` — standalone HTML builder.
- `index.html` — deployable artifact.
- `test.js` — core logic regression tests.
- `test-browser.js` — optional interaction tests.

## Visual assets

Project-specific vector artwork, SVG navigation icons, favicons and social preview graphics are maintained in the central [portfolio assets directory](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). The published project uses the sibling <code>../assets/</code> path on GitHub Pages; for a fully offline visual preview, place that directory alongside the cloned project folder (the application logic remains independent of the artwork).
