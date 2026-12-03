import * as ParentRpc from '../Rpc/Rpc.ts'

export const executeCommand = (method: string, ...params: readonly unknown[]): ReturnType<typeof ParentRpc.invoke> => {
  return ParentRpc.invoke('ExecuteExternalCommand.executeExternalCommand', method, ...params)
}
