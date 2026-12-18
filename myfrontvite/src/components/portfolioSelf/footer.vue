<script setup lang="ts">
const year = new Date().getFullYear()

// short 是手機版圖示下方的短標籤
const contacts = [
    { icon: 'fa-solid fa-phone', text: '0983-676-839', short: '電話', href: 'tel:0983676839' },
    { icon: 'fa-solid fa-envelope', text: 'kevin19960908@gmail.com', short: 'Email', href: 'mailto:kevin19960908@gmail.com' },
    { icon: 'fa-brands fa-linkedin', text: 'LinkedIn', short: 'LinkedIn', href: 'https://www.linkedin.com/in/凱群-黃-8ba411304', newTab: true },
    { icon: 'fa-brands fa-github', text: 'GitHub', short: 'GitHub', href: 'https://github.com/Kevinaaaaqw', newTab: true },
]
</script>
<template>
    <footer
        class="relative w-full bg-beige_mist box-border px-2 py-2 md-px-4 md-py-0 md-min-h-44px flex flex-col-reverse md-flex-row items-center md-justify-between gap-1">
        <div class="text-size-[12px] md-text-size-[16px]">© {{ year }} 黃凱群</div>
        <div class="flex w-full md-w-auto justify-around md-gap-5">
            <a v-for="contact in contacts" :key="contact.href" :href="contact.href"
                :target="contact.newTab ? '_blank' : undefined" :rel="contact.newTab ? 'noopener' : undefined"
                class="flex flex-col md-flex-row items-center justify-center gap-1 md-gap-1.5 min-w-60px min-h-44px text-sub_1 hover:underline">
                <i :class="contact.icon" class="text-size-[20px] md-text-size-[16px]"></i>
                <span class="max-md-hidden">{{ contact.text }}</span>
                <span class="md-hidden text-size-[12px]">{{ contact.short }}</span>
            </a>
        </div>
    </footer>
</template>
