import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import draggable from 'vuedraggable'
import type { postIt } from '@/components/toDolist/types/type'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import EditPostIt from './EditPostIt.vue'
import TaskList from './TaskList.vue'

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

const setup = (tasks: postIt[], isShown?: (task: postIt) => boolean) => {
  const store = toDoListStore()
  store.toDoList = []
  tasks.forEach((task) => store.addTodolist(task))
  const wrapper = mount(TaskList, {
    props: { isShown },
    global: { stubs: { VueDatePicker: true } }
  })
  const list = wrapper.findComponent(draggable)
  const sortable = () => (list.vm as any)._sortable
  return { store, wrapper, list, sortable, titles: () => store.toDoList.map((task) => task.title) }
}

describe('TaskList', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('沒有給顯示條件時，顯示全部任務', () => {
    const { wrapper } = setup([createTask('a'), createTask('b', { isDone: true })])
    expect(wrapper.findAllComponents(EditPostIt).map((c) => c.classes('hidden'))).toEqual([false, false])
  })

  it('有給顯示條件時，隱藏不符合的任務', () => {
    const { wrapper } = setup([createTask('a'), createTask('b', { isDone: true })], (task) => task.isDone)
    expect(wrapper.findAllComponents(EditPostIt).map((c) => c.classes('hidden'))).toEqual([true, false])
  })

  it('清單是空的時，不顯示任何任務也不會出錯', () => {
    const { wrapper } = setup([])
    expect(wrapper.findAllComponents(EditPostIt)).toHaveLength(0)
  })

  it('拖曳後寫回新的順序', async () => {
    const { store, list, titles } = setup([createTask('a'), createTask('b'), createTask('c')])
    const [a, b, c] = store.toDoList
    list.vm.$emit('update:modelValue', [b, c, a])
    list.vm.$emit('change', {})
    await nextTick()
    expect(titles()).toEqual(['b', 'c', 'a'])
  })

  it('只能放在同類任務的位置', () => {
    const { store, list } = setup([
      createTask('重要', { isImportant: true }),
      createTask('a'),
      createTask('b'),
      createTask('完成', { isDone: true })
    ])
    const [important, a, b, done] = store.toDoList
    const canDrop = (from?: postIt, to?: postIt) =>
      (list.props('move') as any)({ draggedContext: { element: from }, relatedContext: { element: to } })
    expect(canDrop(a, b)).toBe(true)
    expect(canDrop(a, important)).toBe(false)
    expect(canDrop(a, done)).toBe(false)
    expect(canDrop(a, undefined)).toBe(false)
  })

  it('觸控要長按才開始拖曳，滑鼠不用', () => {
    const { sortable, list } = setup([createTask('a')])
    expect(sortable().options).toMatchObject({ delay: 300, delayOnTouchOnly: true })
    // 套件在支援原生拖曳的環境（含 jsdom）會把這個值固定成 1，所以看傳入的設定
    expect(list.vm.$attrs).toMatchObject({ 'touch-start-threshold': 5 })
  })

  it('刪除確認窗開啟時不能拖曳，關閉後恢復', async () => {
    const { store, sortable } = setup([createTask('a')])
    store.deleteWindowStatus = true
    await nextTick()
    expect(sortable().options.disabled).toBe(true)
    store.deleteWindowStatus = false
    await nextTick()
    expect(sortable().options.disabled).toBe(false)
  })

  it('上次留下「確認窗開啟」的狀態時，重新載入後仍可拖曳', () => {
    toDoListStore().deleteWindowStatus = true
    const { sortable } = setup([createTask('a')])
    expect(sortable().options.disabled).toBe(false)
  })
})
