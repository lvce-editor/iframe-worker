import { RendererWorker as Rpc } from '@lvce-editor/rpc-registry'

export const invoke = async <Result>(method: string, ...params: readonly unknown[]): Promise<Result> => {
  return Rpc.invoke('WebView.compatSharedProcessInvoke', method, ...params)
}
