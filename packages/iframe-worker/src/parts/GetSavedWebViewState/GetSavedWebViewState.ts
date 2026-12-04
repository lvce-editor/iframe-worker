import * as SavedWebViewState from '../SavedWebViewState/SavedWebViewState.ts'

export const getSavedWebViewState = async (id: string): Promise<unknown> => {
  const states = await SavedWebViewState.getSavedState()
  if (!states || !Array.isArray(states)) {
    return undefined
  }
  for (const item of states) {
    if (item && item.key && item.key === id && item.value && item.value.state) {
      return item.value.state
    }
    if (item && item.key && item.key === id && item.value) {
      return item.value
    }
  }
  return undefined
}
