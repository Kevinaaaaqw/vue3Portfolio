import { flushPromises, mount } from '@vue/test-utils'
import ElementPlus, { ElNotification } from 'element-plus'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import MovieCard from '@/components/project3Movie/MovieCard.vue'
import { useMovieStore } from '@/stores/project3Movie/movieList'
import MovieList from './movieList.vue'

vi.mock('element-plus', async (importOriginal) => ({
  ...(await importOriginal<typeof import('element-plus')>()),
  ElNotification: vi.fn()
}))

const setup = async (count: number) => {
  const pinia = createPinia()
  setActivePinia(pinia)
  const store = useMovieStore()
  for (let i = 1; i <= count; i++) {
    store.addMovie({ Title: `movie-${i}`, Year: '2005', imdbID: `id-${i}`, Type: 'movie', Poster: 'N/A' })
  }
  const wrapper = mount(MovieList, { global: { plugins: [ElementPlus, pinia] } })
  await flushPromises()
  const click = async (text: string) => {
    await wrapper.findAll('button').find((node) => node.text() === text || node.attributes('aria-label')?.split(' ')[0] === text)!.trigger('click')
    await flushPromises()
  }
  const rows = () => wrapper.findAllComponents(MovieCard).map((card) => card.find('h2').text())
  return { wrapper, store, click, rows }
}

describe('電影收藏頁', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('沒有收藏時顯示查無資料', async () => {
    const { wrapper, rows } = await setup(0)
    expect(rows()).toEqual([])
    expect(wrapper.text()).toContain('查無資料')
  })

  it('每頁顯示 10 筆，換頁後顯示其餘的', async () => {
    const { rows, click } = await setup(11)
    expect(rows()).toHaveLength(10)
    await click('下一頁')
    expect(rows()).toEqual(['movie-11'])
  })

  it('改成每頁 50 部時全部顯示，並回到存在的頁碼', async () => {
    const { wrapper, rows, click } = await setup(11)
    await click('下一頁')
    await wrapper.find('[aria-label="每頁筆數"]').setValue(50)
    await flushPromises()
    expect(rows()).toHaveLength(11)
  })

  it('查看會顯示該電影的詳細資料', async () => {
    const { wrapper, click } = await setup(1)
    await click('查看')
    const detail = wrapper.find('.el-descriptions').text()
    expect(detail).toContain('movie-1')
    expect(detail).toContain('電影')
    expect(detail).toContain('id-1')
  })

  it('確定刪除後移除該電影並通知成功', async () => {
    const { store, click, rows } = await setup(2)
    await click('刪除收藏')
    expect(store.getMovieList()).toHaveLength(2)
    await click('確定')
    expect(rows()).toEqual(['movie-2'])
    expect(ElNotification).toHaveBeenCalledWith(expect.objectContaining({ type: 'success' }))
  })

  it('取消刪除時保留收藏', async () => {
    const { store, click } = await setup(1)
    await click('刪除收藏')
    await click('取消')
    expect(store.getMovieList()).toHaveLength(1)
    expect(ElNotification).not.toHaveBeenCalled()
  })

  it('刪掉最後一頁唯一的一筆後，回到前一頁', async () => {
    const { click, rows } = await setup(11)
    await click('下一頁')
    await click('刪除收藏')
    await click('確定')
    expect(rows()).toHaveLength(10)
  })
})
