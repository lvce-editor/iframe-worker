import type { BaseWebViewInfo } from '../BaseWebViewInfo/BaseWebViewInfo.ts'
import type { WebView } from '../WebView/WebView.ts'
import * as CreateSecondaryWebViewConnection from '../CreateSecondaryWebViewConnection/CreateSecondaryWebViewConnection.ts'
import * as CreateWebViewConnection from '../CreateWebViewConnection/CreateWebViewConnection.ts'
import * as GetPortQuadruple from '../GetPortQuadruple/GetPortQuadruple.ts'
import * as GetWebViewWorkerRpc2 from '../GetWebViewWorkerRpc2/GetWebViewWorkerRpc2.ts'
import * as NotifyInterceptors from '../NotifyInterceptors/NotifyInterceptors.ts'
import * as ProxyPorts from '../ProxyPorts/ProxyPorts.ts'
import * as RpcState from '../RpcState/RpcState.ts'

export const createWebWorkerRpc2 = async (
  rpcInfo: unknown,
  webView: Pick<BaseWebViewInfo, 'id'>,
  savedState: unknown,
  uri: string,
  portId: number,
  webViewUid: number,
  origin: string,
): Promise<void> => {
  const rpc = await GetWebViewWorkerRpc2.getWebViewWorkerRpc2(rpcInfo)
  const webViewInfo: WebView = {
    origin,
    portId: portId,
    rpc,
    webViewId: webView.id,
    webViewUid,
  }
  RpcState.set(portId, webViewInfo)

  // TODO this connection might not be needed
  await CreateWebViewConnection.createWebViewConnection(webViewUid, origin)

  const { port1, port2, port3, port4 } = GetPortQuadruple.getPortQuadruple()
  await CreateSecondaryWebViewConnection.createSecondaryWebViewConnection(webViewUid, origin, port1)

  // TODO remove message listeners on dispose
  port2.addEventListener('message', (event: MessageEvent<unknown>): void => {
    NotifyInterceptors.notifyInterceptors(event.data)
  })

  port3.addEventListener('message', (event: MessageEvent<unknown>): void => {
    NotifyInterceptors.notifyInterceptors(event.data)
  })
  ProxyPorts.proxyPorts(port2, port3)
  port1.start()
  port2.start()
  port3.start()
  port4.start()

  await rpc.invokeAndTransfer('_WebView.setPort', portId, port4)
  await rpc.invoke('_WebView.create', { id: portId, savedState, uri, webViewId: webView.id })
}
