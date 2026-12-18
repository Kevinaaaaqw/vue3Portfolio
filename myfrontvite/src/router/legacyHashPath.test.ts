import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { legacyHashPath } from './legacyHashPath'

describe('legacyHashPath', () => {
  it.each([
    ['#/projects', '/projects'],
    ['#/project2/MyTasks', '/project2/MyTasks'],
    ['#/project3/search?name=abc', '/project3/search?name=abc'],
    ['#/', '/']
  ])('首頁帶舊網址 %s 時，回傳新路徑 %s', (hash, expected) => {
    expect(legacyHashPath({ path: '/', hash })).toBe(expected)
  })

  it.each(['', undefined, null])('hash 為 %s 時不轉址', (hash) => {
    expect(legacyHashPath({ path: '/', hash: hash as string })).toBeUndefined()
  })

  it('一般錨點不轉址', () => {
    expect(legacyHashPath({ path: '/', hash: '#top' })).toBeUndefined()
  })

  it('不是首頁時不轉址', () => {
    expect(legacyHashPath({ path: '/projects', hash: '#/WorkExperience' })).toBeUndefined()
  })

  it.each(['#//evil.test', '#/\\evil.test'])('%s 看起來像外部網址，不轉址', (hash) => {
    expect(legacyHashPath({ path: '/', hash })).toBeUndefined()
  })

  it('放進路由守衛後，舊網址會到新頁面並保留查詢參數', async () => {
    const component = { template: '<div />' }
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component },
        { path: '/project3/search', name: 'search', component }
      ]
    })
    router.beforeEach((to) => legacyHashPath(to))
    await router.push('/#/project3/search?name=abc')
    expect(router.currentRoute.value.name).toBe('search')
    expect(router.currentRoute.value.query).toEqual({ name: 'abc' })
    expect(router.currentRoute.value.hash).toBe('')
  })
})
