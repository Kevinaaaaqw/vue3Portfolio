import { createPinia, setActivePinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { beforeEach, describe, expect, it } from 'vitest'
import { createApp } from 'vue'
import type { postIt } from '@/components/toDolist/types/type'
import { isSameGroup, toDoListStore } from './toDoListStore'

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

const setup = (...tasks: postIt[]) => {
  const store = toDoListStore()
  store.toDoList = []
  tasks.forEach((task) => store.addTodolist(task))
  return { store, titles: () => store.toDoList.map((task) => task.title) }
}

describe('toDoListStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('依「重要、一般、已完成」排序，同類維持加入順序', () => {
    const { titles } = setup(
      createTask('done', { isDone: true }),
      createTask('a'),
      createTask('b'),
      createTask('important', { isImportant: true })
    )
    expect(titles()).toEqual(['important', 'a', 'b', 'done'])
  })

  it('清單是空的時，排序、收合、清空都不會出錯', () => {
    const { store } = setup()
    store.sortTodolist()
    store.closeAll()
    store.reset()
    expect(store.toDoList).toEqual([])
  })

  it('編輯只更新指定任務的指定欄位', () => {
    const { store } = setup(createTask('a', { comment: 'keep' }), createTask('b'))
    store.editDataList({ title: 'a2' }, 0)
    expect(store.toDoList[0]).toEqual(createTask('a2', { id: 1, comment: 'keep' }))
    expect(store.toDoList[1]).toEqual(createTask('b', { id: 2 }))
  })

  it('刪除只移除指定任務，標題相同的其他任務會留下', () => {
    const { store } = setup(createTask('same', { comment: '1' }), createTask('same', { comment: '2' }))
    store.deleteDataList(store.toDoList[0])
    expect(store.toDoList.map((task) => task.comment)).toEqual(['2'])
  })

  it('刪除不在清單中的任務時，清單不變', () => {
    const { store, titles } = setup(createTask('a'))
    store.deleteDataList(createTask('a'))
    store.deleteDataList(undefined as unknown as postIt)
    expect(titles()).toEqual(['a'])
  })

  it('全部收合會關閉所有編輯中的任務', () => {
    const { store } = setup(createTask('a', { isEdit: true }), createTask('b', { isEdit: true }))
    store.closeAll()
    expect(store.toDoList.every((task) => !task.isEdit)).toBe(true)
  })

  it('交換兩個任務的順序', () => {
    const { store, titles } = setup(createTask('a'), createTask('b'), createTask('c'))
    store.setDragIndex('0')
    store.changeItems('2')
    expect(titles()).toEqual(['c', 'b', 'a'])
  })

  it('交換後重要任務仍排在最前面', () => {
    const { store, titles } = setup(createTask('important', { isImportant: true }), createTask('a'))
    store.setDragIndex('0')
    store.changeItems('1')
    expect(titles()).toEqual(['important', 'a'])
  })

  it('拖曳來源不是數字時，順序不變', () => {
    const { store, titles } = setup(createTask('a'), createTask('b'))
    store.setDragIndex('abc')
    store.changeItems('1')
    expect(titles()).toEqual(['a', 'b'])
  })

  it('沒有設定拖曳來源就交換時，清單不變', () => {
    const { store } = setup(createTask('a'), createTask('b'))
    store.changeItems('0')
    expect(store.toDoList).toEqual([createTask('a', { id: 1 }), createTask('b', { id: 2 })])
  })

  it.each([
    ['來源超出範圍', '5', '0'],
    ['來源是負數', '-1', '0'],
    ['目標超出範圍', '0', '5'],
    ['目標不是數字', '0', 'abc'],
    ['目標是 undefined', '0', undefined]
  ])('%s時，清單不變', (_, from, to) => {
    const { store } = setup(createTask('a'), createTask('b'))
    store.setDragIndex(from)
    store.changeItems(to as string)
    expect(store.toDoList).toEqual([createTask('a', { id: 1 }), createTask('b', { id: 2 })])
  })

  it('清單是空的時交換，清單仍是空的', () => {
    const { store } = setup()
    store.setDragIndex('0')
    store.changeItems('0')
    expect(store.toDoList).toEqual([])
  })

  it('新增的任務會有不重複的 id', () => {
    const { store } = setup(createTask('a'), createTask('b'), createTask('c'))
    store.deleteDataList(store.toDoList[0])
    store.addTodolist(createTask('d'))
    const ids = store.toDoList.map((task) => task.id)
    expect(ids.every((id) => typeof id === 'number')).toBe(true)
    expect(new Set(ids).size).toBe(3)
  })

  it.each([
    ['全部沒有 id', [undefined, undefined], [1, 2]],
    ['部分沒有 id', [undefined, 5, undefined], [6, 5, 7]],
    ['全部都有 id', [3, 1], [3, 1]],
    ['清單是空的', [], []]
  ])('補 id：%s', (_, before, after) => {
    const { store } = setup()
    store.toDoList = before.map((id) => createTask('a', { id, comment: 'keep' }))
    store.fillMissingIds()
    expect(store.toDoList).toEqual(after.map((id) => createTask('a', { id, comment: 'keep' })))
  })

  it('讀取瀏覽器裡沒有 id 的舊資料時自動補上，其他內容不變', () => {
    const old = [createTask('a', { comment: 'keep' }), createTask('b', { isDone: true })]
    localStorage.setItem('toDoList', JSON.stringify({ toDoList: old, deleteWindowStatus: false }))
    const pinia = createPinia().use(piniaPluginPersistedstate)
    createApp({}).use(pinia)
    setActivePinia(pinia)
    expect(toDoListStore().toDoList).toEqual([
      { ...old[0], id: 1 },
      { ...old[1], id: 2 }
    ])
    localStorage.removeItem('toDoList')
  })

  it('不同類的任務不會交換', () => {
    const { store, titles } = setup(createTask('重要', { isImportant: true }), createTask('a'), createTask('b'))
    store.setDragIndex('2')
    store.changeItems('0')
    expect(titles()).toEqual(['重要', 'a', 'b'])
  })
})

describe('isSameGroup', () => {
  const normal = createTask('a')
  const important = createTask('b', { isImportant: true })
  const done = createTask('c', { isDone: true })

  it.each([
    ['一般與一般', normal, createTask('d'), true],
    ['重要與重要', important, { ...important }, true],
    ['完成與完成', done, { ...done }, true],
    ['一般與重要', normal, important, false],
    ['一般與完成', normal, done, false],
    ['重要與完成', important, done, false],
    ['有一邊不存在', normal, undefined, false],
    ['兩邊都不存在', undefined, undefined, false]
  ])('%s', (_, a, b, expected) => {
    expect(isSameGroup(a, b)).toBe(expected)
  })
})
