<script setup lang="ts">
import { computed, ref } from 'vue';
import type { postIt } from './types/type';
import { timeStore } from '@/stores/toDoList/timeStore'
import { storeToRefs } from 'pinia'
import { languageStore } from '@/stores/toDoList/languageStore'
import { sendElNotification } from '@/commonFunction/elnotification'
const { lang } = storeToRefs(languageStore())
const { uploadedTime } = timeStore()

const model = defineModel<postIt>()
const textAreaStatus = ref(false)

//檔案上傳時間判斷
const fileTime = computed(() => {
    if (model.value && !model.value.file?.date) return ''
    return (model.value ? uploadedTime(new Date(model.value.file.date)) : '')
})

//檔案上傳
const changeFile = (data: any) => {
    const file = data.target.files[0]
    if (!file) return
    if (file.size > 200000) {
        sendElNotification('error', lang.value.fileTooLarge)
        return
    }
    model.value && (model.value.file = { file, name: file.name, date: new Date() })
}
</script>
<template>
    <div v-if="model" class="p-4 border-0 border-t-1 border-solid border-bg-2 flex flex-col gap-4">
        <!-- 時間選擇 -->
        <div>
            <div class="mb-1.5 font-500">
                <i class="fa-solid fa-calendar-days w-24px text-base"></i>{{ lang.deadLine }}
            </div>
            <!-- 卡片展開動畫會裁掉超出的內容，日曆要放到 body 才看得到完整 -->
            <div class="grid grid-cols-2 gap-3">
                <VueDatePicker :teleport="true" v-model="model.deadLineDate" format="yyyy/MM/dd" hide-input-icon
                    inputClassName="post-border-style" placeholder="yyyy/mm/dd" :enable-time-picker="false" />
                <VueDatePicker :teleport="true" v-model="model.deadLineTime" format="hh:mm" hide-input-icon time-picker
                    inputClassName="post-border-style" placeholder="hh:mm" />
            </div>
        </div>
        <!-- 檔案選擇 -->
        <div>
            <div class="mb-1.5 font-500">
                <i class="fa-regular fa-file w-24px text-base"></i>{{ lang.file }}
            </div>
            <div class="flex flex-wrap items-center gap-3">
                <label
                    class="relative h-40px box-border px-3 flex items-center gap-2 rounded border-1 border-solid border-base text-base cursor-pointer hover:bg-beige_mist focus-within:outline focus-within:outline-2 focus-within:outline-offset-2">
                    <input class="absolute w-0 h-0 opacity-0" type="file" @change="(data: any) => changeFile(data)">
                    <i class="fa-solid fa-plus" aria-hidden="true"></i>{{ lang.selectFile }}
                </label>
                <div v-if="model.file?.name" class="min-w-0">
                    <div class="break-all">{{ model.file.name }}</div>
                    <div class="text-sm text-deep_slate_green">{{ fileTime }}</div>
                </div>
            </div>
        </div>
        <!-- 備註 -->
        <label>
            <div class="mb-1.5 font-500">
                <i class="fa-regular fa-comment-dots w-24px text-base"></i>{{ lang.comment }}
            </div>
            <textarea @dblclick="textAreaStatus = false" @blur="textAreaStatus = true" :readonly="textAreaStatus"
                v-model="model.comment" class="post-border-style block w-full h-96px p-2 resize-none text-1rem"></textarea>
        </label>
    </div>
</template>
<style>
/* 日期欄位的樣式由套件提供，要多一層選擇器才蓋得過 */
.post-border-style,
.dp__input.post-border-style {
    box-sizing: border-box;
    border-radius: 4px;
    border: 1px solid #87929d;
    font-family: inherit;
}

.dp__input.post-border-style {
    height: 40px;
}

.post-border-style:hover,
.post-border-style:focus,
.dp__input.post-border-style:hover {
    outline: none;
    border-color: var(--base);
    box-shadow: 0 0 0 1px var(--base);
}
</style>
