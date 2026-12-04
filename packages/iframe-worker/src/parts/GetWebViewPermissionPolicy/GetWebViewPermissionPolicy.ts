const CrossOriginIsolated = 'cross-origin-isolated'

export const getIframePermissionPolicy = (webView: Readonly<{ allow?: readonly string[] | null }>): readonly string[] => {
  const extensionAllow = webView.allow || []
  if (extensionAllow.includes(CrossOriginIsolated)) {
    return extensionAllow
  }
  return [CrossOriginIsolated, ...extensionAllow]
}
