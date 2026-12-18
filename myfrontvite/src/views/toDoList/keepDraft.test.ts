import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import solidPenEdit from '@/components/icons/solid-pen-edit.vue'
import EditPostIt from '@/components/toDolist/EditPostIt.vue'
import type { postIt } from '@/components/toDolist/types/type'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import CompletedViews from './CompletedViews.vue'
import InProgress from './InProgress.vue'
import MyTasksView from './MyTasksView.vue'

const createTask = (title: string, isDone: boolean): postIt => ({
  title,
  isDone,
  isImportant: false,
  isEdit: false,
  status: 'add',
  deadLineDate: '',
  deadLineTime: null,
  comment: '',
  file: { file: null, date: '' }
})

describe.each([
  ['任務', MyTasksView, false],
  ['進行中', InProgress, false],
  ['已完成', CompletedViews, true]
])('%s頁：編輯中的文字', (_, page, isDone) => {
  const setup = async () => {
    const store = toDoListStore()
    store.toDoList = []
    ;['B', 'A', 'C'].forEach((title) => store.addTodolist(createTask(title, isDone)))
    const wrapper = mount(page, { global: { stubs: { VueDatePicker: true } } })
    const cards = () => wrapper.findAllComponents(EditPostIt)
    const cardOf = (title: string) => cards()[store.toDoList.findIndex((t) => t.title === title)]
    await cardOf('A').findComponent(solidPenEdit).trigger('click')
    await cardOf('A').find('input[type=text]').setValue('A typed')
    const drafts = () =>
      cards().map((card) => {
        const input = card.find('input[type=text]')
        return input.exists() ? (input.element as HTMLInputElement).value : null
      })
    // 只有 A 在編輯，而且文字還在
    const expectDraftKept = () => {
      expect(drafts()).toEqual(store.toDoList.map((t) => (t.title === 'A' ? 'A typed' : null)))
    }
    return { store, cardOf, expectDraftKept }
  }

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('按其他任務的星號後仍保留', async () => {
    const { cardOf, expectDraftKept } = await setup()
    await cardOf('C').find('img').trigger('click')
    expectDraftKept()
  })

  it('刪除前面的任務後仍保留', async () => {
    const { store, expectDraftKept } = await setup()
    store.deleteDataList(store.toDoList[0])
    await nextTick()
    expect(store.toDoList.map((t) => t.title)).toEqual(['A', 'C'])
    expectDraftKept()
  })

  it('新增排在前面的任務後仍保留', async () => {
    const { store, expectDraftKept } = await setup()
    store.addTodolist({ ...createTask('new', isDone), isImportant: true })
    await nextTick()
    expect(store.toDoList[0].title).toBe('new')
    expectDraftKept()
  })
})
