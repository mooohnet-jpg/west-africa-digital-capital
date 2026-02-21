

# Complete Translation Fix — Concrete Plan

## Problem Summary

Six pages and the Access Request form have large blocks of hardcoded English text inside static data arrays that sit **outside** the React component, so they never use the `useLanguage()` hook. The `TranslationSet` interface only covers headers and labels — not the actual body content in these arrays.

## What Needs to Change

### 1. Expand `src/i18n/translations.ts`

Add new keys to the `TranslationSet` interface and provide values in all 5 languages (en, fr, wo, zh, it) for:

**Sectors page** (6 sectors x 7 fields = 42 keys):
- `sectorsPage.energy_label`, `energy_title`, `energy_body`, `energy_opportunity`, `energy_risk`, `energy_alignment`, `energy_statLabel`
- Same pattern for `logistics_`, `realestate_`, `agriculture_`, `fintech_`, `mining_`

**Insights page** (5 sections x 3 fields = 15 keys):
- `insightsPage.section1_title`, `section1_body`, `section1_callout`
- Same for sections 2-5

**RWA Digital page** (4 subsections x 7 fields = 28 keys):
- `rwaPage.infra_label`, `infra_title`, `infra_opportunity`, `infra_capitalImpact`, `infra_regulatory`, `infra_institutional`, `infra_asian`
- Same for `mining_`, `realestate_`, `agriculture_`

**Partnerships page** (6 ministries x 3 fields + 4 structures x 3 fields = 30 keys):
- `partnershipsPage.ministry1_name`, `ministry1_role`, `ministry1_desc`
- `partnershipsPage.structure1_type`, `structure1_full`, `structure1_desc`

**Leadership page** (4 leaders x 3 fields + 4 services x 2 fields + 6 timeline entries = 26 keys):
- `leadershipPage.leader1_name`, `leader1_title`, `leader1_context`, `leader1_focus`
- `leadershipPage.service1_title`, `service1_desc`
- `leadershipPage.timeline1_year`, `timeline1_event`

**Access Request page** (~60 keys):
- `accessRequest.title`, `returnToPlat`, `submittedTitle`, `submittedBody`, etc.
- Step labels, field labels, placeholders, area names, role names, institution types, compliance text, review labels

### 2. Move data arrays inside components

In each of the 6 page files, move the static arrays (e.g., `stablecoinSections`, `sectors`, `subsections`, `ministries`, `structures`, `leaders`) **inside** the component function body, after the `const { t } = useLanguage()` call. Replace each hardcoded string with the corresponding `t.pageName.key`.

### 3. Wire up `AccessRequest.tsx`

- Import `useLanguage`
- Move `AREAS_OF_INTEREST`, `ROLES`, `INSTITUTION_TYPES`, `stepMeta` inside the component
- Replace all hardcoded labels, placeholders, headings, compliance text, and button text with translation keys

## Files Modified

| File | Change |
|------|--------|
| `src/i18n/translations.ts` | Add ~200 new keys to interface + values in 5 languages |
| `src/pages/Sectors.tsx` | Move `sectors` array inside component, use `t.sectorsPage.*` |
| `src/pages/Insights.tsx` | Move `stablecoinSections` inside component, use `t.insightsPage.*` |
| `src/pages/RWADigital.tsx` | Move `subsections` inside component, use `t.rwaPage.*` |
| `src/pages/Partnerships.tsx` | Move `ministries` + `structures` inside component, use `t.partnershipsPage.*` |
| `src/pages/Leadership.tsx` | Move `leaders`, `services`, `timeline` inside component, use `t.leadershipPage.*` |
| `src/pages/DealFlow.tsx` | Minor — mostly wired already, check remaining hardcoded strings |
| `src/pages/AccessRequest.tsx` | Full i18n integration — all 5 steps translated |

## Execution Order

1. Write the expanded `translations.ts` (single large file write — all languages, all keys)
2. Update all 7 page components in parallel (move arrays inside, wire to translation keys)

No database changes required. No new dependencies.

