import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import TaskForm from './TaskForm.vue'
import type { postIt } from './types/type'

const task: postIt = {
  title: 'a',
  isDone: false,
  isImportant: false,
  isEdit: true,
  status: 'add',
  deadLineDate: '',
  deadLineTime: null,
  comment: '',
  file: { file: null, date: '' }
}

const setup = (isOpen: boolean, status: 'add' | 'edit' = 'edit', modelValue: postIt | undefined = task) =>
  mount(TaskForm, {
    props: { isOpen, status, modelValue },
    global: { stubs: { VueDatePicker: true } },
    attachTo: document.body
  })

describe('TaskForm', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    setActivePinia(createPinia())
  })

  it('收合時欄位不可見，Tab 鍵不會跳進去；展開後可見', async () => {
    const wrapper = setup(false)
    expect((wrapper.element as HTMLElement).style.visibility).toBe('hidden')
    expect(wrapper.findAll('button')).toHaveLength(0)
    await wrapper.setProps({ isOpen: true })
    expect((wrapper.element as HTMLElement).style.visibility).toBe('visible')
  })

  it.each([
    ['add', '新增任務'],
    ['edit', '儲存']
  ] as const)('%s 時確認按鈕顯示「%s」，按下會通知儲存或取消', async (status, label) => {
    const wrapper = setup(true, status)
    const [cancel, save] = wrapper.findAll('button')
    expect(save.text()).toBe(label)
    await cancel.trigger('click')
    await save.trigger('click')
    expect(wrapper.emitted('cancle')).toHaveLength(1)
    expect(wrapper.emitted('save')).toHaveLength(1)
  })

  it('沒有傳入任務時不顯示欄位，也不出錯', () => {
    const wrapper = mount(TaskForm, { props: { isOpen: true, status: 'edit' } })
    expect(wrapper.find('textarea').exists()).toBe(false)
  })
})
