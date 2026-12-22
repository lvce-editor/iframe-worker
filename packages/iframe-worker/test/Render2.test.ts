import { expect, test } from '@jest/globals'
import type { IframeState } from '../src/parts/IframeState/IframeState.ts'
import * as IframeStates from '../src/parts/IframeStates/IframeStates.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'

const createState = (): IframeState => ({
  assetDir: '',
  credentialless: false,
  csp: '',
  height: 100,
  id: 1,
  iframeSrc: '',
  iframeTitle: '',
  origin: '',
  platform: 0,
  portId: 0,
  previewServerId: 0,
  sandbox: [],
  srcDoc: '',
  uri: '',
  webViewScheme: '',
  width: 100,
  x: 0,
  y: 0,
})

test('render2 renders state changes made after the caller computed its diff', () => {
  const uid = 1
  const oldState = createState()
  IframeStates.set(uid, oldState, { ...oldState, x: 10 })

  expect(render2(uid, []).length).toBeGreaterThan(0)
})
