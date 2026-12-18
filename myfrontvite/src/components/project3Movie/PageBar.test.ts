import { mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PageBar from './PageBar.vue'

const setup = (props = {}): VueWrapper => mount(PageBar, { props: { page: 1, total: 63, pageSize: 10, ...props } })
const button = (wrapper: VueWrapper, label: string) => wrapper.find(`[aria-label="${label}"]`)

describe('PageBar', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('顯示目前頁與總頁數，第一頁不能往前', () => {
    const wrapper = setup()
    expect(wrapper.findAll('option').map((option) => option.text())[0]).toBe('1 / 7')
    expect(wrapper.findAll('option')).toHaveLength(7)
    expect(button(wrapper, '上一頁').attributes('disabled')).toBeDefined()
    expect(button(wrapper, '下一頁').attributes('disabled')).toBeUndefined()
  })

  it('按上一頁、下一頁和選頁碼會換到對應的頁', async () => {
    const wrapper = setup({ page: 3, 'onUpdate:page': (page: number) => wrapper.setProps({ page }) })
    await button(wrapper, '上一頁').trigger('click')
    await button(wrapper, '下一頁').trigger('click')
    await wrapper.find('select').setValue(7)
    expect(wrapper.emitted('update:page')).toEqual([[2], [3], [7]])
  })

  it('最後一頁不能往後', () => {
    expect(button(setup({ page: 7 }), '下一頁').attributes('disabled')).toBeDefined()
  })

  it.each([0, NaN, undefined, null])('總筆數為 %s 時視為 1 頁', (total) => {
    const wrapper = setup({ total: total as number })
    expect(wrapper.find('select').text()).toBe('1 / 1')
  })

  it('總筆數變少、目前頁不存在時，換到最後一頁', async () => {
    const wrapper = setup({ page: 7 })
    await wrapper.setProps({ total: 25 })
    expect(wrapper.emitted('update:page')).toEqual([[3]])
  })

  it.each([
    [-300, 1],
    [120, 0]
  ])('清單開頭在畫面 %s px 時換頁，往回捲 %s 次', async (top, times) => {
    const scrollIntoView = vi.fn()
    const wrapper = setup()
    Object.assign(wrapper.element.parentElement!, {
      scrollIntoView,
      getBoundingClientRect: () => ({ top })
    })
    await button(wrapper, '下一頁').trigger('click')
    expect(scrollIntoView).toHaveBeenCalledTimes(times)
  })
})
