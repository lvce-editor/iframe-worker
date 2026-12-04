export interface WebViewElement {
  readonly path?: string
  readonly type: string
  readonly value?: string
}

export interface BaseWebViewInfo {
  readonly allow?: readonly string[]
  readonly contentSecurityPolicy?: readonly string[]
  readonly elements?: readonly WebViewElement[]
  readonly id: string
  readonly path?: string
  readonly remotePath?: string
  readonly rpc?: string
  readonly sandbox?: readonly string[]
  readonly selector?: readonly string[]
  readonly uri?: string
}
