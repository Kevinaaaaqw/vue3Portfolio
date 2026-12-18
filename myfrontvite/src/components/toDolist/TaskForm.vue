<script setup lang="ts">
import DetailDiv from '@/components/toDolist/DetailDiv.vue'
import PostItButton from '@/components/toDolist/PostItButton.vue'
import type { postIt } from './types/type'

defineProps<{ isOpen: boolean, status: 'add' | 'edit' }>()
const model = defineModel<postIt>()
const emit = defineEmits<{ save: [], cancle: [] }>()
</script>
<template>
    <div class="grid transition-[grid-template-rows,visibility] duration-300 ease-in-out motion-reduce:transition-none"
        :style="{ gridTemplateRows: isOpen ? '1fr' : '0fr', visibility: isOpen ? 'visible' : 'hidden' }">
        <!-- 高度 auto 無法做過渡，改用 grid 的 0fr → 1fr；visibility 讓收合時不會被 Tab 鍵或報讀軟體讀到 -->
        <div class="min-h-0 overflow-hidden">
            <DetailDiv v-model="model" />
            <PostItButton v-if="isOpen" :status="status" @cancle="emit('cancle')" @save="emit('save')" />
        </div>
    </div>
</template>
