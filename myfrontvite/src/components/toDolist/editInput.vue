<script setup lang="ts">
import starSolid from '@/components/icons/star-solid.svg'
import starRegular from '@/components/icons/star-regular.svg'
import ChexkBox from '@/components/toDolist/CheckBox.vue'
import solidPen from '@/components/icons/solid-pen.vue'
import solidPenEdit from '@/components/icons/solid-pen-edit.vue'
import PostItButton from '@/components/toDolist/PostItButton.vue'
import { type editInput, type postIt } from '@/components/toDolist/types/type'
import { storeToRefs } from 'pinia'
import { languageStore } from '@/stores/toDoList/languageStore'
import { toDoListStore } from '@/stores/toDoList/toDoListStore'
import { computed, ref } from 'vue'

const { lang } = storeToRefs(languageStore())
const { deleteWindowStatus } = storeToRefs(toDoListStore())
const props = defineProps<editInput>()
const model = defineModel<postIt>()
const emit = defineEmits(['sendStatus', 'doDelete'])

//切換是否為重要Mask
const handelisImportant = () => {
    if (model.value) (model.value.isImportant = !model.value.isImportant, emit('sendStatus'))
}

//點擊編輯鈕展開
const turnIsEdit = () => {
    if (model.value) (model.value.isEdit = true)
}

//時間
const time = computed(() => {
    if (model.value?.deadLineDate) {
        let t = new Date(model.value?.deadLineDate)
        if (t.getFullYear() !== new Date().getFullYear()) {
            return `${t.getFullYear()}/${t.getMonth() + 1}/${t.getDate()}`
        }
        return `${t.getMonth() + 1}/${t.getDate()}`
    }
    return ''
})

//控制刪除確認窗
const deleteWindow = ref(false)

</script>
<template>
    <div class="min-h-64px box-border flex items-center gap-2 py-2 pe-2" :class="model?.isImportant ? 'ps-11px' : 'ps-4'">
        <ChexkBox v-if="model" v-model="model.isDone" class="h-40px" size="md" @change="() => emit('sendStatus')" />
        <input v-if="model && !props.isTitle" type="text" v-model="model.title"
            :class="{ 'decoration-line-through': model?.isDone }"
            class="post-border-style flex-1 min-w-0 h-40px px-2 text-18px font-500" :placeholder="lang.typeSomethingHere"
            :aria-label="lang.title" />
        <div v-else class="flex-1 min-w-0">
            <div class="text-18px font-500 truncate" :class="{ 'line-through text-deep_slate_green': model?.isDone }"
                :title="model?.title">
                {{ model?.title }}
            </div>
            <div class="task-meta flex gap-3 text-sm text-deep_slate_green">
                <div v-if="model?.deadLineDate" class="whitespace-nowrap">
                    <i class="fa-solid fa-calendar-days"></i>
                    {{ time }}
                </div>
                <div v-if="model?.file.file" class="truncate">
                    <i class="fa-regular fa-file"></i>
                    {{ model.file.name }}
                </div>
                <i v-if="model?.comment" class="fa-regular fa-comment-dots line-height-inherit"></i>
            </div>
        </div>
        <!-- 圖示狀態 -->
        <div
            class="flex [&>button]:w-40px [&>button]:h-40px [&>button]:p-0 [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:border-none [&>button]:rounded-full [&>button]:bg-transparent [&>button]:text-18px [&>button]:text-deep_slate_green [&>button]:cursor-pointer hover:[&>button]:bg-beige_mist">
            <button type="button" :aria-label="lang.important" :title="lang.important" :aria-pressed="!!model?.isImportant"
                @click="handelisImportant">
                <img class="w-20px" :src="model?.isImportant ? starSolid : starRegular" alt="">
            </button>
            <button type="button" :aria-label="lang.edit" :title="lang.edit" :aria-expanded="!!model?.isEdit"
                @click="turnIsEdit">
                <solidPen v-if="model && model.isEdit" />
                <solidPenEdit v-else />
            </button>
            <button type="button" class="hover:!text-danger" :aria-label="lang.delete" :title="lang.delete"
                @click="() => { deleteWindow = true; deleteWindowStatus = true }">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    </div>

    <div v-if="deleteWindow" class="z-2 fixed inset-0 bg-black/40 flex justify-center items-center">
        <div class="w-[min(400px,92vw)] bg-white rounded" role="dialog" aria-modal="true" :aria-label="lang.isSureDelete">
            <div class="px-4 py-10 text-center text-18px font-500">
                {{ lang.isSureDelete }}
            </div>
            <PostItButton :onCancle="() => { deleteWindow = false; deleteWindowStatus = false }"
                :onSave="() => { deleteWindow = false; deleteWindowStatus = false; emit('doDelete'); }"
                :status="'delete'" />
        </div>
    </div>
</template>
