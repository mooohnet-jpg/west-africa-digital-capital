export type VideoLocale = 'en' | 'fr' | 'wo' | 'zh' | 'it';
export type VideoSector = 'solar' | 'fintech' | 'mining' | 'agri';
export type VideoPerspective = 'investor' | 'sovereign' | 'developer';

export interface VideoProps {
  partnerName: string;
  selectedSector: VideoSector;
  ticketSizeMillions: number;
  perspective: VideoPerspective;
  locale: VideoLocale;
  showWatermark: boolean;
}

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

/** Scene boundaries in frames. Single source of truth for timeline + subtitles. */
export const SCENES = {
  splash: { from: 0, duration: 150 },
  macro: { from: 150, duration: 390 },
  deal: { from: 540, duration: 600 },
  portal: { from: 1140, duration: 420 },
  pdf: { from: 1560, duration: 300 },
  outro: { from: 1860, duration: 390 },
} as const;

export const VIDEO_DURATION = 2250; // 75 s

export const DEFAULT_VIDEO_PROPS: VideoProps = {
  partnerName: '',
  selectedSector: 'solar',
  ticketSizeMillions: 15,
  perspective: 'investor',
  locale: 'en',
  showWatermark: false,
};
