import { describe, expect, it } from 'vitest'
import { omdbErrorType, translateMovieType } from './index'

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

describe('omdbErrorType', () => {
  it.each(['Request limit reached!', 'Daily request limit reached!'])('「%s」不論在錯誤或回應內容裡，都是次數用完', (Error) => {
    expect(omdbErrorType({ response: { status: 401, data: { Response: 'False', Error } } })).toBe('limit')
    expect(omdbErrorType({ Response: 'False', Error })).toBe('limit')
  })

  it('「Too many results.」是結果太多', () => {
    expect(omdbErrorType({ Response: 'False', Error: 'Too many results.' })).toBe('tooMany')
  })

  it('金鑰錯誤同樣是 401，但不算次數用完', () => {
    expect(omdbErrorType({ response: { status: 401, data: { Error: 'Invalid API key!' } } })).toBeNull()
  })

  it.each([null, undefined, {}, 'Request', new Error('Network Error'), { Error: 'Movie not found!' }, { Error: 123 }, { response: undefined }])(
    '其他情況（%s）回傳 null',
    (source) => {
      expect(omdbErrorType(source)).toBeNull()
    }
  )
})
