import type { BaseWebViewInfo } from '../BaseWebViewInfo/BaseWebViewInfo.ts'
import * as PlatformType from '../PlatformType/PlatformType.ts'
import * as Sandbox from '../Sandbox/Sandbox.ts'

export const getIframeSandbox = (webView: Partial<Pick<BaseWebViewInfo, 'sandbox'>>, platform: number): readonly string[] => {
  const extensionSandbox = webView.sandbox || []
  if (platform === PlatformType.Remote) {
    return [Sandbox.AllowScripts, Sandbox.AllowSameOrigin, ...extensionSandbox] // TODO maybe disallow same origin
  }
  if (platform === PlatformType.Web) {
    return [Sandbox.AllowScripts, ...extensionSandbox]
  }
  return [Sandbox.AllowScripts, Sandbox.AllowSameOrigin, ...extensionSandbox]
}
