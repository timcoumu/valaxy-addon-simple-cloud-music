<script lang="ts" setup>
import { computed, onMounted,onUnmounted, ref } from 'vue'
import { useAddonConfig } from 'valaxy'
import { SIZE, TYPE, type SimpleCloudMusicOptions } from './types'

const addon = useAddonConfig<SimpleCloudMusicOptions>('valaxy-addon-simple-cloud-music')

const screenWidth = ref(0)
const updateWidth = () => {
  screenWidth.value = window.innerWidth
}
const id = computed(() => addon.value?.options?.id)
const type = computed(() => {
  const k = addon.value?.options?.type
  return (k && TYPE[k]) ?? TYPE.song
})
const width = computed(() => screenWidth.value / 2)
const height = computed(() => {
  const k = addon.value?.options?.size
  return ((k && SIZE[k]) ?? SIZE.small)+10
})

const src = computed(
  () => `https://music.163.com/outchain/player?type=${type.value}&id=${id.value}&auto=0&height=${height.value-10}`,
)


const collapsed = ref(true)
const toggle = () => (collapsed.value = !collapsed.value)

const wrapWidth = computed(() => {
  const w = width.value
  return `${w-20}px`
})
onMounted(()=>{
  updateWidth()
  window.addEventListener('resize', updateWidth)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateWidth)
})
</script>

<template>
  <div class="cloud-music" :class="{ 'is-collapsed': collapsed }">
    <div class="player-wrap" :style="{ width: collapsed ? '0px' : (wrapWidth) }">
      <iframe
        frameborder="no"
        :width="width"
        :height="height"
        :src="src"
        title="网易云音乐播放器"
        loading="lazy"
      ></iframe>
    </div>
    <button
      class="toggle"
      type="button"
      :title="collapsed ? '展开播放器' : '收起播放器'"
      @click="toggle"
    >
      {{ collapsed ? '▶' : '◀' }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.cloud-music {
  position: fixed;
  left: 0;
  bottom: 20px;
  z-index: 50;
  display: flex;
  align-items: stretch;
  line-height: 1;
}

.player-wrap {
  display: flex;
  align-items: center;          /* iframe 垂直居中 */
  overflow: hidden;
  border-radius: 8px 0 0 8px;
  transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: width;

  iframe {
    display: block;
    flex-shrink: 0;             /* 防止 flex 压缩 iframe 宽度 */
    margin-top: -10px;
    margin-left: -10px;
    padding: 0;
    border: 0;
    transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    will-change: transform;
  }
}

/* 收起：iframe 向左滑出 */
.is-collapsed .player-wrap iframe {
  transform: translateX(-100%);
}

.toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  border: 0;
  border-radius: 0 8px 8px 0;
  background: #c20c0c;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s, border-radius 0.35s;

  &:hover {
    background: #a00a0a;
  }
}

/* 收起后按钮单独站着，补全圆角 */
.is-collapsed .toggle {
  border-radius: 8px;
}
</style>