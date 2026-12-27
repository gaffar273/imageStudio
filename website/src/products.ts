import catalog from '../public/product-catalog.json'

export const products = catalog
export const glideRepository = 'https://github.com/gaffar273/GlideYT'
export const glideDownloads = {
  windows: '/downloads/glideyt/2c0d85b9da9d/GlideYT-Setup.exe',
  android: glideRepository + '/releases/latest/download/GlideYT-Android.apk',
}

export const rillboardRepository = 'https://github.com/gaffar273/Rillboard'
export const rillboardVersion = '2.4.0'
export const rillboardAndroidVersion = '1.2.0'
const rillboardDownloadDirectory = '/downloads/rillboard/' + rillboardVersion
export const rillboardDownloads = {
  android: '/downloads/rillboard/android/' + rillboardAndroidVersion + '/Rillboard.apk',
  setup: rillboardDownloadDirectory + '/Rillboard-Setup.exe',
  zip: rillboardDownloadDirectory + '/Rillboard-Windows.zip',
  standalone: rillboardDownloadDirectory + '/Rillboard.exe',
  deb: rillboardDownloadDirectory + '/rillboard.deb',
  portable: rillboardDownloadDirectory + '/rillboard-linux.tar.gz',
}
