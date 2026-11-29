<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { blogPosts } from '../../blog-posts'

withDefaults(defineProps<{ limit?: number }>(), { limit: 3 })

const props = defineProps<{ limit?: number }>()
const posts = computed(() => blogPosts.slice(0, Math.max(1, props.limit ?? 3)))
const failedImages = ref(new Set<string>())

function formatDate(post: (typeof blogPosts)[number]) {
  return new Date(post.date + 'T12:00:00').toLocaleDateString(
    post.language === 'id' ? 'id-ID' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  )
}

function markFailed(src: string) {
  failedImages.value = new Set(failedImages.value).add(src)
}

function sweepImages() {
  const broken = new Set(failedImages.value)
  document.querySelectorAll<HTMLImageElement>('[data-latest-post-image]').forEach((img) => {
    const src = img.getAttribute('src')
    if (src && img.complete && img.naturalWidth === 0) broken.add(src)
  })
  if (broken.size !== failedImages.value.size) failedImages.value = broken
}

onMounted(() => {
  sweepImages()
  window.addEventListener('load', sweepImages)
})

onUnmounted(() => {
  window.removeEventListener('load', sweepImages)
})
</script>

<template>
  <section class="latest-posts" aria-labelledby="latest-posts-title">
    <header class="latest-heading">
      <div>
        <p class="latest-kicker">FRESH FROM THE NOTEBOOK</p>
        <h2 id="latest-posts-title">Latest writing</h2>
      </div>
      <a class="latest-all" href="/blog">Browse all posts <span aria-hidden="true">↗</span></a>
    </header>

    <div class="latest-grid">
      <article v-for="post in posts" :key="post.slug" class="latest-card">
        <a
          class="latest-image"
          :href="'/blog/' + post.slug"
          tabindex="-1"
          aria-hidden="true"
        >
          <img
            v-if="!failedImages.has(post.image)"
            data-latest-post-image
            :src="post.image"
            alt=""
            loading="lazy"
            decoding="async"
            @error="markFailed(post.image)"
          />
          <span v-else class="latest-fallback">
            <span>{{ post.category }}</span>
            <strong>{{ post.title }}</strong>
          </span>
        </a>

        <div class="latest-body">
          <div class="latest-meta">
            <span>{{ post.category }}</span>
            <time :datetime="post.date">{{ formatDate(post) }}</time>
          </div>
          <h3><a :href="'/blog/' + post.slug">{{ post.title }}</a></h3>
          <p>{{ post.description }}</p>
          <a class="latest-read" :href="'/blog/' + post.slug">
            Read article <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.latest-posts {
  margin: 2.5rem 0 3rem;
}

.latest-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.1rem;
}

.latest-kicker {
  margin: 0 0 0.35rem;
  color: var(--md-primary);
  font-size: 0.68rem;
  font-weight: 750;
  letter-spacing: 0.1em;
}

.latest-heading h2 {
  margin: 0;
  color: var(--md-on-surface);
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  font-weight: 550;
  letter-spacing: -0.04em;
}

.latest-all {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--md-primary);
  font-size: 0.85rem;
  font-weight: 650;
  text-decoration: none;
}

.latest-all:hover,
.latest-read:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.latest-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.latest-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border-radius: 28px;
  background: var(--md-surface-container-low);
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    box-shadow var(--md-duration-short) var(--md-ease-standard),
    transform var(--md-duration-medium) var(--md-ease-spring);
}

.latest-card:hover {
  background: var(--md-surface-container-high);
  box-shadow: var(--md-elevation-2);
  transform: translateY(-3px);
}

.latest-image {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: var(--md-surface-container-highest);
}

.latest-image img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 750ms var(--md-ease-emphasized-decel);
}

.latest-card:hover .latest-image img {
  transform: scale(1.04);
}

.latest-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.1rem;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.latest-fallback span {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.latest-fallback strong {
  max-width: 20ch;
  font-size: 1.25rem;
  line-height: 1.2;
}

.latest-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.1rem 1.2rem 1.2rem;
}

.latest-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.7rem;
  color: var(--md-on-surface-variant);
  font-size: 0.7rem;
}

.latest-meta > span {
  color: var(--md-primary);
  font-weight: 650;
}

.latest-body h3 {
  margin: 0.75rem 0 0;
  color: var(--md-on-surface);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.3;
}

.latest-body h3 a {
  color: inherit;
  text-decoration: none;
}

.latest-body h3 a:hover {
  color: var(--md-primary);
}

.latest-body p {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  min-height: 4.5rem;
  margin: 0.6rem 0 1rem;
  color: var(--md-on-surface-variant);
  font-size: 0.82rem;
  line-height: 1.65;
}

.latest-read {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: auto;
  color: var(--md-primary);
  font-size: 0.8rem;
  font-weight: 650;
  text-decoration: none;
}

@media (max-width: 900px) {
  .latest-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .latest-grid {
    grid-template-columns: 1fr;
  }

  .latest-card {
    display: grid;
    grid-template-columns: 7.5rem minmax(0, 1fr);
  }

  .latest-image {
    height: 100%;
    min-height: 9rem;
    aspect-ratio: auto;
  }

  .latest-body {
    padding: 0.85rem;
  }

  .latest-body h3 {
    margin-top: 0.45rem;
    font-size: 0.98rem;
  }

  .latest-body p {
    display: none;
  }

  .latest-read {
    margin-top: 0.7rem;
  }

  .latest-heading {
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .latest-card,
  .latest-image img {
    transition: none;
  }

  .latest-card:hover,
  .latest-card:hover .latest-image img {
    transform: none;
  }
}
</style>
