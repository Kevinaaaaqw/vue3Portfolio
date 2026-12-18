import { describe, expect, it } from 'vitest'
import { translateMovieType } from './index'

describe('translateMovieType', () => {
  it.each([
    ['movie', '電影'],
    ['series', '連續劇'],
    ['episode', '劇集']
  ])('%s 顯示為 %s', (type, label) => {
    expect(translateMovieType(type)).toBe(label)
  })

  it.each(['game', '', 'MOVIE', null, undefined])('無法辨識的類型（%s）顯示為未知', (type) => {
    expect(translateMovieType(type as string)).toBe('未知')
  })
})
