export const ANIMATION_CONFIG = {
  global: {
    lenisLerp: 0.1,
    scrollIndicatorFadeDuration: 0.25,
    scrollIndicatorIdleMs: 900,
  },
  hover: {
    navRollDuration: 0.4,
    navRollStagger: 0.02,
    navRollEase: 'power3.out',
    odometerDuration: 1.0,
    odometerEase: 'power3.inOut',
    iconTiltDeg: -6,
    iconScale: 1.1,
    iconDuration: 0.25,
    hiddenWordDuration: 0.35,
    projectPreviewDuration: 0.4,
    listRowDuration: 0.25,
  },
  scroll: {
    horizontalScrub: 1,
    themeTweenDuration: 0.5,
    themeA: { bg: '#efeeeb', text: '#2b5164' },
    themeB: { bg: '#f2ebde', text: '#90211d' },
    themeDefault: { bg: '#ffffff', text: '#030303' },
    footerFillDuration: 2.0,
    footerFillEase: 'power1.inOut',
  },
} as const;
