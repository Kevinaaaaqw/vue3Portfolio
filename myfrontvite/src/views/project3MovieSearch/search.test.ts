import { flushPromises, mount } from '@vue/test-utils'
import ElementPlus, { ElNotification } from 'element-plus'
import { createPinia, storeToRefs } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { movieApi } from '@/api/project3Movie'
import LoadMore from '@/components/project3Movie/LoadMore.vue'
import { useMovieStore } from '@/stores/project3Movie/movieList'
import Search from './search.vue'

vi.mock('@/api/project3Movie', () => ({ movieApi: { movieSearch: vi.fn() } }))
vi.mock('element-plus', async (importOriginal) => ({
  ...(await importOriginal<typeof import('element-plus')>()),
  ElNotification: vi.fn()
}))

const movieSearch = vi.mocked(movieApi.movieSearch)
const batman = { Title: 'Batman Begins', Year: '2005', imdbID: '1', Type: 'movie', Poster: 'N/A' }
const success = { data: { Search: [batman], totalResults: '1', Response: 'True' } } as any

const limitError = { response: { status: 401, data: { Response: 'False', Error: 'Request limit reached!' } } }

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

let isPhone = false
let changeScreen = () => {}
const stubScreen = () => {
  vi.stubGlobal('matchMedia', () => ({
    get matches() {
      return isPhone
    },
    addEventListener: (_: string, update: () => void) => {
      changeScreen = update
    },
    removeEventListener: () => {}
  }))
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    disconnect() {}
  })
}

describe('電影搜尋頁', () => {
  beforeEach(() => {
    isPhone = false
    stubScreen()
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

  it('還沒搜尋時提示輸入片名，不顯示查無資料', () => {
    const wrapper = mount(Search, { global: { plugins: [ElementPlus, createPinia()] } })
    expect(wrapper.text()).toContain('輸入英文片名開始搜尋')
    expect(wrapper.text()).not.toContain('查無資料')
  })

  it('搜尋不到電影時顯示查無資料', async () => {
    movieSearch.mockResolvedValue({ data: { Response: 'False', Error: 'Movie not found!' } } as any)
    const { wrapper } = await search('no-such-movie')
    expect(wrapper.text()).toContain('查無資料')
  })

  it('查詢次數用完時在頁面上說明原因，不跳搜尋失敗的通知，搜尋成功後消失', async () => {
    movieSearch.mockRejectedValueOnce(limitError)
    const { wrapper, submit, isLoading } = await search('batman')
    expect(isLoading()).toBe(false)
    expect(wrapper.find('[role="alert"]').text()).toContain('查詢次數已用完')
    expect(wrapper.text()).not.toContain('輸入英文片名開始搜尋')
    expect(ElNotification).not.toHaveBeenCalled()

    movieSearch.mockResolvedValue(success)
    await submit()
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('Batman Begins')
  })

  it('已有結果時次數用完，保留原本的結果並顯示原因', async () => {
    movieSearch.mockResolvedValueOnce(success).mockResolvedValueOnce({ data: limitError.response.data } as any)
    const { wrapper, submit } = await search('batman')
    await submit()
    expect(wrapper.find('[role="alert"]').text()).toContain('查詢次數已用完')
    expect(wrapper.text()).toContain('Batman Begins')
  })

  it('片名太短、結果太多時請使用者輸入更完整的片名', async () => {
    movieSearch.mockResolvedValue({ data: { Response: 'False', Error: 'Too many results.' } } as any)
    const { wrapper } = await search('a')
    expect(wrapper.text()).toContain('結果太多，請輸入更完整的片名')
    expect(wrapper.text()).not.toContain('查無資料')
  })

  it('加入收藏後再按一次會取消收藏，之後可以再加回來', async () => {
    movieSearch.mockResolvedValue(success)
    const { wrapper } = await search('batman')
    const { movieCollection } = storeToRefs(useMovieStore())
    await wrapper.find('[aria-label="加入收藏 Batman Begins"]').trigger('click')
    expect(movieCollection.value).toEqual([batman])
    expect(ElNotification).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'success', message: '加入清單成功' }))

    await wrapper.find('[aria-label="取消收藏 Batman Begins"]').trigger('click')
    expect(movieCollection.value).toEqual([])
    expect(ElNotification).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'success', message: '已取消收藏' }))

    await wrapper.find('[aria-label="加入收藏 Batman Begins"]').trigger('click')
    expect(movieCollection.value).toEqual([batman])
  })

  it('取消收藏只移除按的那一部', async () => {
    const joker = { ...batman, Title: 'Joker', imdbID: '2' }
    movieSearch.mockResolvedValue({ data: { ...success.data, Search: [batman, joker], totalResults: '2' } } as any)
    const { wrapper } = await search('batman')
    await wrapper.find('[aria-label="加入收藏 Batman Begins"]').trigger('click')
    await wrapper.find('[aria-label="加入收藏 Joker"]').trigger('click')

    await wrapper.find('[aria-label="取消收藏 Batman Begins"]').trigger('click')
    expect(useMovieStore().movieCollection).toEqual([joker])
    expect(wrapper.find('[aria-label="取消收藏 Joker"]').exists()).toBe(true)
  })

  it('按下一頁會用相同條件搜尋第 2 頁', async () => {
    movieSearch.mockResolvedValue({ data: { ...success.data, totalResults: '11' } } as any)
    const { wrapper } = await search('batman')
    await wrapper.find('[aria-label="下一頁"]').trigger('click')
    expect(movieSearch).toHaveBeenCalledTimes(2)
    expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
  })

  it.each([
    ['次數用完', limitError],
    ['網路錯誤', new Error('Network Error')]
  ])('換頁時%s，頁碼維持在畫面上的那一頁，可以再按一次下一頁', async (_, error) => {
    const twoPages = { data: { ...success.data, totalResults: '11' } } as any
    movieSearch.mockResolvedValueOnce(twoPages).mockRejectedValueOnce(error).mockResolvedValueOnce(twoPages)
    const { wrapper } = await search('batman')
    const pageNumber = () => (wrapper.find('[aria-label="頁碼"]').element as HTMLSelectElement).value
    await wrapper.find('[aria-label="下一頁"]').trigger('click')
    await flushPromises()
    expect(pageNumber()).toBe('1')

    await wrapper.find('[aria-label="下一頁"]').trigger('click')
    await flushPromises()
    expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
    expect(pageNumber()).toBe('2')
  })

  it('用選單選頁失敗時，選單回到畫面上的那一頁', async () => {
    movieSearch.mockResolvedValueOnce({ data: { ...success.data, totalResults: '30' } } as any).mockRejectedValueOnce(new Error('Network Error'))
    const { wrapper } = await search('batman')
    const select = wrapper.find('[aria-label="頁碼"]')
    await select.setValue('3')
    await flushPromises()
    expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 3 })
    expect((select.element as HTMLSelectElement).value).toBe('1')
  })

  it('搜尋別部失敗後換頁，仍查畫面上結果的下一頁', async () => {
    const twoPages = { data: { ...success.data, totalResults: '11' } } as any
    movieSearch.mockResolvedValueOnce(twoPages).mockRejectedValueOnce(new Error('Network Error')).mockResolvedValueOnce(twoPages)
    const { wrapper, submit } = await search('batman')
    await wrapper.find('input').setValue('superman')
    await submit()
    await wrapper.find('[aria-label="下一頁"]').trigger('click')
    await flushPromises()
    expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
  })

  it('按海報會開啟詳細資料', async () => {
    movieSearch.mockResolvedValue(success)
    const { wrapper } = await search('batman')
    await wrapper.find('[aria-label="查看 Batman Begins"]').trigger('click')
    await flushPromises()
    expect(wrapper.find('.el-descriptions').text()).toContain('Batman Begins')
  })

  it.each(['', '   '])('片名為空白（「%s」）時不送出搜尋', async (title) => {
    await search(title)
    expect(movieSearch).not.toHaveBeenCalled()
  })

  describe('手機捲到底自動載入', () => {
    const page = (ids: number[], totalResults = '25') =>
      ({ data: { Search: ids.map((id) => ({ ...batman, Title: `m${id}`, imdbID: `${id}` })), totalResults, Response: 'True' } }) as any
    const setup = async () => {
      isPhone = true
      movieSearch.mockResolvedValueOnce(page([1, 2]))
      const result = await search('batman')
      const loadMore = async () => {
        result.wrapper.findComponent(LoadMore).vm.$emit('load')
        await flushPromises()
      }
      return { ...result, loadMore, titles: () => result.wrapper.findAll('h2').map((h) => h.text()) }
    }

    it('把下一頁接在後面，全部載完後顯示沒有更多了', async () => {
      const { wrapper, loadMore, titles } = await setup()
      expect(wrapper.find('[aria-label="頁碼"]').exists()).toBe(false)
      movieSearch.mockResolvedValueOnce(page([3])).mockResolvedValueOnce(page([4]))
      await loadMore()
      expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
      expect(titles()).toEqual(['m1', 'm2', 'm3'])
      expect(wrapper.text()).toContain('已顯示 3 / 25 筆')

      await loadMore()
      expect(wrapper.text()).toContain('沒有更多了')
      await loadMore()
      expect(movieSearch).toHaveBeenCalledTimes(3)
    })

    it('載入失敗時保留已載入的電影，重試會載入同一頁', async () => {
      const { wrapper, loadMore, titles } = await setup()
      movieSearch.mockRejectedValueOnce(new Error('Network Error')).mockResolvedValueOnce(page([3]))
      await loadMore()
      expect(titles()).toEqual(['m1', 'm2'])
      await wrapper.findAll('button').find((b) => b.text() === '重試')!.trigger('click')
      await flushPromises()
      expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
      expect(titles()).toEqual(['m1', 'm2', 'm3'])
    })

    it('接續載入時次數用完，保留已載入的電影並說明原因', async () => {
      const { wrapper, loadMore, titles } = await setup()
      movieSearch.mockRejectedValueOnce(limitError)
      await loadMore()
      expect(titles()).toEqual(['m1', 'm2'])
      expect(wrapper.findComponent(LoadMore).text()).toContain('查詢次數已用完')
      expect(wrapper.text()).not.toContain('重試')
    })

    it('下一頁回傳空的結果時視為載入失敗', async () => {
      const { wrapper, loadMore } = await setup()
      movieSearch.mockResolvedValueOnce({ data: { Response: 'False' } } as any)
      await loadMore()
      expect(wrapper.text()).toContain('載入失敗')
    })

    it('載入途中重新搜尋，舊的下一頁不會接到新結果後面', async () => {
      const { submit, loadMore, titles } = await setup()
      let finish = (_: unknown) => {}
      movieSearch.mockReturnValueOnce(new Promise((resolve) => { finish = resolve }) as any)
      await loadMore()
      movieSearch.mockResolvedValueOnce(page([9]))
      await submit()
      finish(page([3]))
      await flushPromises()
      expect(titles()).toEqual(['m9'])
    })

    it('重新搜尋失敗後，接續載入仍用畫面上結果的條件', async () => {
      const { wrapper, submit, loadMore } = await setup()
      await wrapper.find('input').setValue('superman')
      movieSearch.mockRejectedValueOnce(new Error('Network Error')).mockResolvedValueOnce(page([3]))
      await submit()
      await loadMore()
      expect(movieSearch).toHaveBeenLastCalledWith({ title: 'batman', page: 2 })
    })

    it('載入多頁後畫面變寬，會回到第 1 頁並改用頁碼', async () => {
      const { wrapper, loadMore, titles } = await setup()
      movieSearch.mockResolvedValueOnce(page([3])).mockResolvedValueOnce(page([1, 2]))
      await loadMore()
      isPhone = false
      changeScreen()
      await flushPromises()
      expect(titles()).toEqual(['m1', 'm2'])
      expect(wrapper.find('[aria-label="頁碼"]').exists()).toBe(true)
    })
  })
})
