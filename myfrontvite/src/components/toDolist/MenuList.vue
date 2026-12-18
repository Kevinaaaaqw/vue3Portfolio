<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { languageStore } from '@/stores/toDoList/languageStore'
const { lang } = storeToRefs(languageStore())
</script>
<template>
    <nav class="h-60px box-border flex sm-px-2 bg-base text-beige_mist whitespace-nowrap">
        <RouterLink v-for="tab in [
            { name: 'toDoListMyTasks', label: lang.myTask },
            { name: 'toDoListInProgress', label: lang.inProgress },
            { name: 'toDoListCompleted', label: lang.completed },
        ]" :key="tab.name" :to="{ name: tab.name }"
            class="px-2.5 sm-px-5 flex items-center text-15px sm-text-1rem border-0 border-b-3 border-solid border-transparent hover:bg-white/10"
            active-class="!border-white text-white font-bold">
            {{ tab.label }}
        </RouterLink>
        <!-- 手機放不下整句（英文更長），只留箭頭 -->
        <RouterLink class="ms-auto min-w-40px sm-px-5 flex items-center justify-center hover:bg-white/10"
            :to="{ name: 'homeProjects' }" :aria-label="lang.backToProjects">
            <span class="sm-hidden text-20px">←</span>
            <span class="max-sm-hidden">{{ lang.backToProjects }}</span>
        </RouterLink>
    </nav>
</template>
