<script setup lang="ts">
import { ref } from 'vue'
import type { MovieDetails } from '@/api/project3Movie'
import { translateMovieType } from '@/commonFunction/project3Movie'

defineProps<{ movie: MovieDetails }>()
defineEmits<{ view: [] }>()

// OMDb 給的海報網址有些已經失效
const failedPoster = ref('')
</script>
<template>
    <div class="relative bg-white rounded-1 shadow-md overflow-hidden">
        <button type="button" :aria-label="`查看 ${movie.Title}`" @click="$emit('view')"
            class="block w-full p-0 border-none bg-slate_green_pale cursor-pointer focus-visible:outline-offset--3">
            <!-- OMDb 沒有海報時回傳字串 N/A -->
            <img v-if="movie.Poster !== 'N/A' && movie.Poster !== failedPoster"
                class="block w-full aspect-[2/3] object-cover" :src="movie.Poster" alt="" @error="failedPoster = movie.Poster">
            <span v-else class="flex items-center justify-center w-full aspect-[2/3] text-1rem text-black">沒有海報</span>
        </button>
        <div class="absolute top-2 right-2">
            <slot name="action" />
        </div>
        <div class="p-3 line-height-normal">
            <h2 class="m-0 text-1rem font-bold">{{ movie.Title }}</h2>
            <div class="text-sm text-deep_slate_green">{{ movie.Year }}・{{ translateMovieType(movie.Type) }}</div>
        </div>
    </div>
</template>
