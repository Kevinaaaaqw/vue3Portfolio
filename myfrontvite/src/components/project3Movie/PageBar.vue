<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ total: number; pageSize: number }>()
const page = defineModel<number>('page', { required: true })

const bar = ref<HTMLElement>()
const pageCount = computed(() => Math.max(1, Math.ceil((props.total || 0) / props.pageSize)))

const goTo = (target: number) => {
    if (target < 1 || target > pageCount.value || target === page.value) return
    page.value = target
    // 已經捲過清單開頭才往回捲，否則畫面會無故往下跳
    const list = bar.value?.parentElement
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView()
}

// 刪除收藏或改每頁筆數後，目前頁可能已經不存在
watch(pageCount, (count) => {
    if (page.value > count) page.value = count
})

const buttonClass = 'w-40px h-40px p-0 border-none rounded bg-transparent text-base text-lg cursor-pointer disabled:text-slate_green_pale disabled:cursor-default'
</script>
<template>
    <div ref="bar" class="sticky top-0 z-5 h-48px flex items-center justify-between bg-beige_mist text-deep_slate_green">
        <slot />
        <div class="flex items-center">
            <button type="button" :class="buttonClass" aria-label="上一頁" :disabled="page <= 1" @click="goTo(page - 1)">
                <i class="fa-solid fa-chevron-left"></i>
            </button>
            <select class="h-32px px-2 rounded border-1 border-solid border-slate_green_pale bg-white text-1rem" aria-label="頁碼"
                :value="page" @change="goTo(Number(($event.target as HTMLSelectElement).value))">
                <option v-for="number in pageCount" :key="number" :value="number">{{ number }} / {{ pageCount }}</option>
            </select>
            <button type="button" :class="buttonClass" aria-label="下一頁" :disabled="page >= pageCount" @click="goTo(page + 1)">
                <i class="fa-solid fa-chevron-right"></i>
            </button>
        </div>
    </div>
</template>
