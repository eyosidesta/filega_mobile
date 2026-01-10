export default ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    apiBaseUrl: process.env.API_BASE_URL || config.extra?.apiBaseUrl || 'https://filega-backend-app-bbbaz.ondigitalocean.app',
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || config.extra?.googleMapsApiKey || '',
  },
})
