# Project memory

## Product intent & audience

- Veterinary management & diagnostic system (working name: VetRay) focused on canine cases.
- Diagnostic reasoning engine takes checked symptoms/signs and produces a diagnosis with confidence scoring (low → moderate → moderate-to-high → high).
- Audience: veterinarians or veterinary staff entering clinical signs and reviewing engine output.

## Brand personality & voice

- Not yet explicitly defined; assistant communicates in a clear, clinical, and transparent tone.

## Visual design & UX direction

- Symptom entry via checkboxes (e.g., "bloody diarrhea", "vomiting", "lethargy", "fever").
- App is viewable via a preview pane in the development environment.
- No explicit design system, palette, or typography documented yet.

## Decisions, constraints & rationale

- **Framework:** Vite + React.
- **Tests:** 15-test suite for the diagnostic reasoning engine; run through Vite pipeline (not standalone runner) so path aliases resolve correctly.
- **Test result field:** results use `pass`, not `passed` — scripts must check the correct field name.
- **Fact extraction:** general facts are inferred from specific variants (e.g., `bloody_diarrhea`, `watery_diarrhea`, `mucous_diarrhea` all imply `diarrhea`). This was added to fix a parvovirus rule (PV-002/PV-003) that required the general "diarrhea" fact.
- **Diagnostic rules:** rule IDs follow pattern like PV-002, PV-003 (PV = parvovirus). Rules fire on matched facts and contribute to confidence scoring.
- **Build:** type check and production build both pass; all 15/15 tests pass after fix.
- **Repo:** GitHub connection lacks permission to create new repositories; code lives in the existing `veterinary-management-system` repository. Changes are local until pushed.

## Open questions & assumptions

- Whether other symptom categories need similar general-from-specific fact inference (e.g., fever subtypes, vomiting variants).
- Whether diagnostic coverage extends beyond canine parvovirus or if engine is early-stage with limited rule sets.
- No explicit `.bolt/prompt` instructions exist yet; global constraints may be added later.
- Repo permission limitation may need resolution if a dedicated "vetray" repo is desired.