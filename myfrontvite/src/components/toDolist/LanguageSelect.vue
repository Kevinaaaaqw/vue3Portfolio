<script setup lang="ts">
import { languageStore } from '@/stores/toDoList/languageStore'
import { storeToRefs } from 'pinia'

const language = languageStore()

const { lang } = storeToRefs(languageStore())

</script>
<template>
    <select v-model="lang" class="h-36px px-2 bg-white border-1 border-solid border-slate_green_pale rounded text-15px cursor-pointer">
        <option v-for="(i, index) in language.allLang" :key="index" :value="i">{{ i.language }}</option>
    </select>
</template>