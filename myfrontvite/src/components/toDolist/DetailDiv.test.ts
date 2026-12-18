import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sendElNotification } from '@/commonFunction/elnotification'
import { languageStore } from '@/stores/toDoList/languageStore'
import DetailDiv from './DetailDiv.vue'
import { english } from './language/english'
import type { postIt } from './types/type'

vi.mock('@/commonFunction/elnotification', () => ({ sendElNotification: vi.fn() }))

const createFile = (name: string, size: number) => new File([new Uint8Array(size)], name)

const setup = () => {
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
  const wrapper = mount(DetailDiv, {
    props: { modelValue: task },
    global: { stubs: { VueDatePicker: true } }
  })
  const select = async (...files: File[]) => {
    const input = wrapper.find('input[type=file]')
    Object.defineProperty(input.element, 'files', { value: files, configurable: true })
    await input.trigger('change')
  }
  const attached = () => wrapper.props('modelValue')!.file
  return { select, attached }
}

describe('待辦附件', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setActivePinia(createPinia())
  })

  it('加入剛好 200,000 bytes 的檔案', async () => {
    const { select, attached } = setup()
    const file = createFile('ok.txt', 200_000)
    await select(file)
    expect(attached()).toEqual({ file, name: 'ok.txt', date: expect.any(Date) })
    expect(sendElNotification).not.toHaveBeenCalled()
  })

  it('超過 200,000 bytes 時不加入，並通知檔案太大', async () => {
    const { select, attached } = setup()
    await select(createFile('big.bin', 200_001))
    expect(attached()).toEqual({ file: null, date: '' })
    expect(sendElNotification).toHaveBeenCalledWith('error', '檔案太大，上限為 200 KB')
  })

  it('已有附件時選到太大的檔案，保留原本的附件', async () => {
    const { select, attached } = setup()
    await select(createFile('ok.txt', 10))
    await select(createFile('big.bin', 300_000))
    expect(attached().name).toBe('ok.txt')
  })

  it('通知文字跟著目前語言', async () => {
    languageStore().lang = english
    const { select } = setup()
    await select(createFile('big.bin', 300_000))
    expect(sendElNotification).toHaveBeenCalledWith('error', 'File is too large (max 200 KB)')
  })

  it('沒有選到檔案時不變更附件，也不出錯', async () => {
    const { select, attached } = setup()
    await select()
    expect(attached()).toEqual({ file: null, date: '' })
    expect(sendElNotification).not.toHaveBeenCalled()
  })
})
