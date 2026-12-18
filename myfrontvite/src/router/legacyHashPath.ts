import type { RouteLocationNormalized } from 'vue-router'

// 2026-12-18 前的網址是 /#/projects 這種格式，已經給出去的連結要能開到對應的新網址
export const legacyHashPath = ({ path, hash }: Pick<RouteLocationNormalized, 'path' | 'hash'>) => {
  if (path !== '/' || !hash) return
  // 第二個字元是斜線時瀏覽器會當成外部網址
  return /^#\/(?![/\\])/.test(hash) ? hash.slice(1) : undefined
}
