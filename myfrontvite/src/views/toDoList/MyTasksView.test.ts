import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import type { postIt } from '@/components/toDolist/types/type'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import MyTasksView from './MyTasksView.vue'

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

let unmount = () => {}

const setup = () => {
  const store = toDoListStore()
  store.toDoList = []
  store.addTodolist(createTask('重要', { isImportant: true }))
  ;['A', 'B', 'C'].forEach((title) => store.addTodolist(createTask(title)))
  store.addTodolist(createTask('完成', { isDone: true }))
  // dragStart 以 document.getElementById 找元素，所以要掛到 document 上
  const wrapper = mount(MyTasksView, {
    attachTo: document.body,
    global: { stubs: { VueDatePicker: true } }
  })
  unmount = () => wrapper.unmount()
  const indexOf = (title: string) => store.toDoList.findIndex((task) => task.title === title)
  const row = (title: string) => wrapper.find(`[id="${indexOf(title)}EDit"]`)
  return {
    store,
    start: (title: string) => row(title).trigger('dragstart'),
    enter: (title: string) => row(title).trigger('mouseenter'),
    leave: (title: string) => row(title).trigger('mouseleave'),
    drop: async () => {
      window.dispatchEvent(new MouseEvent('mouseup'))
      await nextTick()
    },
    highlighted: () =>
      store.toDoList.map((t) => t.title).filter((t) => row(t).find('.drop-target').exists()),
    titles: () => store.toDoList.map((task) => task.title)
  }
}

describe('任務頁拖曳', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  afterEach(() => {
    unmount()
  })

  it('拖到同類任務上會標示該任務，放開後互換並清除標示', async () => {
    const { start, enter, drop, highlighted, titles } = setup()
    await start('A')
    await enter('C')
    expect(highlighted()).toEqual(['C'])
    expect(titles()).toEqual(['重要', 'A', 'B', 'C', '完成'])
    await drop()
    expect(titles()).toEqual(['重要', 'C', 'B', 'A', '完成'])
    expect(highlighted()).toEqual([])
  })

  it('移到另一個任務時，只標示最新的目標', async () => {
    const { start, enter, leave, highlighted } = setup()
    await start('A')
    await enter('B')
    await leave('B')
    await enter('C')
    expect(highlighted()).toEqual(['C'])
  })

  it('移開後在空白處放開，不標示也不移動', async () => {
    const { start, enter, leave, drop, highlighted, titles } = setup()
    await start('A')
    await enter('C')
    await leave('C')
    expect(highlighted()).toEqual([])
    await drop()
    expect(titles()).toEqual(['重要', 'A', 'B', 'C', '完成'])
  })

  it.each(['重要', '完成'])('拖到不同類的「%s」任務上，不標示也不移動', async (target) => {
    const { start, enter, drop, highlighted, titles } = setup()
    await start('A')
    await enter(target)
    expect(highlighted()).toEqual([])
    await drop()
    expect(titles()).toEqual(['重要', 'A', 'B', 'C', '完成'])
  })

  it('沒有在拖曳時，滑鼠經過不會標示或移動', async () => {
    const { enter, drop, highlighted, titles } = setup()
    await enter('B')
    expect(highlighted()).toEqual([])
    await drop()
    expect(titles()).toEqual(['重要', 'A', 'B', 'C', '完成'])
  })

  it('刪除確認窗開啟時不能拖曳', async () => {
    const { store, start, enter, highlighted } = setup()
    store.deleteWindowStatus = true
    await start('A')
    await enter('C')
    expect(highlighted()).toEqual([])
  })
})
