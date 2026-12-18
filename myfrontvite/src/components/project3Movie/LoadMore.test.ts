import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LoadMore from './LoadMore.vue'

const observe = vi.fn()
const disconnect = vi.fn()
let intersect: (isIntersecting: boolean) => void

describe('LoadMore', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        intersect = (isIntersecting) => callback([{ isIntersecting }])
      }
      observe = observe
      disconnect = disconnect
    })
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('捲到底才發出 load', () => {
    const wrapper = mount(LoadMore, { props: { status: 'idle' } })
    intersect(false)
    expect(wrapper.emitted('load')).toBeUndefined()
    intersect(true)
    expect(wrapper.emitted('load')).toHaveLength(1)
  })

  it('載入中不觀察，載入完會重新觀察', async () => {
    const wrapper = mount(LoadMore, { props: { status: 'idle' } })
    expect(observe).toHaveBeenCalledTimes(1)
    await wrapper.setProps({ status: 'loading' })
    expect(observe).toHaveBeenCalledTimes(1)
    await wrapper.setProps({ status: 'idle' })
    expect(observe).toHaveBeenCalledTimes(2)
  })

  it('失敗時不自動重試，按重試才發出 load', async () => {
    const wrapper = mount(LoadMore, { props: { status: 'error' } })
    expect(observe).not.toHaveBeenCalled()
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('load')).toHaveLength(1)
  })

  it('查詢次數用完時說明原因，不自動載入也沒有重試按鈕', () => {
    const wrapper = mount(LoadMore, { props: { status: 'limit' } })
    expect(wrapper.text()).toContain('查詢次數已用完')
    expect(wrapper.find('button').exists()).toBe(false)
    expect(observe).not.toHaveBeenCalled()
  })

  it('離開頁面時停止觀察', () => {
    const wrapper = mount(LoadMore, { props: { status: 'done' } })
    expect(wrapper.text()).toBe('沒有更多了')
    disconnect.mockClear()
    wrapper.unmount()
    expect(disconnect).toHaveBeenCalled()
  })
})
