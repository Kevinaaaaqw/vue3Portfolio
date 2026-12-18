<script setup lang="ts">
import { ref, reactive, inject, computed, watch } from 'vue'
import { ElCollapse, ElCollapseItem } from 'element-plus'
// const elCollapse = reactive({ primaryActiveNames: ref(1), secondaryActiveNames_1: ref(1) })
const primaryActiveNames = ref(['1', '2'])
const secondaryActiveNames_1 = ref()
const secondaryActiveNames_2 = ref()
</script>
<template>
    <div class="w-full flex flex-col gap-10 justify-center bg-slate_green_pale">
        <div class="container accent-black flex flex-col items-center min-h-100dvh gap-3 sm-gap-10 box-border">
            <div class="text-4xl sm-text-6xl sm-mb-5 font-bold">
                履歷
            </div>
            <!-- 工作經歷 -->
            <div class="w-full flex flex-col items-center gap-3 sm-gap-10">
                <div class="w-full">
                    <div class="text-xl sm-text-3xl font-bold">
                        相關工作經驗
                    </div>
                    <div class="text-2xl">
                    </div>
                </div>
                <div
                    class="flex-wrap md-flex-nowrap bg-beige_mist w-full flex justify-between rounded-1 p-5 sm-p-10 shadow-xl box-border gap-50px">
                    <div class="w-full md-w-30% max-md:divider max-md:mb--32px">
                        <div class="mb-4"><span class="text-sub_1 text-xl font-bold">2024.11 - 至今</span></div>
                        <div class="text-xl mb-4">台中市</div>
                        <div class="mb-4 font-bold">醫療影像軟體公司（前端工程師）</div>
                    </div>
                    <div class="w-full md-w-70% line-height-normal pt-1rem">
                        負責醫院、健檢集團與動物醫院的客製系統前端開發。主管離職後接手整個專案，負責需求分析與前端架構，直接和院方資訊部門開會確認需求，配合後端與部署讓系統上線。主力技術為 React、TypeScript、MUI，搭配 Vitest 自動化測試，單一專案前端累積上千則測試。代表專案：醫院傷口照護系統、動物醫院傷口拍照 PWA、心臟與頸動脈超音波報告系統（Web 版）。
                    </div>
                </div>
                <div
                    class="flex-wrap md-flex-nowrap bg-beige_mist w-full flex justify-between rounded-1 p-5 sm-p-10 shadow-xl box-border gap-50px">
                    <div class="w-full md-w-30% max-md:divider max-md:mb--32px">
                        <div class="mb-4"><span class="text-sub_1 text-xl font-bold">2024.6 - 2024.9</span></div>
                        <div class="text-xl mb-4">台中市</div>
                        <div class="mb-4 font-bold">創創數位科技股份有限公司</div>
                        <div class="">408台中市南屯區文心路一段186號20F</div>
                    </div>
                    <div class="w-full md-w-70% line-height-normal pt-1rem">
                        廣播電台網站（React、Next.js）的元件開發與 RWD 優化。<br />
                        Laravel 7 與 jQuery 專案的切版、套版，做可重用的表單、分頁、按鈕元件。<br />
                        依無障礙 A 級規範用 Freego 掃描並修正大學官網，送交人工審核。
                    </div>
                </div>
                <div
                    class="flex-wrap md-flex-nowrap bg-beige_mist w-full flex justify-between rounded-1 p-5 sm-p-10 shadow-xl box-border gap-50px">
                    <div class="w-full md-w-30% max-md:divider max-md:mb--32px">
                        <div class="mb-4"><span class="text-sub_1 text-xl font-bold">2023.9 - 2024.4</span></div>
                        <div class="text-xl mb-4">台中市</div>
                        <div class="mb-4 font-bold">天方科技實業股份有限公司</div>
                        <div class=""> 408台中市南屯區萬和路一段37號</div>
                    </div>
                    <div class="w-full md-w-70% line-height-normal pt-1rem">
                        校務系統驗收前兩個月加入，用 Vue 3、Element Plus、UnoCSS 開發後台表單畫面。依系統分析師與設計師的 Figma 原型開發，與後端訂定 API 格式，用 Postman 和 Swagger 測試串接，如期交付。
                    </div>
                </div>
            </div>
            <!-- 求學經歷 -->
            <div class="w-full flex flex-col items-center gap-3 sm-gap-10">
                <div class="w-full">
                    <div class="text-3xl font-bold">
                        學習經歷
                    </div>
                    <div class="text-2xl">

                    </div>
                </div>
                <div
                    class="flex-wrap md-flex-nowrap bg-beige_mist w-full flex justify-between rounded-1 p-5 sm-p-10 shadow-xl box-border gap-50px">
                    <div class="w-full md-w-30% max-md:divider max-md:mb--32px">
                        <div class="mb-4"><span class="text-sub_1 text-xl font-bold">2023.3 - 2023.8</span></div>
                        <div class="text-xl mb-4">資展國際（原資策會）前端工程師就業養成班</div>
                        <!-- <div class="mb-4 font-bold"></div> -->
                        <div class="">台中市南屯區公益路二段51號18樓</div>
                    </div>
                    <div class="w-full md-w-70% line-height-normal pt-1rem">
                        學習了基礎的網頁影像視覺處理、HTML 和 CSS 布局編寫，掌握了使用 Bootstrap CSS 框架進行響應式網頁設計（RWD）。熟悉 React 18、PHP 和 MySQL
                        資料庫的基礎技術。透過小型專案整合應用所學技能，並在結業專題中參與團隊合作，有機會擔任組長，負責規劃整個專案的實施過程。
                    </div>
                </div>
                <div
                    class="flex-wrap md-flex-nowrap bg-beige_mist w-full flex justify-between rounded-1 p-5 sm-p-10 shadow-xl box-border gap-50px">
                    <div class="w-full md-w-30% max-md:divider max-md:mb--32px">
                        <div class="mb-4"><span class="text-sub_1 text-xl font-bold">2016.9 - 2020.7</span></div>
                        <div class="text-xl mb-4">中國文化大學</div>
                        <div class="mb-4 font-bold">園藝暨生物技術學系 學士</div>
                        <div class="">臺北市11114陽明山華岡路55號</div>
                    </div>
                    <div class="w-full md-w-70% line-height-normal pt-1rem">
                        進行有關土壤鹽鹼化對植物影響及生物炭施用對鹽鹼土壤中植物產量與品質影響的實驗論文研究與資料蒐集。<br /><br />
                        實習期間，協助農業改良場進行穀類食物加工方法與抗性澱粉生成的相關研究。<br /><br />
                        擔任三屆大莊館宿舍館長，指揮幹部以及處理住宿生事務，並協助校方舉辦防災演練與座談會等活動。
                    </div>
                </div>
            </div>
            <!-- 相關證照 -->
            <div class="w-full flex flex-col items-center gap-3 sm-gap-10">
                <div class="bg-beige_mist w-full flex flex-col p-10 shadow-xl box-border gap-40px">
                    <el-collapse v-model="primaryActiveNames"
                        class="[&_.el-collapse-item\_\_header]:bg-beige_mist [&_.el-collapse-item\_\_header]:text-start  [&_.el-collapse-item\_\_header]:h-fit [&_.el-collapse-item\_\_header]:mb-4 [&_.el-collapse-item\_\_content]:bg-beige_mist">
                        <el-collapse-item name="1" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                            <template #title>
                                <div class="text-xl sm-text-3xl font-bold">
                                    相關證照
                                </div>
                            </template>
                            <el-collapse class="ps-4" v-model="secondaryActiveNames_1" accordion>
                                <el-collapse-item name="1" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-2xl">ITS Cybersecurity（網路安全）</div>
                                    </template>
                                    <div><img class="w-full max-w-400px object-contain"
                                            src="@/components/icons/information_technology_specialist.png"
                                            alt="網路安全管理核心能力證照圖">
                                    </div>
                                </el-collapse-item>
                                <el-collapse-item name="2" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-2xl">Cisco CCST Cybersecurity</div>
                                    </template>
                                    <div><img class="w-full max-w-400px object-contain"
                                            src="@/components/icons/Cisco_CCST.png" alt="Cisco CCST Cybersecurity 證照圖">
                                    </div>
                                </el-collapse-item>

                            </el-collapse>
                        </el-collapse-item>
                        <el-collapse-item name="2" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                            <template #title>
                                <div class="text-xl sm-text-3xl font-bold">
                                    程式語言與技能
                                </div>
                            </template>
                            <el-collapse class="ps-4" v-model="secondaryActiveNames_2" accordion>
                                <el-collapse-item name="1" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-xl">React</div>
                                    </template>
                                    <div class="ps-4 sm-text-lg">
                                        <ul class="ps-4 list-circle [&>li]:line-height-8">
                                            <li>React 18／19 + MUI + TypeScript 開發醫療系統後台與平板拍照介面；React Router、表單驗證、角色權限畫面。</li>
                                        </ul>
                                    </div>
                                </el-collapse-item>
                                <el-collapse-item name="2" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-xl">TypeScript</div>
                                    </template>
                                    <div class="ps-4 sm-text-lg">
                                        <ul class="ps-4 list-circle [&>li]:line-height-8">
                                            <li>工作專案全面使用 TypeScript，定義 API 回傳型別與共用元件的 props。</li>
                                        </ul>
                                    </div>
                                </el-collapse-item>
                                <el-collapse-item name="3" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-xl">Vue 3</div>
                                    </template>
                                    <div class="ps-4 sm-text-lg">
                                        <ul class="ps-4 list-circle [&>li]:line-height-8">
                                            <li>Vue 3 + Pinia + Vite 開發大學校務系統後台與個人攻略網站。</li>
                                        </ul>
                                    </div>
                                </el-collapse-item>
                                <el-collapse-item name="4" class="[&>button]:transition-300 hover:[&>button]:text-sub_1">
                                    <template #title>
                                        <div class="text-lg sm-text-xl">測試</div>
                                    </template>
                                    <div class="ps-4 sm-text-lg">
                                        <ul class="ps-4 list-circle [&>li]:line-height-8">
                                            <li>Vitest 自動化測試，單一專案前端累積上千則測試。</li>
                                        </ul>
                                    </div>
                                </el-collapse-item>

                            </el-collapse>
                        </el-collapse-item>
                    </el-collapse>
                </div>
            </div>
        </div>
        <!-- 波浪特效 -->
        <div class="w-full h-250px relative overflow-hidden bg-deep_slate_green mb--100px">
            <div class="wave"></div>
            <div class="wave_2"></div>
        </div>
    </div>
</template>
