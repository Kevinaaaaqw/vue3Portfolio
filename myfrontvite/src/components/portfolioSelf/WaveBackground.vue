<script setup lang="ts">
// 波形左右兩半相同，平移一半寬度就能無縫循環
const shortWave = 'M0 40Q100 0 200 40T400 40T600 40T800 40T1000 40T1200 40T1400 40T1600 40V100H0Z'
const longWave = 'M0 40Q200 0 400 40T800 40T1200 40T1600 40V100H0Z'
const waves = [
    { path: shortWave, height: 210, opacity: 0.2, animation: '40s' },
    { path: longWave, height: 165, opacity: 0.25, animation: '30s reverse' },
    { path: shortWave, height: 115, opacity: 0.35, animation: '22s' }
]
</script>
<template>
    <!-- 固定在畫面底部當背景，父層要加 isolate 才不會被父層的背景色蓋住；顏色偏淡是因為黑色標題捲動時會經過它上面 -->
    <div class="fixed bottom-0 left-0 z--1 w-full h-210px overflow-hidden pointer-events-none" aria-hidden="true">
        <svg v-for="(wave, index) in waves" :key="index"
            class="wave absolute bottom-0 left-0 w-400% md-w-200% text-deep_slate_green"
            :style="{ height: `${wave.height}px`, animation: `wave-move linear infinite ${wave.animation}` }"
            viewBox="0 0 1600 100" preserveAspectRatio="none">
            <path :d="wave.path" :fill-opacity="wave.opacity" fill="currentColor" />
        </svg>
    </div>
</template>
<style>
@keyframes wave-move {
    to {
        transform: translateX(-50%);
    }
}

@media (prefers-reduced-motion: reduce) {
    .wave {
        animation: none !important;
    }
}
</style>
