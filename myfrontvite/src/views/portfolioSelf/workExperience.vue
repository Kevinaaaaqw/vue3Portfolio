<script setup lang="ts">
import { ElImage } from 'element-plus'
import ciscoImage from '@/components/icons/Cisco_CCST.png'
import itsImage from '@/components/icons/information_technology_specialist.png'

const skills = [
    { name: 'React', text: 'React 18／19 + MUI + TypeScript 開發醫療系統後台與平板拍照介面；React Router、表單驗證、角色權限畫面。' },
    { name: 'TypeScript', text: '工作專案全面使用 TypeScript，定義 API 回傳型別與共用元件的 props。' },
    { name: 'Vue 3', text: 'Vue 3 + Pinia + Vite 開發大學校務系統後台與個人攻略網站。' },
    { name: '測試', text: 'Vitest 自動化測試，單一專案前端累積上千則測試。' }
]

type TimelineItem = {
    place: string
    role?: string
    period: string
    city: string
    points?: string[]
    paragraphs?: string[]
    tags?: string[]
}

const jobs: TimelineItem[] = [
    {
        place: '醫療影像軟體公司',
        role: '前端工程師',
        period: '2024.11 - 至今',
        city: '台中市',
        points: [
            '負責醫院、健檢集團與動物醫院的客製系統前端開發',
            '主管離職後接手整個專案，負責需求分析與前端架構',
            '直接和院方資訊部門開會確認需求，配合後端與部署讓系統上線',
            '單一專案前端累積上千則自動化測試',
            '代表專案：醫院傷口照護系統、動物醫院傷口拍照 PWA、心臟與頸動脈超音波報告系統（Web 版）'
        ],
        tags: ['React', 'TypeScript', 'MUI', 'Vitest']
    },
    {
        place: '創創數位科技股份有限公司',
        role: '前端工程師',
        period: '2024.6 - 2024.9',
        city: '台中市',
        points: [
            '廣播電台網站的元件開發與 RWD 優化（React、Next.js）',
            'Laravel 7 與 jQuery 專案的切版、套版，做可重用的表單、分頁、按鈕元件',
            '依無障礙 A 級規範用 Freego 掃描並修正大學官網，送交人工審核'
        ],
        tags: ['React', 'Next.js', 'Laravel 7', 'jQuery']
    },
    {
        place: '天方科技實業股份有限公司',
        role: '前端工程師',
        period: '2023.9 - 2024.4',
        city: '台中市',
        points: [
            '校務系統驗收前兩個月加入，開發後台表單畫面，如期交付',
            '依系統分析師與設計師的 Figma 原型開發',
            '與後端訂定 API 格式，用 Postman 和 Swagger 測試串接'
        ],
        tags: ['Vue 3', 'Element Plus', 'UnoCSS', 'Postman', 'Swagger']
    }
]

const certificates = [
    { name: 'ITS Cybersecurity（網路安全）', image: itsImage },
    { name: 'Cisco CCST Cybersecurity', image: ciscoImage }
]

const educations: TimelineItem[] = [
    {
        place: '資展國際（原資策會）前端工程師就業養成班',
        period: '2023.3 - 2023.8',
        city: '台中市',
        paragraphs: [
            '學習了基礎的網頁影像視覺處理、HTML 和 CSS 布局編寫，掌握了使用 Bootstrap CSS 框架進行響應式網頁設計（RWD）。熟悉 React 18、PHP 和 MySQL 資料庫的基礎技術。透過小型專案整合應用所學技能，並在結業專題中參與團隊合作，有機會擔任組長，負責規劃整個專案的實施過程。'
        ]
    },
    {
        place: '中國文化大學',
        role: '園藝暨生物技術學系 學士',
        period: '2016.9 - 2020.7',
        city: '臺北市',
        paragraphs: [
            '進行有關土壤鹽鹼化對植物影響及生物炭施用對鹽鹼土壤中植物產量與品質影響的實驗論文研究與資料蒐集。',
            '實習期間，協助農業改良場進行穀類食物加工方法與抗性澱粉生成的相關研究。',
            '擔任三屆大莊館宿舍館長，指揮幹部以及處理住宿生事務，並協助校方舉辦防災演練與座談會等活動。'
        ]
    }
]

const sections = [
    { title: '工作經歷', items: jobs },
    { title: '學習經歷', items: educations }
]
</script>
<template>
    <div class="w-full flex flex-col gap-10 justify-center bg-slate_green_pale">
        <div class="container flex flex-col items-center min-h-100dvh gap-8 sm-gap-12 box-border line-height-normal">
            <div class="text-4xl sm-text-6xl font-bold">
                履歷
            </div>
            <div class="w-full">
                <div class="text-2xl sm-text-3xl font-bold mb-4 sm-mb-6">技能</div>
                <div
                    class="bg-beige_mist rounded-1 shadow-xl box-border p-5 sm-p-8 grid md-grid-cols-2 gap-x-50px gap-y-5">
                    <div v-for="skill in skills" :key="skill.name">
                        <div class="text-xl font-bold mb-1">{{ skill.name }}</div>
                        <div>{{ skill.text }}</div>
                    </div>
                </div>
            </div>
            <template v-for="(section, index) in sections" :key="section.title">
                <!-- 證照排在工作經歷與學習經歷中間 -->
                <div v-if="index === 1" class="w-full">
                    <div class="text-2xl sm-text-3xl font-bold mb-4 sm-mb-6">證照</div>
                    <div class="grid sm-grid-cols-2 gap-4 sm-gap-6">
                        <div v-for="certificate in certificates" :key="certificate.name"
                            class="bg-beige_mist rounded-1 shadow-xl box-border p-5">
                            <el-image class="w-full h-200px cursor-pointer" fit="contain" :src="certificate.image"
                                :preview-src-list="[certificate.image]" :alt="`${certificate.name} 證照圖，點擊放大`"
                                hide-on-click-modal preview-teleported />
                            <div class="text-lg font-bold mt-3 text-center">{{ certificate.name }}</div>
                        </div>
                    </div>
                </div>
                <div class="w-full">
                    <div class="text-2xl sm-text-3xl font-bold mb-4 sm-mb-6">{{ section.title }}</div>
                    <div class="relative flex flex-col gap-4 sm-gap-6 ps-6 sm-ps-10">
                        <div class="absolute left-7px sm-left-11px top-30px bottom-30px w-2px bg-beige_mist"></div>
                        <div v-for="item in section.items" :key="item.place"
                            class="relative bg-beige_mist rounded-1 shadow-xl box-border p-5 sm-p-8">
                            <div
                                class="absolute left--24px sm-left--36px top-26px sm-top-38px w-16px h-16px box-border rounded-full border-3 border-solid border-base bg-beige_mist">
                            </div>
                            <div class="flex flex-col-reverse md-flex-row md-justify-between md-items-start gap-x-6 gap-y-1 mb-3">
                                <div>
                                    <div class="text-xl font-bold">{{ item.place }}</div>
                                    <div v-if="item.role" class="text-lg">{{ item.role }}</div>
                                </div>
                                <div class="shrink-0 text-sub_1 font-bold">{{ item.period }}　{{ item.city }}</div>
                            </div>
                            <ul v-if="item.points" class="ps-5 list-disc [&>li]:mb-1">
                                <li v-for="point in item.points" :key="point">{{ point }}</li>
                            </ul>
                            <div v-for="paragraph in item.paragraphs" :key="paragraph" class="[&:not(:last-child)]:mb-3">
                                {{ paragraph }}
                            </div>
                            <div v-if="item.tags" class="flex flex-wrap gap-2 mt-4">
                                <span v-for="tag in item.tags" :key="tag"
                                    class="border-1 border-solid border-steel_blue text-sub_1 text-sm rounded px-2 py-0.5">{{ tag }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </div>
        <!-- 波浪特效 -->
        <div class="w-full h-250px relative overflow-hidden bg-deep_slate_green mb--100px">
            <div class="wave"></div>
            <div class="wave_2"></div>
        </div>
    </div>
</template>
<style>
/* 放大證照時 Element Plus 會隱藏頁面捲軸，背景會跟著位移；保留捲軸的寬度，並塗成接近遮罩的深色 */
html:has(.el-image-viewer__wrapper) {
    scrollbar-gutter: stable;
    background-color: #44494f;
}
</style>
