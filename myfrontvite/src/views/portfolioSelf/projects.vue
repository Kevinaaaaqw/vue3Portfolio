<script setup lang="ts">
import ProjectCard from '@/components/portfolioSelf/ProjectCard.vue'
import WaveBackground from '@/components/portfolioSelf/WaveBackground.vue'
import bakeryImage from '@/components/icons/backeryDemo.png'
import gameImage from '@/components/icons/game_logo_sh.png'
import movieImage from '@/components/icons/omdbDemo.webp'
import toDoListImage from '@/components/icons/ToDoListDemo.webp'
import overbearingImage from '@/components/icons/overbearingBeggarDemo.jpg'
import taiwanStockImage from '@/components/icons/taiwanStockDemo.svg'

const taiwanStock = {
    title: '台股 AI 選股',
    subtitle: '整合官方資料源的台股個股分析與排名系統',
    tags: ['FastAPI', 'React', 'TypeScript', 'TWSE/TPEX 官方 API', 'Supabase', 'Render / Cloudflare'],
    highlights: [
        '五因子綜合評分（動能／成長／籌碼／趨勢／品質）自動排名選股',
        '官方證交所／櫃買財報補 yfinance 缺漏欄位，避開限流、口徑一致',
        '歷史 EPS 自存資料庫＋read-through 快取＋來源限流冷卻保護'
    ],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '個股分析', text: ['K 線技術指標（RSI／MACD／KD／布林）、基本面、DCF 估值與交易計畫。'] },
                { name: '批次掃描排名', text: ['批次掃描熱門股或指定清單（一次最多 50 檔），依五因子綜合評分排序並標示建議標的。'] },
                { name: '資料來源策略', text: ['yfinance 為主，缺漏欄位改由證交所／櫃買官方 OpenData 補齊，維持口徑一致。'] },
                { name: '歷史 EPS 快取', text: ['FinMind 歷史 EPS 存進 Supabase，查詢採 read-through（資料庫優先，缺漏才即時抓取回填），並對來源做限流與冷卻避免被封鎖。'] }
            ]
        },
        {
            title: '技術架構',
            items: [
                { name: '後端', text: ['FastAPI 分層架構（routers → services → data），無狀態設計，部署於 Render。'] },
                { name: '前端', text: ['React + Vite，部署於 Cloudflare Workers。'] }
            ]
        }
    ]
}

const overbearing = {
    title: '附近即期優惠',
    subtitle: '找附近超商門市與官方即期品優惠規則',
    tags: ['React 19', 'TypeScript', 'Vite', 'Leaflet 地圖', 'Cloudflare Workers'],
    highlights: ['五大超商＋全聯門市地圖，可依縣市行政區或定位查找', '7-11、全家標示優惠時段與倒數（可跨午夜）', '入口設計：不讀取業者 App 資料，引導到官方 App 查即時庫存'],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '門市地圖與清單', text: ['用 Leaflet 呈現五大超商與全聯門市，可篩選業者或只看「優惠中」，沒給定位時改選縣市和行政區。'] },
                { name: '優惠時段與倒數', text: ['依各家官方公布的規則計算目前是否優惠中與剩餘時間，7-11 可跨午夜倒數並顯示目前折數。'] },
                { name: '入口版設計', text: ['不讀取業者 App 的資料；真實庫存引導到官方 App，並用標示清楚的「示範模式」展示接上庫存後的樣子。'] },
                { name: '資料來源與授權', text: ['門市資料來自 OpenStreetMap（ODbL），和程式碼、優惠規則分開存放並標示出處。'] }
            ]
        }
    ]
}

const game = {
    title: '遊戲： 60 Seconds! Reatomized 全成就攻略',
    subtitle: '想完成 Steam 所有成就的用戶查找攻略的網站',
    tags: ['Vue Router', 'Firebase', 'Cloudflare', 'Element Plus', 'Quill'],
    highlights: ['文章存在 Firebase，登入後台就能編輯', '參考官網 CSS，嘗試複刻文字效果'],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '使用資料庫串接資料', text: ['用Firebase 資料庫儲存 quill 富文本所編寫的文章，並呈現到前端頁面，可以在後台登入後編輯文章。'] },
                { name: '利用CSS 相關效果', text: ['利用 background-attachment: fixed 並動態調整位置製造出另類的圖片呈現方式。', '研究官網的CSS並嘗試複刻出文字效果。'] }
            ]
        }
    ]
}

const movie = {
    title: 'OMDb 電影搜尋',
    subtitle: '可供搜尋電影 (英文名稱)',
    tags: ['Pinia 持久化', 'API 串接', 'Element Plus'],
    highlights: ['可依電影名稱、發行年份、類型搜尋', '口袋片單存在瀏覽器（localStorage）'],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '依照電影名稱、發行年份、類型搜尋影片', text: ['依照參數規格送API，資料是依照頁數回傳10筆資料，所以每切換一次頁數跑一次API'] }
            ]
        }
    ]
}

const toDoList = {
    title: 'To Do List 作品',
    subtitle: '簡單的線上記事功能網頁',
    tags: ['Vue 3 組合式', 'Pinia 持久化', 'vuedraggable', 'UnoCSS', '元件化'],
    highlights: ['拖曳排序，支援手機長按', '星號任務排最上面，已完成排最下面', '可設定完成日、附件與詳細說明'],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '新增、編輯、刪除待辦事項', text: ['任務下方會依照是否有 完成日、附件、詳細說明顯示圖示。'] },
                { name: '清單排序功能', text: ['sort( )功能，將有標記星號狀態資料排序到上層，已完成狀態排序到底層，其餘不變。'] },
                { name: '拖曳排序功能', text: ['最初用兩種方式實作：自己用 drag 與滑鼠事件處理，以及使用 vuedraggable 套件。', '自己寫的版本沒有處理手機觸控，放下後是互換，也和套件的插入不一致，因此統一改用套件，並加上長按拖曳與放置位置提示。'] },
                { name: '檔案上傳功能', text: ['可上傳檔案，但本作品無連接資料庫，只存檔案名稱與上傳時間。'] },
                { name: '檔案上傳時間判斷', text: ['依據檔案上傳時間判斷為幾分鐘前、幾小時前、昨天、兩天前、上傳當日。'] }
            ]
        }
    ]
}

const bakery = {
    title: '資展國際（原資策會）前端工程師就業養成班 小專成果技術展示',
    subtitle: '麵包店官方網站',
    tags: ['HTML', 'Bootstrap 5', 'RWD', 'JavaScript'],
    highlights: ['登入錯誤滿 3 次後進入倒數', '輸入框仿 Google 登入效果'],
    details: [
        {
            title: '功能實現',
            items: [
                { name: '菜單展開與登入流程處理' },
                { name: '輪播圖', text: ['Bootstrap 5 框架運用'] },
                { name: '登入操作錯誤時提示' },
                { name: '錯誤次數過多的懲罰時間', text: ['輸入錯誤就加 count，達滿 3 次就進入懲罰時間，使用 setTimeout 倒數，歸零時重置錯誤次數。'] },
                { name: '帳號和密碼輸入框獲得焦點時修改 CSS', text: ['使用 trim() 判斷內容是否有值，根據 focus 狀態修改 CSS 參數，達成類似 Google 登入框的效果。'] }
            ]
        },
        {
            title: '素材處理',
            items: [
                { name: '使用 Photoshop 處理圖片素材', text: ['簡單的圖片去背、裁切以及圖片素材結合利用'] },
                { name: '使用 Figma 規劃網站設計' }
            ]
        }
    ]
}
</script>
<template>
    <div class="w-full flex flex-col gap-10 justify-center bg-slate_green_pale isolate">
        <WaveBackground />
        <div class="container accent-black flex flex-col items-center min-h-100dvh gap-4 md-gap-10 box-border">
            <div class="text-4xl md-text-6xl md-mb-5 font-bold">
                作品介紹
            </div>
            <div class="md-text-xl text-center line-height-normal">
                六個作品，點「展開詳細說明」可以看功能與技術細節。
            </div>
            <ProjectCard v-bind="taiwanStock" :image="taiwanStockImage" href="https://taiwan-stock-frontend.kevin-works.workers.dev">
                整合證交所、櫃買官方資料與 yfinance 的台股分析工具，提供個股評分、批次掃描排名與交易計畫。
            </ProjectCard>
            <ProjectCard v-bind="overbearing" :image="overbearingImage" href="https://overbearing-beggar.kevin-works.workers.dev">
                查附近超商與全聯的即期品優惠規則與門市地圖。本站沒有即時庫存，實際庫存引導到官方 App。
            </ProjectCard>
            <ProjectCard v-bind="game" :image="gameImage" full-image href="https://60-seconds-reatomized.pages.dev/">
                可查看所有物品、遊戲事件故事與 Steam 全成就攻略的免費網站。
            </ProjectCard>
            <ProjectCard v-bind="movie" :image="movieImage" :href="$router.resolve({ name: 'project3Search' }).href">
                串接 <a class="text-sub_1 hover:text-red underline_expand" href="https://www.omdbapi.com/" target="_blank">OMDb API</a>，提供影片搜尋與口袋片單。
            </ProjectCard>
            <ProjectCard v-bind="toDoList" :image="toDoListImage" :href="$router.resolve({ name: 'toDoListMyTasks' }).href">
                依照 <a class="text-sub_1 hover:text-red underline_expand" href="https://hexschool.github.io/THE_F2E_Design/todolist/#artboard0"
                    target="_blank">設計圖</a> 製作的待辦清單，後續再依作品集的風格調整版面與配色。
            </ProjectCard>
            <ProjectCard v-bind="bakery" :image="bakeryImage" href="/bakery/DoBest.html">
                資展國際在學期間作品，約 40 小時完成的靜態網頁。
            </ProjectCard>
        </div>
    </div>
</template>
