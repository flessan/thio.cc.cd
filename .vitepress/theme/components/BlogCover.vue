<script setup lang="ts">
import { onMounted, ref } from 'vue'

withDefaults(defineProps<{
  src: string
  alt?: string
  credit?: string
  licenseUrl?: string
  licenseLabel?: string
  category?: string
  title?: string
}>(), {
  alt: '',
  credit: '',
  licenseUrl: '',
  licenseLabel: 'Unsplash License',
  category: 'ARTICLE COVER',
  title: ''
})

const broken = ref(false)
const root = ref<HTMLElement | null>(null)

onMounted(() => {
  const img = root.value?.querySelector('img')
  if (img && img.complete && img.naturalWidth === 0) broken.value = true
})
</script>

<template>
  <figure ref="root" class="blog-cover">
    <img
      v-if="src && !broken"
      class="blog-cover-image"
      :src="src"
      :alt="alt"
      width="1200"
      height="630"
      decoding="async"
      fetchpriority="high"
      @error="broken = true"
    />
    <div v-else class="blog-cover-fallback" role="img" :aria-label="alt || title || 'Article cover unavailable'">
      <span class="fallback-category">{{ category }}</span>
      <strong>{{ title || alt || 'A note from the archive' }}</strong>
    </div>
    <figcaption v-if="credit && licenseUrl" class="blog-cover-credit">
      <a :href="licenseUrl" target="_blank" rel="noopener noreferrer">
        {{ credit }} · {{ licenseLabel }}
      </a>
    </figcaption>
  </figure>
</template>

<style scoped>
.blog-cover {
  width: 100%;
  margin: 1.25rem 0 2.6rem;
  overflow: hidden;
  border: 0;
  border-radius: 34px 34px 34px 14px;
  background: var(--md-surface-container-low);
  box-shadow: none;
}

.blog-cover-image,
.blog-cover-fallback {
  display: block;
  width: 100%;
  max-height: 27rem;
  aspect-ratio: 1.91 / 1;
  object-fit: cover;
  margin: 0;
}

.blog-cover-image {
  transition: transform 800ms var(--md-ease-emphasized-decel);
}

.blog-cover:hover .blog-cover-image {
  transform: scale(1.025);
}

.blog-cover-fallback {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 3rem);
  background: var(--md-tertiary-container);
  color: var(--md-on-tertiary-container);
}

.fallback-category {
  display: inline-flex;
  align-items: center;
  min-height: 2rem;
  padding: 0 0.8rem;
  border-radius: var(--md-shape-full);
  background: color-mix(in srgb, var(--md-on-tertiary-container) 10%, transparent);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.blog-cover-fallback strong {
  max-width: 20ch;
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
}

.blog-cover-credit {
  display: flex;
  justify-content: flex-end;
  padding: 0.6rem 0.8rem 0.7rem;
  color: var(--md-on-surface-variant);
  font-size: 0.72rem;
  line-height: 1.4;
}

.blog-cover-credit a {
  color: inherit;
  text-decoration: none;
  text-underline-offset: 0.2em;
}

.blog-cover-credit a:hover {
  color: var(--md-primary);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .blog-cover {
    margin-top: 1rem;
    margin-bottom: 2rem;
    border-radius: 26px 26px 26px 12px;
  }

  .blog-cover-image,
  .blog-cover-fallback {
    max-height: 16rem;
    aspect-ratio: 16 / 9;
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-cover-image,
  .blog-cover:hover .blog-cover-image {
    transition: none;
    transform: none;
  }
}
</style>
