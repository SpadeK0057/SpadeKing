// prettier-ignore
export default {
  name: 'SpadeKing',
  short_name: 'SpadeKing',
  description:
    "Web-based open source HD clone of 3DO and NWC's 2000 card game SpadeKing",
  lang: 'en-US',
  display: 'fullscreen',
  orientation: 'landscape',
  start_url: './',
  scope: '.',
  background_color: '#072428',
  theme_color: '#072428',
  faviconSvgToPngSizes: [36, 72, 96, 120, 128, 144, 152, 180, 192],
  logoSvgToPngSizes: [384, 512],
  faviconMaskableSvgSizes: [36, 48, 57, 60, 72, 76, 96, 114, 120, 128, 144, 152, 180, 192, 256],
  logoMaskableSvgSizes: [384, 512],
  iconNames: {
    faviconSvg: 'favicon.svg',
    faviconPng: 'favicon-%s.png',
    faviconMaskableSvg: 'favicon_maskable.svg',
    logoSvg: 'logo.svg',
    logoPng: 'logo-%s.png',
    logoMaskableSvg: 'logo_maskable.svg',
  }
}
