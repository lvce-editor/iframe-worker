import type { IframeState } from '../IframeState/IframeState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderMove = (oldState: IframeState, newState: IframeState): RenderCommand => {
  const { id } = newState
  const source = `.Workbench > iframe`
  const target = `[data-id="${id}"].iframe-wrapper`
  return ['Viewlet.move', id, source, target]
}
