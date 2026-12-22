<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

const props = withDefaults(defineProps<{ date: string; locale?: string }>(), { locale: 'en-US' })

const minutes = ref(0)

const formatted = computed(() =>
  new Date(`${props.date}T12:00:00`).toLocaleDateString(props.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
)

// Count the article itself, not the reading controls or navigation around it.
onMounted(() => {
  const root = document.querySelector('.vp-doc')
  if (!root) return

  const article = root.cloneNode(true) as HTMLElement
  article.querySelectorAll(
    '.blog-cover, .post-meta, .post-tools, .post-nav, .post-navigation, .educator-invite, .reading-progress'
  ).forEach((node) => node.remove())

  const words = article.textContent?.trim().match(/\S+/g)?.length ?? 0
  minutes.value = Math.max(1, Math.ceil(words / 200))
})
</script>

<template>
  <p class="post-meta">
    <time :datetime="props.date">{{ formatted }}</time>
    <template v-if="minutes"> · {{ minutes }} min read</template>
  </p>
</template>

<style scoped>
.post-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 0 0 1.15rem;
  color: var(--vp-c-text-3);
  font-size: 0.86rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}
</style>
