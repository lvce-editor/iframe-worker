import * as Rpc from '../Rpc/Rpc.ts'

export const getSavedState = async (): Promise<unknown> => {
  return Rpc.invoke('WebView.getSavedState')
}
