import { beforeEach, expect, test } from '@jest/globals'
import { RendererWorker, RpcId } from '@lvce-editor/rpc-registry'
import * as GetRemoteUrl from '../src/parts/GetRemoteUrl/GetRemoteUrl.ts'
import * as PlatformState from '../src/parts/PlatformState/PlatformState.ts'
import * as PlatformType from '../src/parts/PlatformType/PlatformType.ts'
import * as RpcRegistry from '../src/parts/RpcRegistry/RpcRegistry.ts'

beforeEach(() => {
  RpcRegistry.remove(RpcId.RendererWorker)
  RendererWorker.registerMockRpc({
    'FileSystem.exists': async () => true,
  })
})

test.each([
  { expected: '/remote/test/path', platform: PlatformType.Remote, uri: '/test/path' },
  { expected: '/remote/test/path', platform: PlatformType.Remote, uri: 'test/path' },
  { expected: '/remote/test/path', platform: PlatformType.Electron, uri: '/test/path' },
  { expected: '/remote/test/path', platform: PlatformType.Electron, uri: 'test/path' },
  { expected: '/remote/test/video%20preview.mp4', platform: PlatformType.Web, uri: 'file:///test/video preview.mp4' },
  { expected: '/remote/test/video%20preview.mp4', platform: PlatformType.Remote, uri: 'file:///test/video%20preview.mp4' },
])('getRemoteUrl - $uri on platform $platform', async ({ expected, platform, uri }) => {
  PlatformState.setPlatform(platform)
  expect(await GetRemoteUrl.getRemoteUrl({ id: 1, uri })).toBe(expected)
})

test('missing file', async () => {
  RpcRegistry.remove(RpcId.RendererWorker)
  RendererWorker.registerMockRpc({
    'FileSystem.exists': async () => false,
  })
  PlatformState.setPlatform(PlatformType.Web)
  const options = {
    id: 1,
    uri: 'file:///test/missing video.mp4',
  }

  await expect(GetRemoteUrl.getRemoteUrl(options)).rejects.toThrow('File not found: /test/missing video.mp4')
})
