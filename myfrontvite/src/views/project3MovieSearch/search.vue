<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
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
import { LIMIT_REACHED_TEXT, omdbErrorType } from '@/commonFunction/project3Movie'
import { useMediaQuery } from '@/commonFunction/screenType/useMediaQuery'
import LoadMore from '@/components/project3Movie/LoadMore.vue'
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
const loadMoreState = ref<'idle' | 'loading' | 'error' | 'limit'>('idle')
const limitReached = ref(false)
//畫面上的結果所用的條件；搜尋失敗時輸入的條件會和結果不同，接續載入要用這一份
const shownQuery = ref<MovieSearchData>({ title: '', page: 1 })
//重新搜尋後，還在路上的接續載入就作廢
let loadMoreId = 0
const searchMovieAPI = async () => {
    loading.value = true
    loadMoreId++
    loadMoreState.value = 'idle'
    limitReached.value = false
    const query = { ...beforeSendSearch_API_Data.value }
    try {
        const data = (await movieSearch(query)).data as MovieReturnData
        if (omdbErrorType(data) === 'limit') {
            limitReached.value = true
            return
        }
        returnMovieData.value = data
        shownQuery.value = query
    } catch (error) {
        if (omdbErrorType(error) === 'limit') {
            limitReached.value = true
            return
        }
        console.error(error)
        ElNotification({
            title: '錯誤',
            message: '搜尋失敗，請稍後再試',
            type: 'error',
            duration: 5000,
            position: 'bottom-right',
        });
    } finally {
        //失敗時頁碼與條件要退回畫面上的結果，否則頁碼和內容對不上，換頁也會查到別部電影
        beforeSendSearch_API_Data.value = { ...shownQuery.value }
        loading.value = false
    }
}

const goToPage = (page: number) => {
    beforeSendSearch_API_Data.value.page = page
    searchMovieAPI()
}

//手機捲到底自動載入；手機橫放時寬度會超過 768px，所以另外看高度
const isPhone = useMediaQuery('(max-width: 767.9px), (max-height: 500px) and (pointer: coarse)')
const hasMore = computed(() => (shownQuery.value.page ?? 1) * 10 < Number(returnMovieData.value.totalResults))
const loadMoreStatus = computed(() => {
    if (loading.value) return 'loading'
    return loadMoreState.value === 'idle' && !hasMore.value ? 'done' : loadMoreState.value
})
const loadMore = async () => {
    if (loading.value || loadMoreState.value === 'loading' || !hasMore.value) return
    loadMoreState.value = 'loading'
    const id = ++loadMoreId
    const query = { ...shownQuery.value, page: (shownQuery.value.page ?? 1) + 1 }
    try {
        const data = (await movieSearch(query)).data as MovieReturnData
        if (id !== loadMoreId) return
        if (!data.Search?.length) throw data.Error ? data : new Error('下一頁沒有資料')
        returnMovieData.value = { ...returnMovieData.value, Search: [...returnMovieData.value.Search, ...data.Search] }
        shownQuery.value = query
        loadMoreState.value = 'idle'
    } catch (error) {
        if (id !== loadMoreId) return
        if (omdbErrorType(error) === 'limit') {
            loadMoreState.value = 'limit'
            return
        }
        console.error(error)
        loadMoreState.value = 'error'
    }
}
const emptyText = computed(() => {
    if (!returnMovieData.value.Response) return '輸入英文片名開始搜尋'
    return omdbErrorType(returnMovieData.value) === 'tooMany' ? '結果太多，請輸入更完整的片名' : '查無資料'
})
const backToTop = () => window.scrollTo(0, 0)

//兩種模式的清單內容不同（累積多頁／只有一頁），切換時回到第 1 頁
watch(isPhone, () => {
    if ((shownQuery.value.page ?? 1) === 1) return
    beforeSendSearch_API_Data.value = { ...shownQuery.value, page: 1 }
    searchMovieAPI()
})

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

const toggleCollect = (movie: MovieDetails) => {
    if (!collectedIds.value.has(movie.imdbID)) return handleAddMovie(movie)
    movieStore.removeMovie(movie)
    ElNotification({
        title: '成功',
        message: '已取消收藏',
        type: 'success',
        duration: 5000,
        position: 'bottom-right',
    });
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
                <p v-if="limitReached" role="alert"
                    class="m-0 mb-3 px-4 py-3 rounded bg-white text-deep_slate_green border-0 border-l-4 border-solid border-warning">
                    {{ LIMIT_REACHED_TEXT }}
                </p>
                <template v-if="returnMovieData.Search?.length">
                    <div v-if="isPhone"
                        class="sticky top-0 z-5 h-48px flex items-center justify-between bg-beige_mist text-deep_slate_green">
                        <span>已顯示 {{ returnMovieData.Search.length }} / {{ returnMovieData.totalResults }} 筆</span>
                        <button type="button" class="h-40px px-2 border-none bg-transparent text-base text-1rem cursor-pointer"
                            @click="backToTop">
                            <i class="fa-solid fa-arrow-up me-1" aria-hidden="true"></i>回到頂端
                        </button>
                    </div>
                    <PageBar v-else :page="beforeSendSearch_API_Data.page ?? 1" :total="Number(returnMovieData.totalResults)"
                        :page-size="10" @update:page="goToPage">
                        <span>找到 {{ returnMovieData.totalResults }} 筆結果</span>
                    </PageBar>
                    <div class="grid grid-cols-2 sm-grid-cols-3 md-grid-cols-4 lg-grid-cols-5 gap-3 md-gap-5">
                        <MovieCard v-for="(movie, index) in returnMovieData.Search" :key="`${movie.imdbID}-${index}`"
                            :movie="movie" @view="() => {
                                getMovieDetail(movie)
                                showMovieDetailDialog = true
                            }">
                            <template #action>
                                <button type="button" class="w-40px h-40px p-0 rounded-full border-none cursor-pointer text-lg shadow-md"
                                    :class="collectedIds.has(movie.imdbID) ? 'bg-base text-white' : 'bg-white text-base'"
                                    :aria-label="`${collectedIds.has(movie.imdbID) ? '取消收藏' : '加入收藏'} ${movie.Title}`"
                                    :title="collectedIds.has(movie.imdbID) ? '取消收藏' : '加入收藏'" @click="toggleCollect(movie)">
                                    <i :class="collectedIds.has(movie.imdbID) ? 'fa-solid fa-check' : 'fa-regular fa-heart'"></i>
                                </button>
                            </template>
                        </MovieCard>
                    </div>
                    <LoadMore v-if="isPhone" :status="loadMoreStatus" @load="loadMore" />
                </template>
                <div v-else-if="!loading && !limitReached" class="py-60px text-center text-deep_slate_green">
                    {{ emptyText }}
                </div>
            </div>
            <MovieDetailDialog v-model="showMovieDetailDialog" :movie="movieDetails" />
            <el-backtop class="bg-bg-1 max-md-hidden" :right="50" :bottom="50" />
        </el-config-provider>
    </div>
</template>
