# Project memory

## Product intent & audience

- Veterinary management & diagnostic system (working name: VetRay) focused on canine cases.
- Diagnostic reasoning engine takes checked symptoms/signs and produces a diagnosis with confidence scoring (low → moderate → moderate-to-high → high).
- Audience: veterinarians or veterinary staff entering clinical signs and reviewing engine output.
- Educational/training component: diagnostic challenge quiz targeting students, now with a learner progress/profile view.
- Marketing/acquisition: public landing page targets client acquisition (hero, social proof, benefits, CTAs).

## Brand personality & voice

- Not yet explicitly defined; assistant communicates in a clear, clinical, and transparent tone.
- Landing page voice: benefit-oriented, trust-building, CTA-driven ("Try it free today").
- Quiz/profile copy is encouraging and learner-friendly (tiered messages, "no quizzes yet" empty state).

## Visual design & UX direction

- Landing page structure (LandingPage.tsx): hero with headline and trial/login buttons; stats row (50+ diseases, 100+ clinical rules, 7 languages, 24/7 access); "How It Works" 4 steps; "Why VetRay?" benefits; CTAs plus final "Try it free today" section.
- Quiz entry point: "Start the quiz" button on the landing page; quiz renders in the preview pane.
- Diagnostic challenge UX pattern: on ~30% of quiz questions the quiz deliberately proposes a possibly-wrong answer, asks the student if it's correct, and on rejection lets them pick the right option and add a short reason; "Diagnostic challenge" badge marks these.
- Quiz result screen: final score with encouraging message tiered by performance; perfect run shows "Perfect — every answer was correct" instead of the review list; best-ever score per track persisted on-device.
- Answer review UX: each missed case is its own card showing case text + category, student's pick in red, correct answer in green, full explanation; challenge questions additionally show the badge, suggested wrong answer, and the student's written reason.
- "My progress" profile view inside the quiz page, opened via a header button:
  - Totals row: quizzes completed, average score %, best score.
  - Improvement trend: recent vs earlier attempts labeled "Improving" / "Steady" / "Needs review"; with <3 attempts shows a "complete more quizzes" prompt instead.
  - Bar chart of last 12 attempts, color-coded green (80%+) / red (<50%).
  - History list: every attempt with track, score, %, date — newest first; empty state when no history.
- All quiz/profile UI is bilingual (Persian default, English).
- No explicit design system, palette, or typography documented yet.

## Decisions, constraints & rationale

- **Framework:** Vite + React.
- **Source of truth:** GitHub `farhad789/veterinary-management-system` main branch is synced into the workspace; local file fingerprints compared against latest commit to detect drift (identical fingerprints ⇒ no rewrite needed).
- **Attempt logging:** every completed quiz attempt is saved via `saveAttempt` to device-local storage (no accounts on the public quiz page); profile reads this log. Complements per-track best score.
- **Trend logic:** recent-vs-earlier comparison over the attempt log; under 3 attempts suppresses the trend label.
- **Tests:** 15-test suite for the diagnostic reasoning engine, run through the Vite pipeline so path aliases resolve; results use `pass` (not `passed`) — scripts must check the correct field.
- **Fact extraction:** general facts inferred from specific variants (e.g., `bloody_diarrhea`/`watery_diarrhea`/`mucous_diarrhea` imply `diarrhea`); fixed parvovirus rules PV-002/PV-003 requiring the general fact; rule IDs follow PV-xxx pattern.
- **Build:** type check + production build pass; 15/15 tests; rebuild used as verification after syncs and feature work. Headless simulation used to verify quiz/profile flows.
- **Environment:** preview console shows a pre-existing warning about missing Supabase env variables — sign-in features in the main app need those configured; unrelated to the quiz.
- **Repo:** GitHub connection can't create new repositories; code lives in the existing `veterinary-management-system` repo.

## Open questions & assumptions

- Whether other symptom categories need general-from-specific fact inference (e.g., fever subtypes, vomiting variants).
- Whether diagnostic coverage extends beyond canine parvovirus; landing page claims 50+ diseases / 100+ rules — verify against the actual rule set.
- Whether landing page claims (7 languages, role-based paths) are fully implemented in-app.
- Whether the ~30% diagnostic-challenge trigger rate is configurable or hardcoded, and whether quiz results feed into the diagnostic engine or student tracking.
- Whether on-device quiz/progress data should later sync to a backend (e.g., Supabase, which is referenced but unconfigured) for cross-device student tracking.
- Repo permission limitation may need resolution if a dedicated "vetray" repo is desired.