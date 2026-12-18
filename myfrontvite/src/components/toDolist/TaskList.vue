<script setup lang="ts">
import EditPostIt from '@/components/toDolist/EditPostIt.vue'
import { isSameGroup, toDoListStore } from '@/stores/toDoList/toDoListStore'
import { storeToRefs } from 'pinia';
import { type postIt } from '@/components/toDolist/types/type'
import draggable from 'vuedraggable';

const props = defineProps<{ isShown?: (task: postIt) => boolean }>()

const { toDoList, deleteWindowStatus } = storeToRefs(toDoListStore())
const toDoItems = toDoListStore()

// 這個狀態會存進 localStorage：確認窗開著時重新整理，窗已經不在，狀態卻還是 true，會一直不能拖曳
deleteWindowStatus.value = false

const canDrop = ({ draggedContext, relatedContext }: any) =>
    isSameGroup(draggedContext.element, relatedContext.element)

</script>
<template>
    <!-- 觸控要長按才拖曳，直接滑動才能捲動頁面；容許 5px 的手指晃動，否則很難按住。
         輸入框排除在外，才能在裡面選取文字 -->
    <draggable v-model="toDoList" item-key="id" ghost-class="drop-placeholder" chosen-class="drag-ready" :move="canDrop"
        :disabled="deleteWindowStatus" :delay="300" :delay-on-touch-only="true" :touch-start-threshold="5"
        filter="input, textarea" :prevent-on-filter="false" @change="() => toDoItems.sortTodolist()">
        <template #item="{ element, index }">
            <EditPostIt :class="[{ hidden: props.isShown && !props.isShown(element) }, 'mt-3 mb-3']" :data="element"
                :index="index" />
        </template>
    </draggable>
</template>
