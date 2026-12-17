import catalog from '../public/product-catalog.json'

export const products = catalog
export const glideRepository = 'https://github.com/gaffar273/GlideYT'
export const glideDownloads = {
  windows: '/downloads/glideyt/2c0d85b9da9d/GlideYT-Setup.exe',
  android: glideRepository + '/releases/latest/download/GlideYT-Android.apk',
}

export const rillboardRepository = 'https://github.com/gaffar273/Rillboard'
export const rillboardVersion = '2.3.1'
const rillboardDownloadDirectory = '/downloads/rillboard/' + rillboardVersion
// Linux packages are built on Linux; until they are rebuilt they stay on 2.3.0.
const rillboardLinuxDirectory = '/downloads/rillboard/2.3.0'
export const rillboardDownloads = {
  deb: rillboardLinuxDirectory + '/rillboard.deb?build=cc0e66f',
  portable: rillboardLinuxDirectory + '/rillboard-linux.tar.gz?build=cc0e66f',
  setup: rillboardDownloadDirectory + '/Rillboard-Setup.exe?build=e3bdc3b',
  standalone: rillboardDownloadDirectory + '/Rillboard.exe?build=e3bdc3b',
}
