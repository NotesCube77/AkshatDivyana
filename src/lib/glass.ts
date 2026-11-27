/**
 * One shared, un-tinted floral layer sits behind the page. It is a sibling of
 * the app content (never an ancestor), so simple-liquid-glass can sample it on
 * WebGL devices while the page keeps its crisp fixed background.
 */
export const FLORAL_BACKDROP_SELECTOR = '#floral-backdrop';

export const glassSurfaceProps = {
  backdropSelector: FLORAL_BACKDROP_SELECTOR,
  radius: 999,
  border: 0.07,
  frost: 0,
  scale: 140,
  blur: 0,
  saturation: 145,
  quality: 'low',
  glassColor: 'rgba(255, 255, 255, 0.3)',
  borderColor: 'rgba(255, 255, 255, 0.7)',
  reveal: 'immediate',
  elasticity: 0,
  clickRipple: 'ripple',
  rippleIntensity: 0.55,
} as const;

/**
 * Cards are optical glass, not fogged CSS boxes: zero frost, zero blur, and a
 * thin white tint so the floral photograph reads clearly through the surface.
 * Desktop Chromium renders the SVG lens; phones refract through WebGL.
 */
export const glassCardProps = {
  ...glassSurfaceProps,
  radius: 16,
  border: 0.06,
  frost: 0,
  blur: 0,
  scale: 150,
  saturation: 145,
  glassColor: 'rgba(255, 255, 255, 0.22)',
  borderColor: 'rgba(255, 255, 255, 0.6)',
  refraction: 'lens',
  optics: 'liquidgl',
  clickRipple: false,
} as const;

/** Larger quiet stages (archive tray, dialog, callouts) share the same optics. */
export const glassPanelProps = {
  ...glassCardProps,
  radius: 24,
  scale: 165,
  displace: 6,
  glassColor: 'rgba(255, 255, 255, 0.2)',
  borderColor: 'rgba(255, 255, 255, 0.58)',
} as const;
