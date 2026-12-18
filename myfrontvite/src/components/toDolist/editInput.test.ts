import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import EditInput from './editInput.vue'
import PostItButton from './PostItButton.vue'
import type { postIt } from './types/type'

const setup = (data: Partial<postIt> = {}) =>
  mount(EditInput, {
    props: {
      isTitle: true,
      modelValue: {
        title: 'a',
        isDone: false,
        isImportant: false,
        isEdit: false,
        status: 'edit',
        deadLineDate: '',
        deadLineTime: null,
        comment: '',
        file: { file: null, date: '' },
        ...data
      }
    }
  })

describe('editInput', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 18))
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ['今年的日期不顯示年份', new Date(2026, 0, 5), '1/5'],
    ['其他年份的日期顯示年份', new Date(2027, 0, 5), '2027/1/5']
  ])('%s', (_, date, expected) => {
    const wrapper = setup({ deadLineDate: date as unknown as postIt['deadLineDate'] })
    expect(wrapper.find('.task-meta').text()).toBe(expected)
  })

  it('沒有日期、附件、說明時不顯示任何圖示', () => {
    const wrapper = setup()
    expect(wrapper.find('.task-meta').text()).toBe('')
    expect(wrapper.find('.task-meta').findAll('i')).toHaveLength(0)
  })

  it('有附件與說明時顯示檔名與對應圖示', () => {
    const wrapper = setup({ comment: 'c', file: { file: new File(['a'], 'a.txt'), name: 'a.txt', date: '' } })
    expect(wrapper.find('.fa-file').exists()).toBe(true)
    expect(wrapper.find('.task-meta').text()).toBe('a.txt')
    expect(wrapper.find('.fa-comment-dots').exists()).toBe(true)
  })

  it('按刪除會先開確認窗，確定後才通知刪除', async () => {
    const wrapper = setup()
    await wrapper.find('.fa-trash').trigger('click')
    expect(toDoListStore().deleteWindowStatus).toBe(true)
    expect(wrapper.emitted('doDelete')).toBeUndefined()

    await wrapper.findComponent(PostItButton).findAll('button')[1].trigger('click')
    expect(wrapper.emitted('doDelete')).toHaveLength(1)
    expect(toDoListStore().deleteWindowStatus).toBe(false)
    expect(wrapper.findComponent(PostItButton).exists()).toBe(false)
  })

  it('在確認窗按取消不會刪除', async () => {
    const wrapper = setup()
    await wrapper.find('.fa-trash').trigger('click')
    await wrapper.findComponent(PostItButton).findAll('button')[0].trigger('click')
    expect(wrapper.emitted('doDelete')).toBeUndefined()
    expect(toDoListStore().deleteWindowStatus).toBe(false)
    expect(wrapper.findComponent(PostItButton).exists()).toBe(false)
  })

  it('沒有傳入任務時不會出錯', () => {
    expect(() => mount(EditInput, { props: { isTitle: true } })).not.toThrow()
  })
})
