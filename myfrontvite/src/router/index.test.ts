import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import router from './index'
import NotFoundPage from '@/views/forum/notFoundPage.vue'

describe('router', () => {
  it('每一頁的分頁標題都有頁面名稱與黃凱群，而且不重複', () => {
    const titles = router.getRoutes().map((route) => route.meta.title as string)
    titles.forEach((title) => expect(title).toContain('黃凱群'))
    expect(new Set(titles).size).toBe(titles.length)
  })

  it.each(['/no-such', '/a/b/c', '/AboutMe'])('%s 會到找不到網頁，分頁標題也跟著改', async (path) => {
    await router.push(path)
    expect(router.currentRoute.value.name).toBe('homeNotFound')
    expect(document.title).toBe('找不到網頁｜黃凱群')
  })

  it('找不到網頁時可以回首頁', () => {
    const wrapper = mount(NotFoundPage, { global: { plugins: [router] } })
    expect(wrapper.find('a').text()).toBe('回首頁')
    expect(wrapper.find('a').attributes('href')).toBe('/')
  })
})
