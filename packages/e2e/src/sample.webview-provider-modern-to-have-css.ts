import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.webview-provider-modern-to-have-css'

// Requires the integrated extension host and the sample webview provider fixture.
export const skip = 1

export const test: Test = async ({ expect, Extension, FileSystem, Main, WebView }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(new URL(`../fixtures/${name}`, import.meta.url).toString())
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/test.xyz`, `a`)

  // act
  await Main.openUri(`${tmpDir}/test.xyz`)

  // assert
  const webView = await WebView.fromId('xyz')
  const body = webView.locator('body')
  await expect(body).toHaveCSS('color', 'green')
}
