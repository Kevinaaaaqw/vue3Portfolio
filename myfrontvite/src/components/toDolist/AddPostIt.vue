<script setup lang="ts">
import EditInput from '@/components/toDolist/editInput.vue'
import TaskForm from '@/components/toDolist/TaskForm.vue'
import { addPostItStore } from '@/stores/toDoList/addPostItStore'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import { languageStore } from '@/stores/toDoList/languageStore'
import Plus from '@/components/icons/plus-solid.svg'
import { storeToRefs } from 'pinia'
const { lang } = storeToRefs(languageStore())

const { addData } = storeToRefs(addPostItStore())

const sendStatus = () => {
    if (addData.value.isDone) {
        addData.value.isImportant = false
    }
}

const open = () => {
    addPostItStore().addData.isEdit = true
}
const cancle = () => {
    addPostItStore().reset()
}

const save = () => {
    if (addData.value.title.trim()) {
        toDoListStore().addTodolist({ ...addData.value, isEdit: false })
        addPostItStore().reset()
    }
}

</script>
<template>
    <button v-if="!addData.isEdit" type="button"
        class="w-full h-56px px-4 flex items-center gap-2.5 bg-white border-2 border-dashed border-steel_blue rounded text-base text-18px font-500 cursor-pointer hover:border-base"
        @click="open">
        <img class="w-18px" :src="Plus" alt="">{{ lang.addTask }}
    </button>
    <div class="bg-white rounded shadow-md">
        <EditInput v-if="addData.isEdit" v-model="addData" :isTitle="false" @sendStatus="sendStatus" />
        <TaskForm v-model="addData" :is-open="addData.isEdit" status="add" @cancle="cancle" @save="save" />
    </div>
</template>
