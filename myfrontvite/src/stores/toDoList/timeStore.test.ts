import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { english } from '@/components/toDolist/language/english'
import { languageStore } from './languageStore'
import { timeStore } from './timeStore'

describe('uploadedTime', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 18, 12, 0))
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ['剛剛', new Date(2026, 11, 18, 12, 0), '上傳於 0 分鐘 前'],
    ['一小時內', new Date(2026, 11, 18, 11, 55), '上傳於 5 分鐘 前'],
    ['滿一小時', new Date(2026, 11, 18, 11, 0), '上傳於 1 小時 前'],
    ['今天稍早', new Date(2026, 11, 18, 0, 30), '上傳於 11 小時 前'],
    ['昨天', new Date(2026, 11, 17, 23, 59), '上傳於 昨天'],
    ['兩天前', new Date(2026, 11, 16, 10, 0), '上傳於 二 天 前']
  ])('%s', (_, target, expected) => {
    expect(timeStore().uploadedTime(target)).toBe(expected)
  })

  it('三天以前顯示日期', () => {
    const target = new Date(2026, 11, 15, 10, 0)
    expect(timeStore().uploadedTime(target)).toBe(`上傳於 ${target.toLocaleDateString()}`)
  })

  it('剛過午夜時，一小時內的檔案顯示分鐘而不是昨天', () => {
    vi.setSystemTime(new Date(2026, 11, 18, 0, 10))
    expect(timeStore().uploadedTime(new Date(2026, 11, 17, 23, 50))).toBe('上傳於 20 分鐘 前')
  })

  it('切換語言後改用該語言的文字', () => {
    languageStore().lang = english
    expect(timeStore().uploadedTime(new Date(2026, 11, 17, 10, 0))).toBe(
      `${english.uploaded} ${english.yesterday}`
    )
  })

  it('無效的日期不會出錯', () => {
    expect(timeStore().uploadedTime(new Date('abc'))).toBe('上傳於 Invalid Date')
  })
})
