import catalog from '../public/product-catalog.json'

export const products = catalog
export const glideRepository = 'https://github.com/gaffar273/GlideYT'
export const glideDownloads = {
  windows: '/downloads/glideyt/2c0d85b9da9d/GlideYT-Setup.exe',
  android: glideRepository + '/releases/latest/download/GlideYT-Android.apk',
}

export const rillboardRepository = 'https://github.com/gaffar273/Rillboard'
export const rillboardVersion = '2.3.0'
const rillboardDownloadDirectory = '/downloads/rillboard/' + rillboardVersion
export const rillboardDownloads = {
  deb: rillboardDownloadDirectory + '/rillboard.deb?build=cc0e66f',
  portable: rillboardDownloadDirectory + '/rillboard-linux.tar.gz?build=cc0e66f',
  installer: rillboardDownloadDirectory + '/Rillboard-Windows.zip?build=cc0e66f',
  standalone: rillboardDownloadDirectory + '/Rillboard.exe?build=cc0e66f',
}
