import * as RpcState from '../RpcState/RpcState.ts'
import { VError } from '../VError/VError.ts'

export interface SavedState {
  readonly key: string
  readonly value: unknown
}

export const saveState = async (): Promise<readonly SavedState[]> => {
  const all = RpcState.getAll()
  const results = await Promise.all(
    Object.values(all).map(async (value): Promise<readonly SavedState[]> => {
      try {
        const savedState = await value.rpc.invoke('WebView.saveState', value.portId)
        return [
          {
            key: value.webViewId,
            value: savedState,
          },
        ]
      } catch (error) {
        console.error(new VError(error, 'Failed to save state'))
        // ignore
        return []
      }
    }),
  )
  return results.flat()
}
