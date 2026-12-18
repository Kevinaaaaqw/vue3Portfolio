<script setup lang="ts">
import { ref, inject, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import MenuItem from "@/components/menu-item.vue";
import SubMenu from "@/components/sub-menu.vue";
import HorizontalMenu from "@/components/horizontalMenu.vue";
import Menu from "@/components/menu.vue";

</script>
<template>
    <Menu class="p-1 sm-p-10px">
        <template #logo>
            <div class="h-50px mx-3 flex items-center gap-1.5 sm-gap-2.5 text-base whitespace-nowrap">
                <img class="h-28px w-28px sm-h-40px sm-w-40px" src="/logo.svg" alt="">
                <div>
                    <div class="font-bold text-size-[16px] sm-text-size-[20px] tracking-wider line-height-tight">KEVIN</div>
                    <div class="max-sm-hidden text-size-[13px] text-deep_slate_green line-height-tight">前端工程師</div>
                </div>
            </div>
        </template>
        <MenuItem>
        <router-link class="py-1 border-0 border-b-2 border-solid border-transparent" active-class="!border-base text-base" :to="{ name: 'homePortfolioSelf' }">
            首頁
        </router-link>
        </MenuItem>
        <MenuItem>
        <router-link class="py-1 border-0 border-b-2 border-solid border-transparent" active-class="!border-base text-base" :to="{ name: 'homePortfolioWorkExperience' }">
            工作經歷
        </router-link>
        </MenuItem>
        <MenuItem>
        <router-link class="py-1 border-0 border-b-2 border-solid border-transparent" active-class="!border-base text-base" :to="{ name: 'homeProjects' }">
            作品集
        </router-link>
        </MenuItem>
    </Menu>
</template>
