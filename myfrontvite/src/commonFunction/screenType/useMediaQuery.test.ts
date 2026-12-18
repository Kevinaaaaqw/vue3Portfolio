import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope } from 'vue'
import { useMediaQuery } from './useMediaQuery'

describe('useMediaQuery', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('回傳目前是否符合，螢幕改變時更新，結束後移除監聽', () => {
    const media = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    const matchMedia = vi.fn(() => media)
    vi.stubGlobal('matchMedia', matchMedia)

    const scope = effectScope()
    const matches = scope.run(() => useMediaQuery('(max-width: 100px)'))!
    expect(matchMedia).toHaveBeenCalledWith('(max-width: 100px)')
    expect(matches.value).toBe(false)

    const update = media.addEventListener.mock.calls[0][1]
    media.matches = true
    update()
    expect(matches.value).toBe(true)

    scope.stop()
    expect(media.removeEventListener).toHaveBeenCalledWith('change', update)
  })
})
