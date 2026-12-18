<script setup lang="ts">
import LanguageSelect from '@/components/toDolist/LanguageSelect.vue'
import TaskLength from '@/components/toDolist/TaskLength.vue'
import TaskList from '@/components/toDolist/TaskList.vue'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'

toDoListStore().closeAll()

</script>
<template>
    <div class="w-310px md-w-620px">
        <div class="mt-2 mb-2">
            <TaskList :is-shown="(task) => task.isDone" />
        </div>
        <div class="flex justify-between">
            <TaskLength task-count-type="taskCompleted" />
            <LanguageSelect />
        </div>
    </div>
</template>
