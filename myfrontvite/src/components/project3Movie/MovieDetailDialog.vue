<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElDescriptions, ElDescriptionsItem, ElDialog } from 'element-plus'
import type { MovieDetails } from '@/api/project3Movie'
import { translateMovieType } from '@/commonFunction/project3Movie'

defineProps<{ movie: MovieDetails }>()
const visible = defineModel<boolean>({ required: true })
const failedPoster = ref('')
</script>
<template>
    <el-dialog v-model="visible" title="詳細資料" width="min(640px, 92vw)" align-center>
        <div class="flex flex-col sm-flex-row gap-6">
            <img v-if="movie.Poster && movie.Poster !== 'N/A' && movie.Poster !== failedPoster"
                class="block w-200px sm-w-260px max-sm-mx-auto shrink-0 object-contain" :src="movie.Poster" alt="電影圖片"
                @error="failedPoster = movie.Poster">
            <el-descriptions :column="1">
                <el-descriptions-item label="電影名稱：">{{ movie.Title }}</el-descriptions-item>
                <el-descriptions-item label="發行年份：">{{ movie.Year }}</el-descriptions-item>
                <el-descriptions-item label="類型：">{{ translateMovieType(movie.Type) }}</el-descriptions-item>
                <el-descriptions-item label="imdbID：">{{ movie.imdbID }}</el-descriptions-item>
            </el-descriptions>
        </div>
        <template #footer>
            <el-button @click="visible = false">離開</el-button>
        </template>
    </el-dialog>
</template>
