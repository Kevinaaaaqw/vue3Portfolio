<script setup lang="ts">
import AddPostIt from '@/components/toDolist/AddPostIt.vue'
import EditPostIt from '@/components/toDolist/EditPostIt.vue'
import LanguageSelect from '@/components/toDolist/LanguageSelect.vue'
import TaskLength from '@/components/toDolist/TaskLength.vue'
import type { postIt } from '@/components/toDolist/types/type'
import { isSameGroup, toDoListStore } from '@/stores/toDoList/toDoListStore'
import { storeToRefs } from 'pinia';
import { onMounted, onUnmounted, ref } from 'vue';

const { toDoList, deleteWindowStatus } = storeToRefs(toDoListStore())
const toDoItems = toDoListStore()
toDoItems.closeAll()


const target = ref()
const mouseXPos = ref(0)
const mouseYPos = ref(0)
const pageX = ref(0)
const pageY = ref(0)
const x = ref(0)
const y = ref(0)
const dragIndex = ref(0)
const dropIndex = ref<number | null>(null)

const dragStart = (event: any, index: number, data: postIt) => {
  event.preventDefault()
  if (!deleteWindowStatus.value) {
    toDoItems.setDragIndex(index.toString())
    dragIndex.value = index
    target.value = document.getElementById(`${index}EDit`)
    target.value.style.zIndex = 1
    // 被拖的卡片跟著滑鼠，不擋住下方卡片的 mouseenter 才知道目前拖到哪一張
    target.value.style.pointerEvents = 'none'
    // 半透明才看得到下方的位置提示
    target.value.style.opacity = 0.6
    target.value.classList.add('tasksShadow')
    mouseXPos.value = event.clientX
    mouseYPos.value = event.clientY
    pageX.value = event.pageX
    pageY.value = event.pageY
    document.addEventListener("mousemove", dragover)
  }
}

const dragover = (event: any) => {
  if (target.value) {
    const diffX = event.pageX - pageX.value
    const diffY = event.pageY - pageY.value
    x.value += diffX
    y.value += diffY
    target.value.style.left = `${x.value}px`
    target.value.style.top = `${y.value}px`
    mouseXPos.value = event.clientX
    mouseYPos.value = event.clientY
    pageX.value = event.pageX
    pageY.value = event.pageY
  }

}

const dragend = (event: Event, data?: postIt) => {
  document.removeEventListener("mousemove", dragover)
  if (target.value && !deleteWindowStatus.value) {
    target.value.classList.remove("tasksShadow")
    target.value.style.left = '0px'
    target.value.style.top = '0px'
    target.value.style.zIndex = 0
    target.value.style.pointerEvents = ''
    target.value.style.opacity = ''
    target.value = null
    x.value = 0
    y.value = 0
    if (dropIndex.value !== null) toDoItems.changeItems(dropIndex.value.toString())
    dropIndex.value = null
  }
}

const setDropIndex = (index: number) => {
  if (!target.value || index === dragIndex.value) return
  if (isSameGroup(toDoList.value[dragIndex.value], toDoList.value[index])) dropIndex.value = index
}

onMounted(() => {
  window.addEventListener("mouseup", dragend)
})

onUnmounted(() => {
  window.removeEventListener("mouseup", dragend)
})

</script>
<template>
  <div class="w-310px md-w-620px">
    <div class="mt-2 mb-2">
      <AddPostIt />
    </div>
    <div class="mt-2 mb-2">
      <div v-for=" (it, index) in toDoList" :key="it.id" :id="`${index}EDit`" draggable="true"
        @dragstart="(d) => { dragStart(d, index, it) }" @dragend="(d) => { dragend(d, it) }"
        @mouseenter="() => setDropIndex(index)" @mouseleave="() => { dropIndex = null }" class="pt-5px pb-5px relative">
        <EditPostIt class="relative tasksShadow" :class="{ 'drop-target': dropIndex === index }" :data="it" :index="index" />
      </div>

    </div>
    <div class="flex justify-between">
      <TaskLength task-count-type="taskLeft" />
      <LanguageSelect />
    </div>
  </div>
</template>

<style>
.item {
  width: 100px;
  height: 100px;
  opacity: 0.5;
  touch-action: none;
  user-select: none;
  position: absolute;
  border-radius: 50px;
}

.tasksShadow .tasksShadow {
  box-shadow: 0px 0px 30px black;
  ;
}
</style>
