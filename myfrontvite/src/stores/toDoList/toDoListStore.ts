import { ref } from 'vue'
import { defineStore } from 'pinia'
import { type postIt } from '@/components/toDolist/types/type'
import { createSampleTasks } from './sampleTasks'


//清單固定依重要、一般、已完成排序，只有同一類的任務放下後會留在放的位置
export const isSameGroup = (a?: postIt, b?: postIt) => {
    if (!a || !b) return false
    return a.isImportant === b.isImportant && a.isDone === b.isDone
}

export const toDoListStore = defineStore('toDoList', () => {
    const toDoList = ref<postIt[]>(createSampleTasks()) //任務清單

    const nextId = () => Math.max(0, ...toDoList.value.map((item) => item.id ?? 0)) + 1

    //舊版存在 localStorage 的任務沒有 id，補上後畫面才能辨認是哪一個任務
    const fillMissingIds = () => {
        let id = nextId()
        toDoList.value = toDoList.value.map((item) => item.id === undefined ? { ...item, id: id++ } : item)
    }

    //加入任務
    const addTodolist = (mask: postIt) => {
        toDoList.value.push({ ...mask, id: nextId() })
        sortTodolist()
    }

    //編輯任務
    const editDataList = (data: object, index: number) => {
        toDoList.value[index] = { ...toDoList.value[index], ...data }
    }

    const deleteWindowStatus = ref(false) //是否進入刪除確認狀態

    //刪除任務
    const deleteDataList = (data: postIt) => {
        toDoList.value = toDoList.value.filter((item) => item !== data)
    }

    //任務排序
    const sortTodolist = () => {
        const array = [...toDoList.value]
        array.sort((a: postIt, b: postIt) => {
            if (a.isImportant && !b.isImportant) {
                return -1;
            }
            if (!a.isImportant && b.isImportant) {
                return 1;
            }
            if (a.isDone && !b.isDone) {
                return 1;
            }
            if (!a.isDone && b.isDone) {
                return -1;
            }
            return 0;
        })
        toDoList.value = array
    }

    //清空任務(用不太到)
    const reset = () => {
        toDoList.value = []
    }


    //所有任務收合
    const closeAll = () => {
        toDoList.value = toDoList.value.map((i) => {
            return { ...i, isEdit: false }
        })
    }


    //
    //任務順序交換
    //

    const dragItem = ref<postIt>()

    const dragIndex = ref<string>()

    const setDragIndex = (index: string) => {
        dragIndex.value = index
    }

    const changeItems = (index: string) => {
        const from = parseInt(dragIndex.value as string)
        const to = parseInt(index)
        // 任一邊不存在時交換會把 undefined 寫進清單，並存進 localStorage
        if (!isSameGroup(toDoList.value[from], toDoList.value[to])) return 0
        dragItem.value = toDoList.value[to]
        toDoList.value[to] = toDoList.value[from]
        toDoList.value[from] = dragItem.value
        sortTodolist()
    }

    //
    //任務順序交換
    //
    return { toDoList, deleteWindowStatus, fillMissingIds, addTodolist, sortTodolist, editDataList, deleteDataList, reset, closeAll, setDragIndex, changeItems }
}, { persist: { storage: localStorage, afterRestore: ({ store }) => store.fillMissingIds() } })