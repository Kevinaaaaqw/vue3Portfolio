import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { addPostItStore } from '@/stores/toDoList/addPostItStore'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import AddPostIt from './AddPostIt.vue'
import PostItButton from './PostItButton.vue'

const setup = async (title: string) => {
  const wrapper = mount(AddPostIt, { global: { stubs: { VueDatePicker: true } } })
  await wrapper.find('[tabindex="0"]').trigger('focus')
  await wrapper.find('input[type=text]').setValue(title)
  const [cancel, save] = wrapper.findComponent(PostItButton).findAll('.title')
  return { wrapper, cancel, save }
}

describe('AddPostIt', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    toDoListStore().toDoList = []
  })

  it('儲存後加入清單，並清空、收合表單', async () => {
    const { wrapper, save } = await setup('買牛奶')
    await wrapper.find('textarea').setValue('低脂')
    await save.trigger('click')
    expect(toDoListStore().toDoList).toEqual([
      expect.objectContaining({ title: '買牛奶', comment: '低脂', isEdit: false })
    ])
    expect(addPostItStore().addData).toMatchObject({ title: '', comment: '', isEdit: false })
  })

  it.each(['', '   '])('標題空白（「%s」）時不加入，表單保持開啟', async (title) => {
    const { save } = await setup(title)
    await save.trigger('click')
    expect(toDoListStore().toDoList).toEqual([])
    expect(addPostItStore().addData.isEdit).toBe(true)
  })

  it('取消時不加入，並清空、收合表單', async () => {
    const { cancel } = await setup('買牛奶')
    await cancel.trigger('click')
    expect(toDoListStore().toDoList).toEqual([])
    expect(addPostItStore().addData).toMatchObject({ title: '', isEdit: false })
  })

  it('勾選完成時取消重要標記', async () => {
    const { wrapper } = await setup('買牛奶')
    addPostItStore().addData.isImportant = true
    await wrapper.find('input[type=checkbox]').setValue(true)
    expect(addPostItStore().addData).toMatchObject({ isDone: true, isImportant: false })
  })
})
