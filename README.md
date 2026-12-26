# Talent & Performance Intelligence Lab

[**Open the interactive demo**](https://liamwjeyre.github.io/talent-development-lab/)

An independent portfolio prototype by Liam Worthington-Eyre, demonstrating evidence-led people development, transparent coaching preparation, shared learning plans and the operational case for better preparation workflows.

## A better starting point for coaching

Developing people has been a big part of my time as a manager. I have supported around 20 colleagues who progressed or were promoted, and I built an internal evidence ledger because valuable work can get lost when it happens outside the main dashboard metrics.

This separate prototype is about preparing for better conversations. A person can add context to an example, share it or withdraw it. The manager gets a structured brief rather than an automated judgement. I deliberately left out scoring, ranking and recommendations about promotions.

The workspace contains six fictional learners and 18 fictional evidence records. Its preparation calculations are scenarios, not a measurement of my team or a claim that this is a production HR system.

[Read the case study](https://liamwjeyre.github.io/talent-development-lab/case-study.html) · [Try the demo](https://liamwjeyre.github.io/talent-development-lab/)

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

- `engine.js`: fictional dataset, evidence sharing and consent-state transitions, deterministic brief rendering, action validation and capacity calculations.
- `app.js`: interface and session state.
- `template.html`: responsive visual design and page structure.
- `build.js`: standalone HTML builder.
- `index.html`: deployable artifact.
- `test.js`: core logic regression tests.
- `test-browser.js`: optional interaction tests.

## Visual assets

The artwork, icons and sharing images live in the [portfolio assets folder](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). For a local preview with the original styling, put that folder alongside this project so the relative `../assets/` paths work. The app logic does not need the artwork.
