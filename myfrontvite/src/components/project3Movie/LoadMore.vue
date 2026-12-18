<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { LIMIT_REACHED_TEXT } from '@/commonFunction/project3Movie'

const props = defineProps<{ status: 'idle' | 'loading' | 'error' | 'limit' | 'done' }>()
const emit = defineEmits<{ load: [] }>()

const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

const observe = () => {
    observer?.disconnect()
    if (root.value && props.status === 'idle') observer?.observe(root.value)
}

onMounted(() => {
    // 快捲到底時就先載入，減少等待
    observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) emit('load')
    }, { rootMargin: '400px' })
    observe()
})
// 載入完若仍停在底部，observer 不會再次通知，要重新觀察才會接著載入
watch(() => props.status, observe, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
    <div ref="root" class="min-h-60px flex items-center justify-center gap-3 text-deep_slate_green" role="status">
        <template v-if="status === 'loading'">
            <i class="fa-solid fa-spinner animate-spin" aria-hidden="true"></i>載入中
        </template>
        <template v-else-if="status === 'error'">
            載入失敗
            <button type="button" class="h-40px px-4 rounded border-none bg-base text-white text-1rem cursor-pointer"
                @click="emit('load')">重試</button>
        </template>
        <template v-else-if="status === 'limit'">{{ LIMIT_REACHED_TEXT }}</template>
        <template v-else-if="status === 'done'">沒有更多了</template>
    </div>
</template>
