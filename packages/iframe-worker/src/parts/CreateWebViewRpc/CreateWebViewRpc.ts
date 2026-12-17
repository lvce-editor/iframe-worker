import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import type { BaseWebViewInfo } from '../BaseWebViewInfo/BaseWebViewInfo.ts'
import * as CreateWebWorkerRpc2 from '../CreateWebWorkerRpc2/CreateWebWorkerRpc2.ts'
import * as CreateWebWorkerRpcLegacy from '../CreateWebWorkerRpcLegacy/CreateWebWorkerRpcLegacy.ts'

export const createWebViewRpc = async (
  webView: BaseWebViewInfo | undefined,
  savedState: unknown,
  uri: string,
  portId: number,
  webViewUid: number,
  origin: string,
): Promise<void> => {
  if (!webView || !webView.rpc || typeof webView.rpc !== 'string') {
    return
  }
  const rpcInfo = (await ExtensionManagementWorker.invoke('Extensions.getRpcInfo', webView.rpc)) as
    Readonly<{ type: string; url: string }> | undefined
  if (rpcInfo && rpcInfo.type === 'web-worker-2') {
    return CreateWebWorkerRpc2.createWebWorkerRpc2(rpcInfo, webView, savedState, uri, portId, webViewUid, origin)
  }
  // legacy
  if (rpcInfo?.type !== 'web-worker') {
    throw new Error(`only web worker rpc is supported for webviews`)
  }
  return CreateWebWorkerRpcLegacy.createWebViewRpc(rpcInfo, webView, savedState, uri, portId, webViewUid, origin)
}
