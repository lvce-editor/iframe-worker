import { expect, test } from '@jest/globals'
import * as GetIframeSrcRemoteBaseUrl from '../src/parts/GetIframeSrcRemoteBaseUrl/GetIframeSrcRemoteBaseUrl.ts'
import * as PlatformType from '../src/parts/PlatformType/PlatformType.ts'

test.each([
  { expected: '/remote/test', origin: 'http://localhost:3000', webViewRoot: 'http://localhost:3000/test' },
  { expected: '/remote/path', origin: 'https://example.com', webViewRoot: 'https://example.com/path' },
  { expected: 'http://other-domain.com/test', origin: 'http://localhost:3000', webViewRoot: 'http://other-domain.com/test' },
  { expected: '', origin: 'http://localhost:3000', webViewRoot: '/some/path' },
  { expected: '', origin: 'http://localhost:3000', webViewRoot: '' },
])('getIframeSrcRemoteBaseUrl - $webViewRoot against $origin', ({ expected, origin, webViewRoot }) => {
  expect(GetIframeSrcRemoteBaseUrl.getIframeSrcRemoteBaseUrl(webViewRoot, origin, PlatformType.Test, '', false, '')).toBe(expected)
})
