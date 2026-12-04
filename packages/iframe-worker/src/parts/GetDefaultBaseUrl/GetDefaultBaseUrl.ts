import type { BaseWebViewInfo } from '../BaseWebViewInfo/BaseWebViewInfo.ts'
export const getDefaultBaseUrl = (webView: Partial<Pick<BaseWebViewInfo, 'path' | 'remotePath'>>): string => {
  const { path, remotePath } = webView
  if (remotePath) {
    if (remotePath.endsWith('/index.html')) {
      return remotePath.slice(0, -'/index.html'.length)
    }
    return remotePath
  }
  if (path) {
    if (path.endsWith('/index.html')) {
      return path.slice(0, -'/index.html'.length)
    }
    return path
  }
  return ''
}
