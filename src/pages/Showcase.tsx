import { useMemo, useState } from "react";
import { Player } from "@remotion/player";
import { InteractiveShowcase } from "@/remotion/InteractiveShowcase";
import {
  DEFAULT_VIDEO_PROPS,
  VIDEO_DURATION,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  type VideoLocale,
  type VideoPerspective,
  type VideoProps,
  type VideoSector,
} from "@/remotion/types";
import SEOHead from "@/components/SEOHead";

const LOCALES: { code: VideoLocale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "wo", label: "Wolof" },
  { code: "zh", label: "中文" },
  { code: "it", label: "Italiano" },
];

const SECTORS: { code: VideoSector; label: string }[] = [
  { code: "solar", label: "Solar energy" },
  { code: "fintech", label: "Fintech & remittances" },
  { code: "mining", label: "Mining & infrastructure" },
  { code: "agri", label: "Agribusiness" },
];

const PERSPECTIVES: { code: VideoPerspective; label: string }[] = [
  { code: "investor", label: "Institutional investor" },
  { code: "sovereign", label: "Sovereign partner" },
  { code: "developer", label: "Project developer" },
];

const controlLabel = "block text-[11px] font-medium uppercase tracking-[0.18em] text-sand-400 mb-2";
const selectClass =
  "w-full rounded-md border border-sand-500/20 bg-atlantic-950 px-3 py-2 text-sm text-sand-50 focus:border-amber-500/60 focus:outline-none";

const Showcase = () => {
  const [props, setProps] = useState<VideoProps>(DEFAULT_VIDEO_PROPS);
  const [showInspector, setShowInspector] = useState(false);

  const set = <K extends keyof VideoProps>(key: K, value: VideoProps[K]) =>
    setProps((p) => ({ ...p, [key]: value }));

  const inputProps = useMemo(() => ({ ...props, partnerName: props.partnerName }), [props]);

  return (
    <div className="min-h-screen bg-atlantic-900 pt-24 pb-16">
      <SEOHead
        title="Interactive Video Showcase — Dakar Capital"
        description="A programmatic video rendered live in your browser with React: switch language, sector, ticket size and perspective while the film keeps playing."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-500">Programmatic video</p>
        <h1 className="mt-3 font-serif text-3xl text-sand-50 sm:text-4xl lg:text-5xl">
          One film, rendered live in your browser
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sand-300 sm:text-base">
          This is not a pre-recorded file. Every frame is drawn on the fly by the same technology
          that powers this platform. Change the language, sector, ticket size or perspective below —
          the film updates on the exact frame you are watching, without pausing.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* Player */}
          <div className="overflow-hidden rounded-xl border border-sand-500/15 shadow-2xl shadow-black/50">
            <Player
              component={InteractiveShowcase as unknown as React.ComponentType<Record<string, unknown>>}
              inputProps={inputProps}
              durationInFrames={VIDEO_DURATION}
              fps={VIDEO_FPS}
              compositionWidth={VIDEO_WIDTH}
              compositionHeight={VIDEO_HEIGHT}
              style={{ width: "100%", aspectRatio: "16 / 9" }}
              controls
              loop
              clickToPlay
              acknowledgeRemotionLicense
            />
          </div>

          {/* Live controls */}
          <aside className="space-y-6 rounded-xl border border-sand-500/15 bg-atlantic-950/60 p-6">
            <h2 className="font-serif text-lg text-sand-50">Live controls</h2>

            <div>
              <label className={controlLabel}>Language · Langue · Làkk · 语言 · Lingua</label>
              <select
                className={selectClass}
                value={props.locale}
                onChange={(e) => set("locale", e.target.value as VideoLocale)}
              >
                {LOCALES.map((l) => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={controlLabel}>Sector</label>
              <select
                className={selectClass}
                value={props.selectedSector}
                onChange={(e) => set("selectedSector", e.target.value as VideoSector)}
              >
                {SECTORS.map((s) => (
                  <option key={s.code} value={s.code}>{s.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={controlLabel}>Perspective</label>
              <select
                className={selectClass}
                value={props.perspective}
                onChange={(e) => set("perspective", e.target.value as VideoPerspective)}
              >
                {PERSPECTIVES.map((p) => (
                  <option key={p.code} value={p.code}>{p.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={controlLabel}>
                Indicative ticket — ${props.ticketSizeMillions}M
              </label>
              <input
                type="range"
                min={1}
                max={100}
                step={1}
                value={props.ticketSizeMillions}
                onChange={(e) => set("ticketSizeMillions", Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <label className={controlLabel}>Dedication (optional)</label>
              <input
                type="text"
                maxLength={60}
                placeholder="e.g. Meridian Partners"
                value={props.partnerName}
                onChange={(e) => set("partnerName", e.target.value)}
                className={selectClass}
              />
            </div>

            <label className="flex items-center gap-3 text-sm text-sand-300">
              <input
                type="checkbox"
                checked={props.showWatermark}
                onChange={(e) => set("showWatermark", e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
              Confidential watermark
            </label>

            <button
              type="button"
              onClick={() => setShowInspector((v) => !v)}
              className="w-full rounded-md border border-amber-500/40 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-amber-500 transition-colors hover:bg-amber-500/10"
            >
              {showInspector ? "Hide" : "Show"} live data driving this frame
            </button>

            {showInspector && (
              <pre className="max-h-64 overflow-auto rounded-md bg-black/40 p-4 text-[11px] leading-relaxed text-sand-300">
                {JSON.stringify(inputProps, null, 2)}
              </pre>
            )}
          </aside>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-sand-400">
          Illustrative demonstration of programmatic video rendering. Figures shown are indicative
          and do not constitute an offer of securities.
        </p>
      </div>
    </div>
  );
};

export default Showcase;
