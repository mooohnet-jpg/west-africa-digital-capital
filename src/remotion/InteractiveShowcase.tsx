import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { SCENES, type VideoProps } from './types';
import { VIDEO_I18N } from './i18n-video';

// Brand palette for the video canvas (mirrors site tokens; canvas renders outside the DOM theme).
const NAVY = 'hsl(218, 42%, 10%)';
const NAVY_2 = 'hsl(218, 38%, 16%)';
const GOLD = 'hsl(42, 70%, 55%)';
const SAND = 'hsl(36, 30%, 88%)';
const MUTED = 'hsl(218, 15%, 65%)';

const font = (locale: string) =>
  locale === 'zh' ? '"Noto Sans SC", system-ui, sans-serif' : '"Playfair Display", Georgia, serif';
const body = (locale: string) => (locale === 'zh' ? '"Noto Sans SC", system-ui, sans-serif' : 'Inter, system-ui, sans-serif');

const useFadeIn = (delay = 0, dur = 20) => {
  const f = useCurrentFrame();
  return interpolate(f, [delay, delay + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
};

/** Exit fade at end of each Sequence for cinematic dissolves. */
const SceneShell: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 15, duration - 15, duration], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(f, [0, duration], [1.02, 1], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity, transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};

const Kicker: React.FC<{ children: React.ReactNode; locale: string }> = ({ children, locale }) => (
  <div style={{ color: GOLD, fontFamily: body(locale), fontSize: 26, letterSpacing: locale === 'zh' ? 4 : 8, textTransform: 'uppercase' }}>{children}</div>
);

const Splash: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 200 } });
  const bloom = interpolate(f, [0, 90], [0.2, 0.9], { extrapolateRight: 'clamp' });
  const sub = useFadeIn(35);
  const ded = useFadeIn(60);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', width: 1400, height: 3, top: 540, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, opacity: bloom * 0.6, filter: 'blur(2px)' }} />
      <div style={{ width: 120, height: 120, border: `3px solid ${GOLD}`, transform: `rotate(45deg) scale(${s})`, marginBottom: 70, boxShadow: `0 0 ${60 * bloom}px ${GOLD}` }} />
      <div style={{ fontFamily: font(p.locale), color: SAND, fontSize: 120, transform: `translateY(${(1 - s) * 40}px)`, opacity: s }}>Dakar Capital</div>
      <div style={{ opacity: sub, marginTop: 20 }}><Kicker locale={p.locale}>{t.brandTag}</Kicker></div>
      {p.partnerName.trim() && (
        <div style={{ opacity: ded, marginTop: 60, textAlign: 'center', fontFamily: body(p.locale) }}>
          <div style={{ color: MUTED, fontSize: 28 }}>{t.preparedFor}</div>
          <div style={{ color: GOLD, fontSize: 52, marginTop: 10, fontFamily: font(p.locale) }}>{p.partnerName.trim().slice(0, 60)}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Device: React.FC<{ w: number; h: number; delay: number; label: string; locale: string }> = ({ w, h, delay, label, locale }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - delay, fps, config: { damping: 18 } });
  return (
    <div style={{ transform: `translateY(${(1 - s) * 120}px)`, opacity: s, textAlign: 'center' }}>
      <div style={{ width: w, height: h, borderRadius: 18, border: `2px solid ${GOLD}55`, background: NAVY_2, padding: 14, boxShadow: '0 30px 80px rgba(0,0,0,.5)' }}>
        <div style={{ height: '18%', background: `linear-gradient(90deg, ${GOLD}33, transparent)`, borderRadius: 6 }} />
        {[0.7, 0.5, 0.85, 0.4].map((x, i) => (
          <div key={i} style={{ height: 10, width: `${x * 100}%`, background: `${SAND}22`, borderRadius: 4, marginTop: 16 }} />
        ))}
      </div>
      <div style={{ color: MUTED, fontFamily: body(locale), fontSize: 22, marginTop: 18 }}>{label}</div>
    </div>
  );
};

const Macro: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const f = useCurrentFrame();
  const labels = t.devices.split(' · ');
  return (
    <AbsoluteFill style={{ padding: '110px 140px' }}>
      <Kicker locale={p.locale}>Dakar · {t.illustrative === 'Illustrative' ? 'West Africa' : 'ECOWAS'}</Kicker>
      <div style={{ fontFamily: font(p.locale), color: SAND, fontSize: 80, marginTop: 16, opacity: useFadeIn(5) }}>{t.macroTitle}</div>
      <div style={{ display: 'flex', gap: 60, marginTop: 50 }}>
        {t.macroStats.map((s, i) => {
          const o = interpolate(f, [20 + i * 12, 45 + i * 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const n = Math.round(Number(s.value) * o);
          return (
            <div key={i} style={{ opacity: o, borderLeft: `3px solid ${GOLD}`, paddingLeft: 24 }}>
              <div style={{ color: GOLD, fontSize: 84, fontFamily: font(p.locale) }}>{n}</div>
              <div style={{ color: MUTED, fontSize: 26, fontFamily: body(p.locale), maxWidth: 360 }}>{s.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 60, alignItems: 'flex-end', marginTop: 70 }}>
        <Device w={620} h={360} delay={160} label={labels[0]} locale={p.locale} />
        <Device w={300} h={380} delay={185} label={labels[1]} locale={p.locale} />
        <Device w={170} h={330} delay={210} label={labels[2]} locale={p.locale} />
      </div>
    </AbsoluteFill>
  );
};

const Deal: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const f = useCurrentFrame();
  const sector = t.sectors[p.selectedSector];
  const persp = t.perspectives[p.perspective];
  const size = Math.max(0.5, Math.min(100, p.ticketSizeMillions));
  const shown = interpolate(f, [30, 90], [0, size], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  // Illustrative split: senior share tilts by perspective.
  const split = p.perspective === 'investor' ? [60, 25, 15] : p.perspective === 'sovereign' ? [50, 20, 30] : [45, 25, 30];
  const grow = interpolate(f, [60, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const names = [t.stack.senior, t.stack.mezz, t.stack.equity];
  return (
    <AbsoluteFill style={{ padding: '110px 140px', display: 'flex', flexDirection: 'row', gap: 90 }}>
      <div style={{ flex: 1 }}>
        <Kicker locale={p.locale}>{t.dealTitle}</Kicker>
        <div style={{ fontFamily: font(p.locale), color: SAND, fontSize: 88, marginTop: 16 }}>{sector.name}</div>
        <div style={{ color: MUTED, fontSize: 32, fontFamily: body(p.locale), marginTop: 14, maxWidth: 760 }}>{sector.detail}</div>
        <div style={{ marginTop: 60, color: MUTED, fontSize: 24, fontFamily: body(p.locale) }}>{t.ticket}</div>
        <div style={{ color: GOLD, fontSize: 110, fontFamily: font(p.locale) }}>${shown.toFixed(size < 10 ? 1 : 0)}M</div>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ color: SAND, fontSize: 28, fontFamily: body(p.locale) }}>{persp.label}</div>
          {persp.kpis.map((k, i) => {
            const o = interpolate(f, [150 + i * 20, 175 + i * 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return <div key={k} style={{ opacity: o, transform: `translateX(${(1 - o) * 30}px)`, color: MUTED, fontSize: 28, fontFamily: body(p.locale) }}><span style={{ color: GOLD }}>◆ </span>{k}</div>;
          })}
        </div>
      </div>
      <div style={{ width: 620, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24 }}>
        {split.map((pct, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: SAND, fontSize: 26, fontFamily: body(p.locale), marginBottom: 8 }}>
              <span>{names[i]}</span><span style={{ color: GOLD }}>${((size * pct) / 100).toFixed(1)}M · {pct}%</span>
            </div>
            <div style={{ height: 44, background: `${SAND}11`, borderRadius: 6, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct * grow}%`, background: `linear-gradient(90deg, ${GOLD}, ${GOLD}88)`, opacity: 1 - i * 0.25 }} />
            </div>
          </div>
        ))}
        <div style={{ color: MUTED, fontSize: 20, fontFamily: body(p.locale), fontStyle: 'italic' }}>{t.illustrative}</div>
      </div>
    </AbsoluteFill>
  );
};

const Portal: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const f = useCurrentFrame();
  const card = (title: string, items: string[], base: number, icon: string) => (
    <div style={{ flex: 1, background: NAVY_2, border: `1px solid ${GOLD}44`, borderRadius: 16, padding: 44 }}>
      <Kicker locale={p.locale}>{title}</Kicker>
      {items.map((it, i) => {
        const o = interpolate(f, [base + i * 25, base + 20 + i * 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={it} style={{ opacity: o, marginTop: 28, padding: '22px 26px', borderRadius: 10, background: `${SAND}0d`, color: SAND, fontSize: 30, fontFamily: body(p.locale) }}>
            <span style={{ color: GOLD, marginRight: 14 }}>{icon}</span>{it}
          </div>
        );
      })}
    </div>
  );
  return (
    <AbsoluteFill style={{ padding: '110px 140px' }}>
      <div style={{ fontFamily: font(p.locale), color: SAND, fontSize: 80, opacity: useFadeIn(0) }}>{t.portalTitle}</div>
      <div style={{ display: 'flex', gap: 50, marginTop: 50 }}>
        {card(t.aiLabel, t.aiItems, 25, '✦')}
        {card(t.vdrLabel, t.docs, 200, '▣')}
      </div>
    </AbsoluteFill>
  );
};

const Pdf: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const f = useCurrentFrame();
  const progress = interpolate(f, [20, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: font(p.locale), color: SAND, fontSize: 76 }}>{t.pdfTitle}</div>
      <div style={{ display: 'flex', gap: 30, marginTop: 60 }}>
        {(['EN', 'FR', 'WO', '中文', 'IT']).map((l, i) => {
          const o = interpolate(f, [30 + i * 15, 50 + i * 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={l} style={{ opacity: o, transform: `translateY(${(1 - o) * 40}px)`, width: 150, height: 200, background: SAND, borderRadius: 6, padding: 16, position: 'relative' }}>
              <div style={{ height: 8, background: GOLD, width: '60%' }} />
              {[0.9, 0.7, 0.8, 0.5].map((w, j) => <div key={j} style={{ height: 5, background: `${NAVY}44`, width: `${w * 100}%`, marginTop: 12 }} />)}
              <div style={{ position: 'absolute', bottom: 12, left: 16, color: NAVY, fontWeight: 700, fontFamily: body('en') }}>{l}</div>
            </div>
          );
        })}
      </div>
      <div style={{ width: 900, height: 6, background: `${SAND}22`, borderRadius: 3, marginTop: 60 }}>
        <div style={{ width: `${progress * 100}%`, height: '100%', background: GOLD, borderRadius: 3 }} />
      </div>
      <div style={{ display: 'flex', gap: 80, marginTop: 24, fontFamily: body(p.locale), fontSize: 26 }}>
        {t.pdfSteps.map((s, i) => <span key={s} style={{ color: progress > (i + 0.5) / 3 ? GOLD : MUTED }}>{s}</span>)}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const a = useFadeIn(0, 30), b = useFadeIn(40, 30), c = useFadeIn(80, 30);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ opacity: a, fontFamily: font(p.locale), color: SAND, fontSize: 84 }}>{t.outroLine}</div>
      <div style={{ opacity: b, marginTop: 40, color: GOLD, fontFamily: font(p.locale), fontSize: 44, fontStyle: 'italic' }}>{t.founder}</div>
      <div style={{ opacity: c, marginTop: 50 }}><Kicker locale={p.locale}>dakar.capital</Kicker></div>
    </AbsoluteFill>
  );
};

const SubtitleBar: React.FC<VideoProps> = (p) => {
  const f = useCurrentFrame();
  const sub = VIDEO_I18N[p.locale].subtitles.find((s) => f >= s.from && f <= s.to);
  if (!sub) return null;
  const o = interpolate(f, [sub.from, sub.from + 8, sub.to - 8, sub.to], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', bottom: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o }}>
      <div style={{ background: 'rgba(5,10,20,.72)', padding: '16px 34px', borderRadius: 8, color: SAND, fontSize: 36, fontFamily: body(p.locale), maxWidth: 1500, textAlign: 'center', borderBottom: `2px solid ${GOLD}` }}>
        {sub.text}
      </div>
    </div>
  );
};

const Watermark: React.FC<VideoProps> = (p) => {
  const t = VIDEO_I18N[p.locale];
  const label = `${t.confidential} · ${p.partnerName.trim() || 'Dakar Capital'}`;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -600, transform: 'rotate(-30deg)', display: 'flex', flexWrap: 'wrap', gap: '120px 160px', alignContent: 'center', justifyContent: 'center' }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} style={{ color: `${SAND}14`, fontSize: 34, fontFamily: body(p.locale), letterSpacing: 6, whiteSpace: 'nowrap' }}>{label}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const InteractiveShowcase: React.FC<VideoProps> = (props) => {
  const t = VIDEO_I18N[props.locale];
  const scenes: [keyof typeof SCENES, React.FC<VideoProps>][] = [
    ['splash', Splash], ['macro', Macro], ['deal', Deal], ['portal', Portal], ['pdf', Pdf], ['outro', Outro],
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 20%, ${NAVY_2}, ${NAVY} 70%)` }}>
      {scenes.map(([key, Comp]) => (
        <Sequence key={key} from={SCENES[key].from} durationInFrames={SCENES[key].duration}>
          <SceneShell duration={SCENES[key].duration}><Comp {...props} /></SceneShell>
        </Sequence>
      ))}
      <AbsoluteFill style={{ pointerEvents: 'none', boxShadow: 'inset 0 0 260px rgba(0,0,0,.65)' }} />
      {props.showWatermark && <Watermark {...props} />}
      <SubtitleBar {...props} />
      <div style={{ position: 'absolute', bottom: 22, right: 40, color: MUTED, fontSize: 16, fontFamily: body(props.locale) }}>{t.disclaimer}</div>
    </AbsoluteFill>
  );
};
