import type { IframeState } from '../IframeState/IframeState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: IframeState, newState: IframeState): RenderCommand
}
