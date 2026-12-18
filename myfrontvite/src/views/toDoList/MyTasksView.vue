<script setup lang="ts">
import AddPostIt from '@/components/toDolist/AddPostIt.vue'
import LanguageSelect from '@/components/toDolist/LanguageSelect.vue'
import TaskLength from '@/components/toDolist/TaskLength.vue'
import TaskList from '@/components/toDolist/TaskList.vue'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'

toDoListStore().closeAll()

</script>
<template>
    <div class="w-[min(720px,calc(100%-16px))] py-4">
        <div>
            <AddPostIt />
        </div>
        <div>
            <TaskList />
        </div>
        <div class="mt-4 flex items-center justify-between">
            <TaskLength task-count-type="taskLeft" />
            <LanguageSelect />
        </div>
    </div>
</template>
