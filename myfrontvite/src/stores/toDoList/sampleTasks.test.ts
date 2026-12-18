import { createPinia, setActivePinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import { createSampleTasks } from './sampleTasks'
import { toDoListStore } from './toDoListStore'

describe('範例任務', () => {
  it('分別有星號、完成日、附件與已完成的任務', () => {
    const tasks = createSampleTasks()
    expect(tasks).toHaveLength(4)
    expect(tasks.filter((task) => task.isImportant)).toHaveLength(1)
    expect(tasks.filter((task) => task.deadLineDate)).toHaveLength(1)
    expect(tasks.filter((task) => task.file.file)).toHaveLength(1)
    expect(tasks.filter((task) => task.isDone)).toHaveLength(1)
  })

  it('第一次使用時清單預設放範例任務，且符合排序規則', () => {
    setActivePinia(createPinia())
    const store = toDoListStore()
    const titles = () => store.toDoList.map((task) => task.title)
    const initial = titles()
    expect(initial).toEqual(createSampleTasks().map((task) => task.title))
    store.sortTodolist()
    expect(titles()).toEqual(initial)
  })
})
