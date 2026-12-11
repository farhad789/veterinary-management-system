# Project memory

## Product intent & audience

- Veterinary management & diagnostic system (branded **VetRay**) focused on canine cases.
- Diagnostic reasoning engine takes checked symptoms/signs and produces a diagnosis with confidence scoring (low → moderate → moderate-to-high → high).
- Landing page is explicitly oriented toward **client acquisition**: convincing vets/practices of product value.
- Claimed product scale surfaced on landing: 50+ diseases, 100+ clinical rules, 7 languages, 24/7 availability.
- Audience: veterinarians or veterinary staff entering clinical signs and reviewing engine output; landing targets prospective users.

## Brand personality & voice

- Clinical, transparent, benefit-focused. Product is consistently called "VetRay" in marketing copy.
- Marketing content uses quantified credibility (stats row) and structured benefit storytelling.

## Visual design & UX direction

- **Landing page** (`LandingPage.tsx`) structure:
  - Strong hero section.
  - Stats row: 50+ diseases, 100+ clinical rules, 7 languages, 24/7.
  - Four-step "How It Works" section.
  - "Why VetRay?" benefits grid.
  - Clear CTAs: trial signup and login.
- App workflow: symptom entry via checkboxes (e.g., "bloody diarrhea", "vomiting", "lethargy", "fever").
- No explicit design system, palette, or typography documented yet.

## Decisions, constraints & rationale

- **Framework:** Vite + React.
- **Tests:** 15-test suite for the diagnostic reasoning engine; run through Vite pipeline (not standalone runner) so path aliases resolve correctly.
- **Test result field:** results use `pass`, not `passed` — scripts must check the correct field name.
- **Fact extraction:** general facts are inferred from specific variants (`bloody_diarrhea`, `watery_diarrhea`, `mucous_diarrhea` → `diarrhea`); added to fix parvovirus rules PV-002/PV-003 requiring the general "diarrhea" fact.
- **Diagnostic rules:** rule IDs like PV-002, PV-003 (PV = parvovirus); rules fire on matched facts and contribute to confidence scoring.
- **Sync workflow:** local changes are synced to GitHub main via Bolt's GitHub sync; GitHub → local sync is done by fetching individual files (workspace cannot run git commands). Landing page improvements (commit ~2026-12-11: LandingPage.tsx + HANDOFF.md) were applied this way; build passes.
- **Repo:** code lives in existing `farhad789/veterinary-management-system`; no permission to create new repos from the connection.

## Open questions & assumptions

- Whether other symptom categories need general-from-specific fact inference (e.g., fever subtypes, vomiting variants).
- Whether diagnostic coverage extends beyond canine parvovirus; engine may be early-stage.
- Landing claims (50+ diseases, 100+ rules, 7 languages) — unverified whether these match actual current engine coverage.
- Whether a dedicated "vetray" repo is desired (blocked by permission limitation).
- No explicit `.bolt/prompt` instructions exist yet.