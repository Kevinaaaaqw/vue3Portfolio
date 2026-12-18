import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { languageStore } from '@/stores/toDoList/languageStore'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import TaskLength from './TaskLength.vue'
import { chinese } from './language/chinese'
import { english } from './language/english'
import type { postIt } from './types/type'

const setup = (taskCountType: 'taskLeft' | 'taskCompleted', ...isDone: boolean[]) => {
  toDoListStore().toDoList = isDone.map((done) => ({ title: 'a', isDone: done }) as postIt)
  return mount(TaskLength, { props: { taskCountType } })
}

describe('TaskLength', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('taskLeft 顯示未完成的數量', () => {
    expect(setup('taskLeft', true, false, false).text()).toBe(`2 ${chinese.taskLeft}`)
  })

  it('taskCompleted 顯示已完成的數量', () => {
    expect(setup('taskCompleted', true, false, false).text()).toBe(`1 ${chinese.taskCompleted}`)
  })

  it('清單是空的時顯示 0', () => {
    expect(setup('taskLeft').text()).toBe(`0 ${chinese.taskLeft}`)
  })

  it('切換語言後文字跟著改變', async () => {
    const wrapper = setup('taskLeft', false)
    languageStore().lang = english
    await nextTick()
    expect(wrapper.text()).toBe(`1 ${english.taskLeft}`)
  })
})
