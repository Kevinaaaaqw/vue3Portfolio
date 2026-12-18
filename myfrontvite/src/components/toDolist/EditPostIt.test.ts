import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import solidPenEdit from '@/components/icons/solid-pen-edit.vue'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import EditPostIt from './EditPostIt.vue'
import PostItButton from './PostItButton.vue'
import type { postIt } from './types/type'

const createTask = (title: string, data: Partial<postIt> = {}): postIt => ({
  title,
  isDone: false,
  isImportant: false,
  isEdit: false,
  status: 'add',
  deadLineDate: '',
  deadLineTime: null,
  comment: '',
  file: { file: null, date: '' },
  ...data
})

// 與實際頁面一樣以 id 當 key，才測得到重新排序後的影響
const List = defineComponent({
  setup: () => () =>
    toDoListStore().toDoList.map((data, index) => h(EditPostIt, { key: data.id, data, index }))
})

const setup = (...tasks: postIt[]) => {
  const store = toDoListStore()
  store.toDoList = tasks
  store.fillMissingIds()
  const wrapper = mount(List, { global: { stubs: { VueDatePicker: true } } })
  const item = (index: number) => {
    const root = () => wrapper.findAllComponents(EditPostIt)[index]
    const button = (i: number) => root().findComponent(PostItButton).findAll('button')[i]
    return {
      isEditing: () => root().find('input[type=text]').exists(),
      title: () => (root().find('input[type=text]').element as HTMLInputElement).value,
      edit: () => root().findComponent(solidPenEdit).trigger('click'),
      type: (title: string) => root().find('input[type=text]').setValue(title),
      star: () => root().find('img').trigger('click'),
      check: () => root().find('input[type=checkbox]').setValue(true),
      remove: () => root().find('.fa-trash').trigger('click'),
      cancel: () => button(0).trigger('click'),
      confirm: () => button(1).trigger('click')
    }
  }
  return { store, item, titles: () => store.toDoList.map((task) => task.title) }
}

describe('EditPostIt', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('儲存後更新清單並收合', async () => {
    const { store, item } = setup(createTask('old'))
    await item(0).edit()
    await item(0).type('new')
    await item(0).confirm()
    expect(store.toDoList).toEqual([createTask('new', { id: 1 })])
    expect(item(0).isEditing()).toBe(false)
  })

  it('取消後還原內容並收合', async () => {
    const { store, item } = setup(createTask('old'))
    await item(0).edit()
    await item(0).type('new')
    await item(0).cancel()
    expect(store.toDoList).toEqual([createTask('old', { id: 1 })])
    expect(item(0).isEditing()).toBe(false)
    await item(0).edit()
    expect(item(0).title()).toBe('old')
  })

  it.each(['', '   '])('標題空白（「%s」）時不儲存，留在編輯畫面', async (title) => {
    const { titles, item } = setup(createTask('old'))
    await item(0).edit()
    await item(0).type(title)
    await item(0).confirm()
    expect(titles()).toEqual(['old'])
    expect(item(0).isEditing()).toBe(true)
  })

  it.each(['star', 'check'] as const)('編輯中按 %s 會保留還沒儲存的文字', async (action) => {
    const { item, titles } = setup(createTask('a'), createTask('old'), createTask('c'))
    await item(1).edit()
    await item(1).type('typed')
    await item(1)[action]()
    expect(item(1).isEditing()).toBe(true)
    expect(item(1).title()).toBe('typed')
    expect(titles()).toEqual(['a', 'old', 'c'])
  })

  it('編輯中按星號，儲存後文字與重要標記一起寫入並重新排序', async () => {
    const { store, item, titles } = setup(createTask('a'), createTask('old'))
    await item(1).edit()
    await item(1).type('typed')
    await item(1).star()
    await item(1).confirm()
    expect(titles()).toEqual(['typed', 'a'])
    expect(store.toDoList[0].isImportant).toBe(true)
    expect([item(0).isEditing(), item(1).isEditing()]).toEqual([false, false])
  })

  it('編輯中按星號後取消，重要標記也會還原', async () => {
    const { store, item } = setup(createTask('old'))
    await item(0).edit()
    await item(0).star()
    await item(0).cancel()
    expect(store.toDoList).toEqual([createTask('old', { id: 1 })])
  })

  it('沒有在編輯時，按星號會立即寫入並排到最前面', async () => {
    const { item, titles } = setup(createTask('a'), createTask('b'))
    await item(1).star()
    expect(titles()).toEqual(['b', 'a'])
  })

  it('沒有在編輯時，勾選完成會取消重要標記並排到最後面', async () => {
    const { store, item, titles } = setup(createTask('a', { isImportant: true }), createTask('b'))
    await item(0).check()
    expect(titles()).toEqual(['b', 'a'])
    expect(store.toDoList[1]).toMatchObject({ isDone: true, isImportant: false })
  })

  it('確認刪除後只移除該任務', async () => {
    const { item, titles } = setup(createTask('a'), createTask('b'))
    await item(0).remove()
    await item(0).confirm()
    expect(titles()).toEqual(['b'])
  })
})
