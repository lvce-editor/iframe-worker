import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.webview-dynamic'

// Requires the integrated extension host and the sample webview provider fixture.
export const skip = 1

export const test: Test = async ({ expect, Extension, Main, WebView }) => {
  await using _extension = await Extension.addWebExtension(new URL(`../fixtures/${name}`, import.meta.url).toString())
  await Main.openUri('webview://xyz')
  const webView = await WebView.fromId('xyz')
  const element = webView.locator('button')
  await expect(element).toHaveText('0')
}
