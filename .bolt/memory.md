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

- Landing page structure (LandingPage.tsx): hero with headline and trial/login buttons; stats row (50+ diseases, 100+ clinical rules, 7 languages, 24/7 access); "How It Works" 4 steps; "Why VetRay?" benefits; CTAs plus final "Try it free today" section.
- Quiz entry point: "Start the quiz" button on the landing page; quiz renders in the preview pane.
- Diagnostic challenge UX pattern: on ~30% of quiz questions the quiz deliberately proposes a possibly-wrong answer, asks the student if it's correct, and on rejection lets them pick the right option and add a short reason; "Diagnostic challenge" badge marks these.
- Quiz result screen (new): final score with encouraging message tiered by performance; perfect run shows "Perfect — every answer was correct" instead of the review list; best-ever score per track persisted on-device across attempts.
- Answer review UX: each missed case is its own card showing case text + category, student's pick in red, correct answer in green, full explanation; challenge questions additionally show the badge, the system's suggested wrong answer, and the student's written reason.
- Quiz UI is bilingual (Persian and English).
- No explicit design system, palette, or typography documented yet.

## Decisions, constraints & rationale

- **Framework:** Vite + React.
- **Source of truth:** GitHub `farhad789/veterinary-management-system` main branch is synced into the workspace; local file fingerprints are compared against the latest commit to detect drift (fingerprints identical ⇒ file already current — no rewrite needed).
- **Quiz feature:** diagnostic challenge flow exists in the latest GitHub version of the quiz page; score tracking + incorrect-answer review + per-track best score (device-local storage) added on top.
- **Tests:** 15-test suite for the diagnostic reasoning engine; run through the Vite pipeline so path aliases resolve correctly. Results use `pass`, not `passed` — scripts must check the correct field name.
- **Fact extraction:** general facts are inferred from specific variants (e.g., `bloody_diarrhea`, `watery_diarrhea`, `mucous_diarrhea` all imply `diarrhea`); fixed parvovirus rules PV-002/PV-003 that required the general "diarrhea" fact.
- **Diagnostic rules:** rule IDs follow pattern PV-002, PV-003 (PV = parvovirus); rules fire on matched facts and contribute to confidence scoring.
- **Build:** type check + production build pass; 15/15 tests pass; rebuild used as verification after syncs and feature work.
- **Repo:** GitHub connection lacks permission to create new repositories; code lives in the existing `veterinary-management-system` repository.

## Open questions & assumptions

- Whether other symptom categories need general-from-specific fact inference (e.g., fever subtypes, vomiting variants).
- Whether diagnostic coverage extends beyond canine parvovirus; landing page claims 50+ diseases / 100+ rules — verify against the actual rule set.
- Whether landing page claims (7 languages, role-based paths) are fully implemented in-app.
- Whether the ~30% diagnostic-challenge trigger rate is configurable or hardcoded, and whether quiz results feed into the diagnostic engine or student tracking.
- Whether best-scores stored on-device should later sync to a backend for cross-device student tracking.
- Repo permission limitation may need resolution if a dedicated "vetray" repo is desired.