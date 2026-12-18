import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import type { MovieDetails } from '@/api/project3Movie'
import { useMovieStore } from './movieList'

const createMovie = (imdbID: string): MovieDetails => ({
  Title: `title-${imdbID}`,
  Year: '2005',
  imdbID,
  Type: 'movie',
  Poster: 'N/A'
})

describe('useMovieStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('一開始收藏清單是空的', () => {
    expect(useMovieStore().getMovieList()).toEqual([])
  })

  it('加入電影後出現在收藏清單', () => {
    const store = useMovieStore()
    expect(store.addMovie(createMovie('1'))).toEqual({ status: 'success', message: 'AddSuccess' })
    expect(store.getMovieList()).toEqual([createMovie('1')])
  })

  it('imdbID 相同視為重複，不會再加入', () => {
    const store = useMovieStore()
    store.addMovie(createMovie('1'))
    expect(store.addMovie({ ...createMovie('1'), Title: 'other' })).toEqual({
      status: 'failure',
      reason: 'DataAlreadyExists'
    })
    expect(store.getMovieList()).toHaveLength(1)
  })

  it('只移除指定的電影', () => {
    const store = useMovieStore()
    store.addMovie(createMovie('1'))
    store.addMovie(createMovie('2'))
    expect(store.removeMovie(createMovie('1'))).toEqual({
      status: 'success',
      message: 'MovieRemovedSuccessfully'
    })
    expect(store.getMovieList()).toEqual([createMovie('2')])
  })

  it('移除不在清單中的電影會回報找不到', () => {
    const store = useMovieStore()
    store.addMovie(createMovie('1'))
    expect(store.removeMovie(createMovie('9'))).toEqual({
      status: 'failure',
      reason: 'MovieNotFound'
    })
    expect(store.getMovieList()).toHaveLength(1)
  })

  it.each([null, undefined])('傳入 %s 時加入與移除都回報沒有資料', (movie) => {
    const store = useMovieStore()
    const failure = { status: 'failure', reason: 'NoDataProvided' }
    expect(store.addMovie(movie as unknown as MovieDetails)).toEqual(failure)
    expect(store.removeMovie(movie as unknown as MovieDetails)).toEqual(failure)
  })
})
