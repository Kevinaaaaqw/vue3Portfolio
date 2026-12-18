import { flushPromises, mount } from '@vue/test-utils'
import ElementPlus, { ElNotification } from 'element-plus'
import { createPinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { movieApi } from '@/api/project3Movie'
import Search from './search.vue'

vi.mock('@/api/project3Movie', () => ({ movieApi: { movieSearch: vi.fn() } }))
vi.mock('element-plus', async (importOriginal) => ({
  ...(await importOriginal<typeof import('element-plus')>()),
  ElNotification: vi.fn()
}))

const movieSearch = vi.mocked(movieApi.movieSearch)
const batman = { Title: 'Batman Begins', Year: '2005', imdbID: '1', Type: 'movie', Poster: 'N/A' }
const success = { data: { Search: [batman], totalResults: '1', Response: 'True' } } as any

const search = async (title: string) => {
  const wrapper = mount(Search, { global: { plugins: [ElementPlus, createPinia()] } })
  const submit = async () => {
    await wrapper.findAll('button').find((b) => b.text() === '搜尋電影')!.trigger('click')
    await flushPromises()
  }
  await wrapper.find('input').setValue(title)
  await submit()
  return { wrapper, submit, isLoading: () => (wrapper.vm as any).loading }
}

describe('電影搜尋頁', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    movieSearch.mockReset()
  })

  it('搜尋成功會停止轉圈並顯示結果', async () => {
    movieSearch.mockResolvedValue(success)
    const { wrapper, isLoading } = await search('batman')
    expect(movieSearch).toHaveBeenCalledWith({ title: 'batman', page: 1 })
    expect(isLoading()).toBe(false)
    expect(wrapper.text()).toContain('Batman Begins')
    expect(ElNotification).not.toHaveBeenCalled()
  })

  it('搜尋失敗會停止轉圈並顯示錯誤通知，之後可以再搜尋', async () => {
    movieSearch.mockRejectedValueOnce(new Error('Network Error'))
    const { wrapper, submit, isLoading } = await search('batman')
    expect(isLoading()).toBe(false)
    expect(ElNotification).toHaveBeenCalledWith(expect.objectContaining({ type: 'error' }))

    movieSearch.mockResolvedValue(success)
    await submit()
    expect(wrapper.text()).toContain('Batman Begins')
  })

  it.each(['', '   '])('片名為空白（「%s」）時不送出搜尋', async (title) => {
    await search(title)
    expect(movieSearch).not.toHaveBeenCalled()
  })
})
