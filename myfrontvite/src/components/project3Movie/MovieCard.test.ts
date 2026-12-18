import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MovieCard from './MovieCard.vue'

const setup = (movie = {}) =>
  mount(MovieCard, {
    props: { movie: { Title: 'Batman', Year: '1989', imdbID: '1', Type: 'movie', Poster: 'https://example.test/a.jpg', ...movie } }
  })

describe('MovieCard', () => {
  it('顯示海報、片名、年份和類型', () => {
    const wrapper = setup()
    expect(wrapper.find('img').attributes('src')).toBe('https://example.test/a.jpg')
    expect(wrapper.text()).toBe('Batman1989・電影')
  })

  it('Poster 為 N/A 時顯示沒有海報，不放圖片', () => {
    const wrapper = setup({ Poster: 'N/A' })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toContain('沒有海報')
  })

  it('海報網址載入失敗時改顯示沒有海報，換成別的電影後會重新載入', async () => {
    const wrapper = setup()
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toContain('沒有海報')

    await wrapper.setProps({ movie: { Title: 'B', Year: '2000', imdbID: '2', Type: 'movie', Poster: 'https://example.test/b.jpg' } })
    expect(wrapper.find('img').attributes('src')).toBe('https://example.test/b.jpg')
  })

  it('無法辨識的類型顯示為未知', () => {
    expect(setup({ Type: 'game' }).text()).toContain('未知')
  })

  it('按海報會發出 view 事件', async () => {
    const wrapper = setup()
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('view')).toHaveLength(1)
  })
})
