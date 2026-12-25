
const BUILD_APP_VERSION = typeof APP_VERSION !== 'undefined' ? APP_VERSION : '0.0.0-dev'
export const DEFAULT_PRIMARY_COLOR = '#48C7C5'

// Persist one swatch identity even when its contrast changes on light surfaces.
export function resolvePrimaryColor (color, theme) {
  const swatch = color || DEFAULT_PRIMARY_COLOR
  if (theme === 'light' && swatch.toUpperCase() === DEFAULT_PRIMARY_COLOR) return '#142D4E'
  if (theme === 'light' && swatch.toUpperCase() === '#E6E6E6') return '#303030'
  return swatch
}

export default {
  /** Web UI release label (footer, docs cross-reference). */
  appVersion: BUILD_APP_VERSION,
  navTheme: 'light', // theme for nav menu
  primaryColor: DEFAULT_PRIMARY_COLOR,
  layout: 'sidemenu', // nav menu position: `sidemenu` or `topmenu`
  contentWidth: 'Fluid', // layout of content: `Fluid` or `Fixed`, only works when layout is topmenu
  fixedHeader: true,
  fixSiderbar: true, // sticky sidebar
  multiTab: true, // keep page workspaces available while switching top navigation
  colorWeak: false,
  menu: {
    locale: true
  },
  title: 'QuantSquirrel',
  pwa: false,
  iconfontUrl: '',
  production: process.env.NODE_ENV === 'production' && process.env.VUE_APP_PREVIEW !== 'true'

}
