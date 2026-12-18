<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import {
    type FormRules,
    ElForm,
    ElFormItem,
    ElButton,
    ElSelect,
    ElOption,
    ElBacktop,
    ElNotification,
    ElConfigProvider,
} from 'element-plus'
import { movieApi, type MovieSearchData, type MovieReturnData, type MovieDetails } from '@/api/project3Movie'
import { useMovieStore } from "@/stores/project3Movie/movieList";
import zhTw from 'element-plus/es/locale/lang/zh-tw';
import MovieCard from '@/components/project3Movie/MovieCard.vue'
import MovieDetailDialog from '@/components/project3Movie/MovieDetailDialog.vue'
import PageBar from '@/components/project3Movie/PageBar.vue'

const { movieSearch } = movieApi
const loading = ref(false)

//電影
const searchMovieRef = ref()
const rules = reactive<FormRules>({
    title: [
        { required: true, message: '必須輸入名稱', trigger: 'blur' },
    ],
})
const searchMovieData = ref<MovieSearchData>({
    title: '',
})
const beforeSendSearch_API_Data = ref<MovieSearchData>({
    title: '',
    page: 1
})
const returnMovieData = ref<MovieReturnData>({ Search: [], totalResults: '0', Response: '' })
const searchMovieAPI = async () => {
    loading.value = true
    try {
        const res = await movieSearch({ ...beforeSendSearch_API_Data.value })
        returnMovieData.value = res.data as MovieReturnData
    } catch (error) {
        console.error(error)
        ElNotification({
            title: '錯誤',
            message: '搜尋失敗，請稍後再試',
            type: 'error',
            duration: 5000,
            position: 'bottom-right',
        });
    } finally {
        loading.value = false
    }
}

const goToPage = (page: number) => {
    beforeSendSearch_API_Data.value.page = page
    searchMovieAPI()
}

const getMovieDetail = (data: MovieDetails) => {
    movieDetails.value = { ...data }
}
const showMovieDetailDialog = ref(false)
//詳細狀態
const movieDetails = ref<MovieDetails>({
    Title: '',
    Year: '',
    imdbID: '',
    Type: '',
    Poster: '',
})

const movieStore = useMovieStore()
const collectedIds = computed(() => new Set(movieStore.movieCollection.map((movie) => movie.imdbID)))

const handleAddMovie = (movie: MovieDetails) => {
    const result = movieStore.addMovie(movie)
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
            } else if (result.reason === 'DataAlreadyExists') {
                ElNotification({
                    title: '錯誤',
                    message: '該項目已在清單中',
                    type: 'error',
                    ...notificationConfig,
                });
            }
            break;

        case 'success':
            if (result.message === "AddSuccess") {
                ElNotification({
                    title: '成功',
                    message: '加入清單成功',
                    type: 'success',
                    ...notificationConfig,
                });
            }
            break;
    }

}

const validateAndSearch = () => {
    searchMovieRef.value.validate((valid: boolean) => {
        if (valid) {
            beforeSendSearch_API_Data.value = { ...beforeSendSearch_API_Data.value, ...searchMovieData.value, page: 1 };
            searchMovieData.value.title.trim() && searchMovieAPI();
        }
    });
};
</script>
<template>
    <div class="container pt-5 pb-50px line-height-normal [--el-color-primary:#002366] [--el-color-primary-light-3:#4777a6]">
        <el-config-provider :locale="zhTw">
            <el-form @submit.prevent ref="searchMovieRef" :model="searchMovieData" :rules="rules"
                class="grid grid-cols-2 md-grid-cols-[1fr_150px_150px_auto] gap-x-3">
                <el-form-item class="max-md-col-span-2" prop="title">
                    <el-input v-model="searchMovieData.title" size="large" aria-label="電影名稱" placeholder="英文片名，例如 Toy Story"
                        @keydown.enter="validateAndSearch" />
                </el-form-item>
                <el-form-item prop="type">
                    <!-- 不移到 body，才吃得到這一頁的主色 -->
                    <el-select v-model="searchMovieData.type" size="large" aria-label="類型" placeholder="全部類型" clearable
                        :teleported="false">
                        <el-option :value="'movie'" :label="'電影'" />
                        <el-option :value="'series'" :label="'連續劇'" />
                        <el-option :value="'episode'" :label="'劇集'" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="y">
                    <el-input v-model="searchMovieData.y" size="large" aria-label="發行年份" placeholder="發行年份"
                        @keydown.enter="validateAndSearch" />
                </el-form-item>
                <el-button class="max-md-col-span-2 max-md-mb-4" type="primary" size="large" :loading="loading"
                    @click="validateAndSearch">
                    搜尋電影
                </el-button>
            </el-form>
            <!-- 清單比螢幕高，轉圈放在中間會落在畫面外 -->
            <div v-loading="loading" class="min-h-200px [&_.el-loading-spinner]:!top-150px">
                <template v-if="returnMovieData.Search?.length">
                    <PageBar :page="beforeSendSearch_API_Data.page ?? 1" :total="Number(returnMovieData.totalResults)"
                        :page-size="10" @update:page="goToPage">
                        <span>找到 {{ returnMovieData.totalResults }} 筆結果</span>
                    </PageBar>
                    <div class="grid grid-cols-2 sm-grid-cols-3 md-grid-cols-4 lg-grid-cols-5 gap-3 md-gap-5">
                        <MovieCard v-for="movie in returnMovieData.Search" :key="movie.imdbID"
                            :movie="movie" @view="() => {
                                getMovieDetail(movie)
                                showMovieDetailDialog = true
                            }">
                            <template #action>
                                <button type="button" class="w-40px h-40px p-0 rounded-full border-none cursor-pointer text-lg shadow-md"
                                    :class="collectedIds.has(movie.imdbID) ? 'bg-base text-white' : 'bg-white text-base'"
                                    :aria-label="`${collectedIds.has(movie.imdbID) ? '已收藏' : '加入收藏'} ${movie.Title}`"
                                    :title="collectedIds.has(movie.imdbID) ? '已收藏' : '加入收藏'" @click="handleAddMovie(movie)">
                                    <i :class="collectedIds.has(movie.imdbID) ? 'fa-solid fa-check' : 'fa-regular fa-heart'"></i>
                                </button>
                            </template>
                        </MovieCard>
                    </div>
                </template>
                <div v-else-if="!loading" class="py-60px text-center text-deep_slate_green">
                    {{ returnMovieData.Response ? '查無資料' : '輸入英文片名開始搜尋' }}
                </div>
            </div>
            <MovieDetailDialog v-model="showMovieDetailDialog" :movie="movieDetails" />
            <el-backtop class="bg-bg-1 max-md-hidden" :right="50" :bottom="50" />
        </el-config-provider>
    </div>
</template>
