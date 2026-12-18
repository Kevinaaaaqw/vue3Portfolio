import axios from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { movie, type MovieSearchData } from './index'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))

const { movieSearch } = movie('https://example.test', '/api')

// 用 URL 解析實際送出的網址，確認對方收到的參數
const sentParams = async (data: MovieSearchData) => {
  await movieSearch(data)
  const url = new URL(vi.mocked(axios.get).mock.calls[0][0])
  const params = Object.fromEntries(url.searchParams)
  delete params.apikey
  return { base: url.origin + url.pathname, params }
}

describe('movieSearch', () => {
  beforeEach(() => {
    vi.mocked(axios.get).mockReset()
  })

  it('帶上片名、頁數、類型與年份', async () => {
    const { base, params } = await sentParams({ title: 'batman', page: 2, type: 'movie', y: 2005 })
    expect(base).toBe('https://example.test/api/')
    expect(params).toEqual({ s: 'batman', page: '2', type: 'movie', y: '2005' })
  })

  it('沒有填的選項不會出現在網址', async () => {
    const { params } = await sentParams({ title: 'batman' })
    expect(params).toEqual({ s: 'batman' })
  })

  it.each(['Fast & Furious', 'a=b', '50% off', '#1', 'C++', '蝙蝠俠'])(
    '片名「%s」完整送出，不會被當成其他參數',
    async (title) => {
      const { params } = await sentParams({ title, page: 1 })
      expect(params).toEqual({ s: title, page: '1' })
    }
  )

  it('片名為空字串時送出空的片名', async () => {
    const { params } = await sentParams({ title: '' })
    expect(params).toEqual({ s: '' })
  })

  it('回傳 axios 的結果，失敗時把錯誤往外丟', async () => {
    vi.mocked(axios.get).mockResolvedValueOnce({ data: 'ok' })
    await expect(movieSearch({ title: 'a' })).resolves.toEqual({ data: 'ok' })
    vi.mocked(axios.get).mockRejectedValueOnce(new Error('Network Error'))
    await expect(movieSearch({ title: 'a' })).rejects.toThrow('Network Error')
  })
})
