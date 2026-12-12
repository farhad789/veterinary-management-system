# Project memory

## Product intent & audience

- Veterinary management & diagnostic system (working name: VetRay) focused on canine cases.
- Diagnostic reasoning engine takes checked symptoms/signs and produces a diagnosis with confidence scoring (low → moderate → moderate-to-high → high).
- Audience: veterinarians or veterinary staff entering clinical signs and reviewing engine output.
- Educational/training component: diagnostic challenge quiz targeting students.
- Marketing/acquisition: public landing page targets client acquisition (hero, social proof, benefits, CTAs).

## Brand personality & voice

- Not yet explicitly defined; assistant communicates in a clear, clinical, and transparent tone.
- Landing page voice: benefit-oriented, trust-building, CTA-driven ("Try it free today").

## Visual design & UX direction

- Landing page structure (LandingPage.tsx):
  - Strong hero with headline and prominent trial/login buttons.
  - Stats row: 50+ diseases, 100+ clinical rules, 7 languages, 24/7 access.
  - "How It Works": 4 steps from clinical data entry to ranked hypotheses.
  - "Why VetRay?" benefits: explainable reasoning, time savings, multi-language support, role-based paths.
  - Clear CTAs throughout plus a final "Try it free today" section.
- Quiz entry point: "Start the quiz" button on the landing page; quiz renders in the preview pane.
- Diagnostic challenge UX pattern: on ~30% of quiz questions, the quiz deliberately proposes a possibly-wrong answer, asks the student if it's correct, and on rejection lets them pick the right option and add a short reason; a "Diagnostic challenge" badge marks these questions.
- Multi-language is a product-level feature (landing page advertises 7 languages; role-based paths exist).
- No explicit design system, palette, or typography documented yet.

## Decisions, constraints & rationale

- **Framework:** Vite + React.
- **Source of truth:** GitHub `farhad789/veterinary-management-system` main branch is synced into the workspace; local file fingerprints are compared against the latest commit to detect drift (fingerprints identical ⇒ file already current — no rewrite needed).
- **Quiz feature:** diagnostic challenge flow is already present in the latest GitHub version of the quiz page; verified via fingerprint match and clean build.
- **Tests:** 15-test suite for the diagnostic reasoning engine; run through Vite pipeline (not standalone runner) so path aliases resolve correctly.
- **Test result field:** results use `pass`, not `passed` — scripts must check the correct field name.
- **Fact extraction:** general facts are inferred from specific variants (e.g., `bloody_diarrhea`, `watery_diarrhea`, `mucous_diarrhea` all imply `diarrhea`); fixed a parvovirus rule (PV-002/PV-003) requiring the general "diarrhea" fact.
- **Diagnostic rules:** rule IDs follow pattern PV-002, PV-003 (PV = parvovirus). Rules fire on matched facts and contribute to confidence scoring.
- **Build:** type check and production build pass; 15/15 tests pass. Rebuild used as verification step after syncs.
- **Repo:** GitHub connection lacks permission to create new repositories; code lives in the existing `veterinary-management-system` repository.

## Open questions & assumptions

- Whether other symptom categories need general-from-specific fact inference (e.g., fever subtypes, vomiting variants).
- Whether diagnostic coverage extends beyond canine parvovirus or if the engine is early-stage (landing page claims 50+ diseases / 100+ rules — verify against actual rule set).
- Whether the landing page's claimed stats and features (7 languages, role-based paths) are fully implemented in-app.
- Whether the ~30% diagnostic-challenge trigger rate is configurable or hardcoded, and whether quiz results feed into the diagnostic engine or student tracking.
- Repo permission limitation may need resolution if a dedicated "vetray" repo is desired.