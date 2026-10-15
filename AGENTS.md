# AGENTS.md

## Architecture rules

- Programmatic video lives in `src/remotion/`: `types.ts` owns scene timing, dimensions, and props (single source of truth for the timeline); `i18n-video.ts` owns all on-screen copy and subtitle timings per locale; `InteractiveShowcase.tsx` is the pure render component driven only by props (no fetching, no global state). Why: the same composition must render identically in the in-browser player (`/showcase`, `@remotion/player`) and any future CLI MP4 render, so all variation flows through `VideoProps`.
- The `/showcase` page owns viewer-facing control state and passes it into the player as `inputProps`; never read UI state from inside the composition. Why: keeps the video deterministic and lets every control update the exact current frame without restarting playback.
