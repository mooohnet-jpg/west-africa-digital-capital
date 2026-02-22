

# Fix French and Chinese Translations + Remove Italian and Wolof

## Scope

1. **Remove Wolof (`wo`) and Italian (`it`)** from the language system entirely
2. **Fix French (`fr`) and Chinese (`zh`)** translations for hardcoded English data arrays on 6 pages + AccessRequest

## Changes

### 1. `src/i18n/translations.ts`

- Change the `Language` type from `'en' | 'fr' | 'wo' | 'zh' | 'it'` to `'en' | 'fr' | 'zh'`
- Delete the entire `wo: { ... }` block (~220 lines, lines 732-952)
- Delete the entire `it: { ... }` block (~230 lines, lines 1178-1408)
- Add new nested keys to the `TranslationSet` interface for page-level content (sectors, insights, RWA, partnerships, leadership, access request inline data)
- Add corresponding French and Chinese values for those new keys

### 2. `src/i18n/LanguageContext.tsx`

- Remove Wolof and Italian entries from the `LANGUAGES` array (lines 19 and 21)
- Add a fallback so users who previously selected `wo` or `it` in localStorage gracefully default to `en`

### 3. Page components -- move hardcoded arrays inside components

Each page has data arrays defined **outside** the component function, so they can't use `useLanguage()`. These arrays will be moved **inside** the component, after the `const { t } = useLanguage()` call, and wired to translation keys.

| Page | Arrays to move inside | Approximate new keys (per language) |
|------|----------------------|-------------------------------------|
| `Sectors.tsx` | `sectors` (6 items, 7 fields each) | ~42 |
| `Insights.tsx` | `stablecoinSections` (5 items) + alignment list (4 items) | ~19 |
| `RWADigital.tsx` | `subsections` (4 items, 7 fields each) | ~36 |
| `Partnerships.tsx` | `ministries` (6 items) + `structures` (4 items) + `legacyInstitutions` | ~52 |
| `Leadership.tsx` | `leaders` (4 items) + `services` (4 items) + `timeline` (6 items) | ~30 |
| `AccessRequest.tsx` | `AREAS_OF_INTEREST`, `ROLES`, `INSTITUTION_TYPES`, `stepMeta`, all labels | ~50 |
| `DealFlow.tsx` | Stage names (minor) | ~5 |

### 4. Execution order

1. Rewrite `translations.ts` -- remove `wo`/`it`, add ~200 new content keys with EN/FR/ZH values
2. Update `LanguageContext.tsx` -- remove `wo`/`it` from `LANGUAGES`, add localStorage fallback
3. Update all 7 page components in parallel -- move arrays inside, wire to `t.*` keys

### Technical details

**New translation key structure** (added to `TranslationSet` interface):

```text
sectorsPage.energy_label, energy_title, energy_body, energy_opportunity, energy_risk, energy_alignment, energy_statLabel
  (same pattern for logistics_, realestate_, agriculture_, fintech_, mining_)

insightsPage.section1_title, section1_body, section1_callout
  (same for sections 2-5)
  insightsPage.align1, align2, align3, align4

rwaPage.infra_label, infra_title, infra_opportunity, infra_capitalImpact, infra_regulatory, infra_institutional, infra_asian, infra_stat1Value, infra_stat1Label
  (same for mining_, realestate_, agriculture_)

partnershipsPage.ministry1_name, ministry1_role, ministry1_desc, ministry1_mandate1/2/3
  (same for ministries 2-6)
  partnershipsPage.struct1_type, struct1_full, struct1_desc, struct1_suitable1/2/3
  (same for structs 2-4)
  partnershipsPage.legacy1_name, legacy1_fullName, legacy1_role, legacy1_alignment
  (same for legacy 2-3)

leadershipPage.leader1_name, leader1_title, leader1_context, leader1_focus
  (same for leaders 2-4)
  leadershipPage.service1_title, service1_desc (same for 2-4)
  leadershipPage.timeline1_year, timeline1_event (same for 2-6)

accessRequest.title, subtitle, returnToPlat, submittedTitle, submittedBody, ...
  area1-8, role1-8, instType1-9, step1-5 labels
  all form field labels, placeholders, compliance text
```

No database changes needed. No new dependencies.
