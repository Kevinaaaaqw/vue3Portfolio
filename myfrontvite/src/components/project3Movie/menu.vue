<script lang="ts" setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMenu, ElMenuItem } from 'element-plus'
import { useMovieStore } from '@/stores/project3Movie/movieList'

const { currentRoute, push } = useRouter()
const menuActive = computed(() => currentRoute.value.name?.toString() ?? '')
const handleSelect = (key: string) => {
    push({ name: key });
}

const movieStore = useMovieStore()
</script>
<template>
    <el-menu :default-active="menuActive" mode="horizontal" :ellipsis="false" background-color="#002366"
        text-color="#ECF0F1" active-text-color="#FFFFFF" @select="handleSelect">
        <el-menu-item index="project3Search">
            搜尋
        </el-menu-item>
        <el-menu-item index="project3List">
            收藏清單<span v-if="movieStore.movieCollection.length" class="ms-1">{{ movieStore.movieCollection.length }}</span>
        </el-menu-item>
        <el-menu-item class="!ms-auto" index="homeProjects">
            ← 回作品集
        </el-menu-item>
    </el-menu>
</template>
