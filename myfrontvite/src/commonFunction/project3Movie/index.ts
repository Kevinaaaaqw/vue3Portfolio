export const translateMovieType = (movieType: 'movie' | 'series' | 'episode' | string) => {
    switch (movieType) {
        case 'movie':
            return '電影'
        case 'series':
            return '連續劇'
        case 'episode':
            return '劇集'

        default:
            return '未知'
    }
}

export const LIMIT_REACHED_TEXT = '今天的電影查詢次數已用完，請改天再試。收藏清單仍可使用。'

type OmdbErrorSource = { Error?: unknown; response?: { data?: { Error?: unknown } } } | null | undefined

// 金鑰錯誤與次數用完都是 HTTP 401，只能從訊息文字分辨；次數用完有「Daily request…」與「Request…」兩種寫法
export const omdbErrorType = (source: unknown): 'limit' | 'tooMany' | null => {
    const data = source as OmdbErrorSource
    const message = String(data?.response?.data?.Error ?? data?.Error ?? '')
    if (/request limit reached/i.test(message)) return 'limit'
    if (/too many results/i.test(message)) return 'tooMany'
    return null
}
