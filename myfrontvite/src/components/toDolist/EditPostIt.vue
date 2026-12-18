<script setup lang="ts">
import EditInput from '@/components/toDolist/editInput.vue'
import TaskForm from '@/components/toDolist/TaskForm.vue'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import { ref, watch } from 'vue';
import type { postIt } from './types/type'

const { editDataList, deleteDataList } = toDoListStore()
const props = defineProps<{ data: postIt, index: number }>()
const editData = ref<postIt>({
    ...props.data
})

// 只看任務本身：重新排序只會改變 index，不該蓋掉編輯中的內容
watch(() => props.data, () => {
    editData.value = { ...props.data }
})

const sendStatus = () => {
    if (editData.value.isDone) {
        editData.value.isImportant = false
    }
    // 寫回清單會重新排序並用清單內容蓋掉 editData，未儲存的文字會遺失，所以編輯中等儲存時再一起寫入
    if (editData.value.isEdit) return
    editDataList({ isDone: editData.value.isDone, isImportant: editData.value.isImportant, isEdit: editData.value.isEdit }, props.index)
    toDoListStore().sortTodolist()
}

const cancle = () => {
    editDataList({ isEdit: false }, props.index)
    editData.value = { ...props.data }
}

const save = () => {
    if (!editData.value.title.trim()) return
    editDataList({ ...editData.value, isEdit: false }, props.index)
    editData.value = { ...props.data }
    toDoListStore().sortTodolist()
}

</script>
<template>
    <div tabindex="0" class="editPostIt-show relative bg-white rounded shadow-md"
        :class="{ 'border-0 border-l-5 border-solid border-warning': editData.isImportant }">
        <div
            class="absolute left-0.5 top-32px translate-y--50% hidden editPostIt-show text-18px text-slate_green_pale">
            <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
        <EditInput v-model="editData" :isTitle="!editData?.isEdit" @sendStatus="sendStatus"
            @do-delete="() => { deleteDataList(props.data) }" />
        <TaskForm v-model="editData" :is-open="editData.isEdit" status="edit" @cancle="cancle" @save="save" />
    </div>
</template>
<style>
.editPostIt-show:hover .editPostIt-show {
    display: block;
}

/* 長按成功，可以開始拖曳。滑鼠一按下就會有這個 class，限定觸控才不會點一下就閃框 */
@media (pointer: coarse) {
    .drag-ready {
        outline: 3px solid var(--base);
    }
}

/* 拖曳中：放開會放在這個位置 */
.drop-placeholder {
    outline: 2px dashed var(--base) !important;
}

.drop-placeholder {
    background: transparent !important;
}

.drop-placeholder>* {
    visibility: hidden;
}
</style>