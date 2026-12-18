<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMovieStore } from "@/stores/project3Movie/movieList";
import zhTw from 'element-plus/es/locale/lang/zh-tw';
import type { MovieDetails } from '@/api/project3Movie'
import MovieCard from '@/components/project3Movie/MovieCard.vue'
import MovieDetailDialog from '@/components/project3Movie/MovieDetailDialog.vue'
import PageBar from '@/components/project3Movie/PageBar.vue'
import {
    ElButton,
    ElDialog,
    ElNotification,
    ElConfigProvider,
} from 'element-plus'

const { getMovieList, removeMovie } = useMovieStore()

const movieCollection = ref(getMovieList())
const nowMoviePageData = computed(() => {
    return movieCollection.value.slice(
        pageSize.value * (currentPage.value - 1),
        pageSize.value * currentPage.value
    )
})
const currentPage = ref(1)
const pageSize = ref(10)
const totalPage = computed(() => {
    return movieCollection.value.length
})
const showMovieDetailDialog = ref(false)
const getMovieDetail = (data: MovieDetails) => {
    movieDetails.value = { ...data }
}
//詳細狀態
const movieDetails = ref<MovieDetails>({
    Title: '',
    Year: '',
    imdbID: '',
    Type: '',
    Poster: '',
})
const showDeleteDialog = ref(false)
const deleteMovie = (movie: MovieDetails) => {
    const result = removeMovie(movie)
    const notificationConfig = {
        duration: 5000,
        position: 'bottom-right' as const,
    };
    switch (result.status) {
        case 'failure':
            if (result.reason === 'NoDataProvided') {
                ElNotification({
                    title: '錯誤',
                    message: '沒有添加檔案',
                    type: 'error',
                    ...notificationConfig,
                });
            } else if (result.reason === 'MovieNotFound') {
                ElNotification({
                    title: '錯誤',
                    message: '該項目沒有在清單中',
                    type: 'error',
                    ...notificationConfig,
                });
            }
            break;

        case 'success':
            if (result.message === 'MovieRemovedSuccessfully') {
                ElNotification({
                    title: '成功',
                    message: '刪除項目成功',
                    type: 'success',
                    ...notificationConfig,
                });
                movieCollection.value = getMovieList()
                showDeleteDialog.value = false
            }
            break;
    }
}
</script>
<template>
    <div class="container pt-5 pb-50px line-height-normal [--el-color-primary:#002366] [--el-color-primary-light-3:#4777a6]">
        <el-config-provider :locale="zhTw">
            <div v-if="totalPage">
                <PageBar v-model:page="currentPage" :total="totalPage" :page-size="pageSize">
                    <select v-model="pageSize" aria-label="每頁筆數"
                        class="h-32px px-2 rounded border-1 border-solid border-slate_green_pale bg-white text-1rem">
                        <option v-for="size in [5, 10, 20, 30, 40, 50]" :key="size" :value="size">每頁 {{ size }} 部</option>
                    </select>
                </PageBar>
                <div class="grid grid-cols-2 sm-grid-cols-3 md-grid-cols-4 lg-grid-cols-5 gap-3 md-gap-5">
                    <MovieCard v-for="movie in nowMoviePageData" :key="movie.imdbID" :movie="movie" @view="() => {
                        getMovieDetail(movie)
                        showMovieDetailDialog = true
                    }">
                        <template #action>
                            <button type="button" class="w-40px h-40px p-0 rounded-full border-none cursor-pointer text-lg shadow-md bg-white text-danger" :aria-label="`刪除收藏 ${movie.Title}`"
                                title="刪除收藏" @click="() => {
                                    getMovieDetail(movie)
                                    showDeleteDialog = true
                                }">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </template>
                    </MovieCard>
                </div>
            </div>
            <div v-else class="py-60px text-center text-deep_slate_green">查無資料</div>
            <MovieDetailDialog v-model="showMovieDetailDialog" :movie="movieDetails" />
            <el-dialog v-model="showDeleteDialog" align-center width="min(480px, 92vw)" :close-on-click-modal="false"
                :close-on-press-escape="false" :show-close="false">
                <template #header>
                    <h3 class="text-2xl font-bold">
                        刪除收藏
                    </h3>
                </template>
                <div class="text-xl">
                    確定要刪除收藏?
                </div>
                <template #footer>
                    <el-button type="" @click="() => {
                        showDeleteDialog = false
                    }
                        ">
                        取消
                    </el-button>
                    <el-button :type="'danger'" @click="() => {
                        deleteMovie(movieDetails)
                    }
                        ">
                        確定
                    </el-button>
                </template>
            </el-dialog>
        </el-config-provider>
    </div>

</template>