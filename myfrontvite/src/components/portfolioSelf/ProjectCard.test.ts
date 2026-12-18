import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ProjectCard from './ProjectCard.vue'

const setup = (props = {}) =>
  mount(ProjectCard, {
    props: {
      title: '作品',
      subtitle: '副標題',
      href: 'https://example.com/',
      image: 'a.png',
      tags: ['Vue 3'],
      highlights: ['重點'],
      details: [{ title: '功能實現', items: [{ name: '功能', text: ['完整說明'] }, { name: '只有名稱' }] }],
      ...props
    },
    slots: { default: '介紹' },
    attachTo: document.body
  })

describe('ProjectCard', () => {
  it('預設收合：看得到介紹、標籤、重點，看不到詳細說明', () => {
    const wrapper = setup()
    expect(wrapper.text()).toContain('介紹')
    expect(wrapper.text()).toContain('Vue 3')
    expect(wrapper.text()).toContain('重點')
    expect(wrapper.find('.md-col-span-2').isVisible()).toBe(false)
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('按一下展開，再按一下收合，按鈕文字跟著切換', async () => {
    const wrapper = setup()
    const button = wrapper.find('button')
    expect(button.text()).toBe('展開詳細說明')
    await button.trigger('click')
    expect(wrapper.find('.md-col-span-2').isVisible()).toBe(true)
    expect(button.text()).toBe('收合詳細說明')
    expect(button.attributes('aria-expanded')).toBe('true')
    await button.trigger('click')
    expect(wrapper.find('.md-col-span-2').isVisible()).toBe(false)
    wrapper.unmount()
  })

  it('標籤、重點、詳細說明都是空的時，不會出錯', () => {
    const wrapper = setup({ tags: [], highlights: [], details: [] })
    expect(wrapper.text()).toContain('作品')
    expect(wrapper.findAll('li')).toHaveLength(0)
    wrapper.unmount()
  })
})
