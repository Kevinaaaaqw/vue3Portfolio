import type { Router } from 'vue-router'

const STORAGE_PREFIX = 'staleChunkReload:'
const RETRY_INTERVAL_MS = 60_000

type BrowserWindow = Pick<
  Window,
  'addEventListener' | 'history' | 'location' | 'navigator' | 'sessionStorage'
>

// 記錄寫不進去就無法防止無限重整，此時寧可不重整
const markReload = (storage: Storage, path: string) => {
  const key = STORAGE_PREFIX + path
  try {
    if (Date.now() - Number(storage.getItem(key)) < RETRY_INTERVAL_MS) return false
    storage.setItem(key, String(Date.now()))
    return true
  } catch {
    return false
  }
}

// 部署後 JS 檔名會變，部署前就開著的分頁換頁時會要到不存在的舊檔；重新整理才能拿到新版
export const reloadOnStaleChunk = (
  router: Pick<Router, 'onError' | 'resolve'>,
  win: BrowserWindow = window
) => {
  let chunkError: unknown
  win.addEventListener('vite:preloadError', (event) => {
    // Vite 5.1 沒有提供這個事件的型別
    chunkError = (event as Event & { payload?: unknown }).payload
  })

  router.onError((error, to) => {
    const isChunkError = Boolean(error) && error === chunkError
    // 離線時重整會變成瀏覽器的斷線畫面，留在原頁較好
    if (isChunkError && to && win.navigator.onLine && markReload(win.sessionStorage, to.fullPath)) {
      const target = new URL(router.resolve(to).href, win.location.href).href
      if (target !== win.location.href) win.history.pushState(null, '', target)
      win.location.reload()
      return
    }
    // 註冊 onError 後 vue-router 就不再自行輸出錯誤
    console.error(error)
  })
}
