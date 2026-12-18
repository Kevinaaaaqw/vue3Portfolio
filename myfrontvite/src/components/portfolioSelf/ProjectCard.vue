<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
    title: string
    subtitle: string
    href: string
    image: string
    /** 圖片不是網站截圖（例如 logo）時完整顯示，不裁切 */
    fullImage?: boolean
    tags: string[]
    highlights: string[]
    details: { title: string; items: { name: string; text?: string[] }[] }[]
}>()

const isOpen = ref(false)
</script>
<template>
    <div
        class="grid md-grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md-grid-rows-[auto_1fr] gap-x-50px bg-beige_mist w-full shadow-xl box-border rounded-1 line-height-normal">
        <a :href="href" target="_blank" class="w-full h-fit md-mt-8 button_bg_slide line-height-none">
            <div class="border-s-10 border-solid border-steel_blue h-fit text-2xl px-4 py-2">
                <div class="font-bold">{{ title }}</div>
                <div class="font-bold text-lg text-black">{{ subtitle }}</div>
            </div>
        </a>
        <a :href="href" target="_blank"
            class="group block p-6 box-border w-full h-fit md-col-start-2 md-row-start-1 md-row-span-2">
            <img class="box-border border-1 border-solid border-bg-2 block w-full aspect-[16/10]" :class="fullImage ? 'object-contain' : 'object-cover object-top'"
                :src="image" alt="">
            <div class="btn mt-4 text-center bg-base text-white group-hover:bg-deep_slate_green">
                前往網站<i class="fa-solid fa-arrow-up-right-from-square ms-2 text-sm"></i>
            </div>
        </a>
        <div class="px-6 pb-4 md-pt-4 flex flex-col items-start gap-4">
            <div>
                <slot />
            </div>
            <div class="flex flex-wrap gap-2">
                <span v-for="tag in tags" :key="tag"
                    class="border-1 border-solid border-steel_blue text-sub_1 text-sm rounded px-2 py-0.5">{{ tag }}</span>
            </div>
            <ul class="ps-5 list-disc [&>li]:mb-1">
                <li v-for="highlight in highlights" :key="highlight">{{ highlight }}</li>
            </ul>
            <button type="button" :aria-expanded="isOpen" @click="isOpen = !isOpen"
                class="bg-transparent border-none px-0 py-2 text-1rem text-sub_1 cursor-pointer hover:underline">
                {{ isOpen ? '收合詳細說明' : '展開詳細說明' }}
                <i class="fa-solid fa-chevron-down ms-1 text-sm transition-transform duration-300 motion-reduce:transition-none"
                    :class="{ 'rotate-180': isOpen }"></i>
            </button>
        </div>
        <!-- 高度 auto 無法做過渡，改用 grid 的 0fr → 1fr；visibility 讓收合時不會被 Tab 鍵或報讀軟體讀到 -->
        <div class="md-col-span-2 grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out motion-reduce:transition-none"
            :style="{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0, visibility: isOpen ? 'visible' : 'hidden' }">
            <div class="min-h-0 overflow-hidden">
                <div class="mx-6 mb-6 pt-6 border-0 border-t-1 border-solid border-slate_green_pale">
                    <div v-for="detail in details" :key="detail.title" class="[&:not(:last-child)]:mb-6">
                        <div class="font-bold text-lg text-sub_1 mb-3">{{ detail.title }}</div>
                        <div class="grid md-grid-cols-2 gap-x-50px gap-y-4">
                            <div v-for="item in detail.items" :key="item.name">
                                <div class="font-bold">{{ item.name }}</div>
                                <div v-for="line in item.text" :key="line">{{ line }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
