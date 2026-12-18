import VueDatePicker from '@vuepic/vue-datepicker'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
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

describe('待辦詳細欄位', () => {
  const setup = (deadLineTime: postIt['deadLineTime'] = null) =>
    mount(DetailDiv, {
      props: {
        modelValue: {
          title: 'a',
          isDone: false,
          isImportant: false,
          isEdit: true,
          status: 'edit',
          deadLineDate: '',
          deadLineTime,
          comment: '',
          file: { file: null, date: '' }
        }
      },
      global: { components: { VueDatePicker } }
    })
  const shownTime = async (deadLineTime: postIt['deadLineTime']) => {
    const wrapper = setup(deadLineTime)
    // 套件掛載後才填入顯示的文字
    await nextTick()
    return (wrapper.find('input[placeholder="hh:mm"]').element as HTMLInputElement).value
  }

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it.each([
    [14, 30, '14:30'],
    [2, 30, '02:30'],
    [0, 5, '00:05']
  ])('完成時間 %i 時 %i 分以 24 小時制顯示為 %s', async (hours, minutes, expected) => {
    expect(await shownTime({ hours, minutes, seconds: 0 })).toBe(expected)
  })

  it('沒有設定完成時間時欄位是空的', async () => {
    expect(await shownTime(null)).toBe('')
  })

  it('離開說明欄後再回來，可以直接繼續打字', async () => {
    const textarea = setup().find('textarea')
    await textarea.trigger('focus')
    await textarea.trigger('blur')
    await textarea.trigger('focus')
    expect(textarea.element.readOnly).toBe(false)
  })
})
