<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { languageStore } from '@/stores/toDoList/languageStore'
import { computed } from 'vue';
const { lang } = storeToRefs(languageStore())
const props = defineProps<{ status: 'edit' | 'add' | 'delete' }>()
const emit = defineEmits(['save', 'cancle'])
const textWord = computed(() => ({ add: lang.value.addTask, edit: lang.value.save, delete: lang.value.yes })[props.status])
</script>
<template>
    <div class="flex justify-end gap-3 px-4 pb-4 [&>button]:h-44px [&>button]:px-6 [&>button]:text-1rem [&>button]:rounded [&>button]:cursor-pointer max-sm-[&>button]:flex-1">
        <button type="button" class="bg-white text-base border-1 border-solid border-base" @click="emit('cancle')">
            {{ lang.cancel }}
        </button>
        <button type="button" class="text-white border-none" :class="props.status === 'delete' ? 'bg-danger' : 'bg-base'"
            @click="emit('save')">
            {{ textWord }}
        </button>
    </div>
</template>
