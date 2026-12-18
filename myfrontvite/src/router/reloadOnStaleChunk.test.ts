import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { reloadOnStaleChunk } from './reloadOnStaleChunk'

const setup = ({ onLine = true, href = 'https://example.test/#/' } = {}) => {
  const events = new EventTarget()
  const reload = vi.fn()
  const pushState = vi.fn()
  const win = {
    addEventListener: events.addEventListener.bind(events),
    history: { pushState },
    location: { href, reload },
    navigator: { onLine },
    sessionStorage: window.sessionStorage
  }
  let onError: (error: unknown, to?: unknown) => void = () => {}
  const router = {
    onError: (handler: typeof onError) => {
      onError = handler
    },
    resolve: (to: { fullPath: string }) => ({ href: '/#' + to.fullPath })
  }
  reloadOnStaleChunk(router as any, win as any)

  const failChunk = (error: unknown, to?: unknown) => {
    events.dispatchEvent(Object.assign(new Event('vite:preloadError'), { payload: error }))
    onError(error, to)
  }
  return { win, reload, pushState, failChunk, fail: (e: unknown, to?: unknown) => onError(e, to) }
}

const projects = { fullPath: '/projects' }

describe('reloadOnStaleChunk', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
    vi.useFakeTimers()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('換頁時檔案載入失敗，會前往目標頁並重新整理', () => {
    const { failChunk, reload, pushState } = setup()
    failChunk(new Error('chunk'), projects)
    expect(pushState).toHaveBeenCalledWith(null, '', 'https://example.test/#/projects')
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('網址已經是目標頁時只重新整理，不多加一筆瀏覽紀錄', () => {
    const { failChunk, reload, pushState } = setup({ href: 'https://example.test/#/projects' })
    failChunk(new Error('chunk'), projects)
    expect(pushState).not.toHaveBeenCalled()
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('同一頁 60 秒內再次失敗不重整，超過後才會再試', () => {
    const { failChunk, reload } = setup()
    failChunk(new Error('1'), projects)
    failChunk(new Error('2'), projects)
    expect(reload).toHaveBeenCalledTimes(1)
    expect(console.error).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(60_000)
    failChunk(new Error('3'), projects)
    expect(reload).toHaveBeenCalledTimes(2)
  })

  it('不是檔案載入失敗的錯誤不重整，並輸出到 console', () => {
    const { fail, reload } = setup()
    const error = new Error('other')
    fail(error, projects)
    expect(reload).not.toHaveBeenCalled()
    expect(console.error).toHaveBeenCalledWith(error)
  })

  it.each([undefined, null])('錯誤為 %s 時不重整', (error) => {
    const { failChunk, reload } = setup()
    failChunk(error, projects)
    expect(reload).not.toHaveBeenCalled()
  })

  it('沒有目標頁時不重整', () => {
    const { failChunk, reload } = setup()
    failChunk(new Error('chunk'))
    expect(reload).not.toHaveBeenCalled()
  })

  it('離線時不重整', () => {
    const { failChunk, reload } = setup({ onLine: false })
    failChunk(new Error('chunk'), projects)
    expect(reload).not.toHaveBeenCalled()
  })

  it('sessionStorage 無法寫入時不重整，避免無限重整', () => {
    const { win, failChunk, reload } = setup()
    win.sessionStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('blocked')
      }
    } as unknown as Storage
    failChunk(new Error('chunk'), projects)
    expect(reload).not.toHaveBeenCalled()
  })

  it('既有紀錄不是數字時視為沒有紀錄，照常重整', () => {
    window.sessionStorage.setItem('staleChunkReload:/projects', 'abc')
    const { failChunk, reload } = setup()
    failChunk(new Error('chunk'), projects)
    expect(reload).toHaveBeenCalledTimes(1)
  })
})
