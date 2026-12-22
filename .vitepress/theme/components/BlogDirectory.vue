<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { animate, stagger } from 'animejs'
import { freezeTransitions } from '../effects'
import { blogPosts } from '../../blog-posts'

const search = ref('')
const selectedCategory = ref('all')
const selectedYear = ref('all')
const failedImages = ref(new Set<string>())
const resultsRoot = ref<HTMLElement | null>(null)

const categories = computed(() => [...new Set(blogPosts.map((post) => post.category))])
const years = computed(() =>
  [...new Set(blogPosts.map((post) => post.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a))
)
const hasFilters = computed(
  () => Boolean(search.value.trim()) || selectedCategory.value !== 'all' || selectedYear.value !== 'all'
)
const filteredPosts = computed(() => {
  const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)

  return blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory.value === 'all' || post.category === selectedCategory.value
    const matchesYear = selectedYear.value === 'all' || post.date.startsWith(selectedYear.value)
    const searchable = [post.title, post.description, post.category, ...post.topics]
      .join(' ')
      .toLocaleLowerCase()

    return matchesCategory && matchesYear && terms.every((term) => searchable.includes(term))
  })
})

const featuredPost = computed(() => filteredPosts.value[0] ?? null)
const remainingPosts = computed(() => filteredPosts.value.slice(1))

function categoryCount(category: string) {
  return blogPosts.filter((post) => post.category === category).length
}

function yearCount(year: string) {
  return blogPosts.filter((post) => post.date.startsWith(year)).length
}

function formatDate(post: (typeof blogPosts)[number]) {
  return new Date(post.date + 'T12:00:00').toLocaleDateString(
    post.language === 'id' ? 'id-ID' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  )
}

function markFailed(src: string) {
  failedImages.value = new Set(failedImages.value).add(src)
}

/** Catch covers that failed before hydration attached their error handlers. */
function sweepImages() {
  const broken = new Set(failedImages.value)
  document.querySelectorAll<HTMLImageElement>('[data-blog-cover-image]').forEach((img) => {
    const src = img.getAttribute('src')
    if (src && img.complete && img.naturalWidth === 0) broken.add(src)
  })
  if (broken.size !== failedImages.value.size) failedImages.value = broken
}

function clearFilters() {
  search.value = ''
  selectedCategory.value = 'all'
  selectedYear.value = 'all'
}

onMounted(() => {
  sweepImages()
  window.addEventListener('load', sweepImages)
})

onUnmounted(() => {
  window.removeEventListener('load', sweepImages)
})

watch([selectedCategory, selectedYear], async () => {
  await nextTick()
  sweepImages()

  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  const cards = Array.from(
    resultsRoot.value?.querySelectorAll<HTMLElement>('.featured-card, .article-card') ?? []
  )
  if (!cards.length) return

  freezeTransitions(cards, 900)
  animate(cards, {
    opacity: [0, 1],
    y: [12, 0],
    duration: 420,
    delay: stagger(35),
    ease: 'outQuint',
    onComplete: () => {
      cards.forEach((card) => {
        card.style.removeProperty('transform')
        card.style.removeProperty('translate')
        card.style.removeProperty('scale')
      })
    }
  })
})
</script>

<template>
  <section class="blog-archive" aria-labelledby="blog-title">
    <header class="archive-hero">
      <div class="archive-hero-main">
        <p class="archive-kicker">
          <span class="kicker-mark" aria-hidden="true"></span>
          FLESSAN <span aria-hidden="true">/</span> NOTES FROM THE WEB
        </p>
        <h1 id="blog-title">Things I'm making, learning, and noticing.</h1>
        <p class="archive-intro">
          Project notes, small discoveries, and stories from the things I build.
          Some are technical, some are personal. All written along the way.
        </p>
        <div class="archive-actions">
          <a class="action-filled" href="https://feeds.feedburner.com/flessan" data-gsap-underline>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="5" cy="19" r="1.3"></circle>
              <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"></path>
            </svg>
            Subscribe to the feed
          </a>
          <a class="action-tonal" href="https://t.me/chfless" target="_blank" rel="noreferrer" data-gsap-underline>
            Telegram updates <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <aside class="archive-aside" aria-label="About this blog">
        <div class="aside-topline">
          <span>THE NOTEBOOK</span>
          <span class="aside-status"><span></span> OPEN</span>
        </div>
        <p class="aside-count">{{ String(blogPosts.length).padStart(2, '0') }}</p>
        <p class="aside-caption">published notes</p>
        <div class="aside-art" aria-hidden="true">
          <span class="aside-art-ring"></span>
          <span class="aside-art-dot"></span>
          <span class="aside-art-pill"></span>
        </div>
        <p class="aside-copy">A place for finished work, unfinished ideas, and everything learned in between.</p>
      </aside>
    </header>

    <section class="archive-content" aria-labelledby="archive-heading">
      <div class="section-heading">
        <div>
          <p class="section-kicker">EXPLORE THE ARCHIVE</p>
          <h2 id="archive-heading">Find your next read</h2>
        </div>
        <p class="section-hint">Search by project, subject, or a word you remember.</p>
      </div>

      <div class="archive-toolbar">
        <label class="search-field">
          <span class="sr-only">Search articles</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.8"></circle>
            <path d="m16 16 4.5 4.5"></path>
          </svg>
          <input
            v-model="search"
            type="search"
            placeholder="Try Linux, dreams, Kontekstual..."
            autocomplete="off"
            @keydown.esc="search = ''"
          />
          <button
            v-if="search"
            type="button"
            class="clear-search"
            aria-label="Clear search"
            @click="search = ''"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18"></path>
            </svg>
          </button>
        </label>

        <div class="archive-filter-row">
          <label class="year-filter">
            <span>Year</span>
            <select v-model="selectedYear" aria-label="Filter articles by year">
              <option value="all">All years</option>
              <option v-for="year in years" :key="year" :value="year">
                {{ year }} ({{ yearCount(year) }})
              </option>
            </select>
          </label>

          <div class="category-chips" aria-label="Filter articles by category" data-gsap-tabs>
          <span class="category-tab-indicator" data-gsap-indicator aria-hidden="true"></span>
          <button
            type="button"
            :aria-pressed="selectedCategory === 'all'"
            :class="{ active: selectedCategory === 'all' }"
            @click="selectedCategory = 'all'"
          >
            All notes <span>{{ blogPosts.length }}</span>
          </button>
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :aria-pressed="selectedCategory === category"
            :class="{ active: selectedCategory === category }"
            @click="selectedCategory = category"
          >
            {{ category }} <span>{{ categoryCount(category) }}</span>
          </button>
          </div>
        </div>
      </div>

      <div class="results-line" aria-live="polite">
        <p>
          <strong>{{ filteredPosts.length }}</strong>
          {{ filteredPosts.length === 1 ? 'article' : 'articles' }}
          <span v-if="hasFilters"> match your filters</span>
        </p>
        <button v-if="hasFilters" type="button" @click="clearFilters">
          Clear filters <span aria-hidden="true">×</span>
        </button>
      </div>

      <div v-if="featuredPost" ref="resultsRoot" class="article-results">
        <article class="featured-card">
          <a
            class="featured-visual"
            data-gsap-clip-reveal="right"
            :href="'/blog/' + featuredPost.slug"
            tabindex="-1"
            aria-hidden="true"
          >
            <img
              v-if="!failedImages.has(featuredPost.image)"
              data-blog-cover-image
              :src="featuredPost.image"
              alt=""
              loading="eager"
              fetchpriority="high"
              decoding="async"
              @error="markFailed(featuredPost.image)"
            />
            <span v-else class="cover-fallback cover-fallback-featured">
              <span>{{ featuredPost.category }}</span>
              <strong>{{ featuredPost.title }}</strong>
            </span>
            <span class="visual-label">{{ hasFilters ? 'TOP MATCH' : 'LATEST NOTE' }}</span>
          </a>

          <div class="featured-content">
            <div class="article-meta">
              <span class="category-label">{{ featuredPost.category }}</span>
              <time :datetime="featuredPost.date">{{ formatDate(featuredPost) }}</time>
            </div>
            <p class="featured-eyebrow">START HERE <span aria-hidden="true">↘</span></p>
            <h3><a :href="'/blog/' + featuredPost.slug">{{ featuredPost.title }}</a></h3>
            <p class="article-description">{{ featuredPost.description }}</p>
            <div class="featured-bottom">
              <div class="topic-list">
                <span v-for="topic in featuredPost.topics.slice(0, 3)" :key="topic">{{ topic }}</span>
              </div>
              <a class="read-link" data-gsap-underline :href="'/blog/' + featuredPost.slug">
                Read article <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <div v-if="remainingPosts.length" class="article-grid">
          <article v-for="post in remainingPosts" :key="post.slug" class="article-card">
            <a
              class="card-visual"
              data-gsap-clip-reveal="right"
              :href="'/blog/' + post.slug"
              tabindex="-1"
              aria-hidden="true"
            >
              <img
                v-if="!failedImages.has(post.image)"
                data-blog-cover-image
                :src="post.image"
                alt=""
                loading="lazy"
                decoding="async"
                @error="markFailed(post.image)"
              />
              <span v-else class="cover-fallback">
                <span>{{ post.category }}</span>
                <strong>{{ post.title }}</strong>
              </span>
            </a>
            <div class="card-content">
              <div class="article-meta">
                <span class="category-label">{{ post.category }}</span>
                <time :datetime="post.date">{{ formatDate(post) }}</time>
              </div>
              <h3><a :href="'/blog/' + post.slug">{{ post.title }}</a></h3>
              <p class="article-description">{{ post.description }}</p>
              <div class="card-bottom">
                <span class="topic-summary">{{ post.topics.slice(0, 2).join(' · ') }}</span>
                <a class="read-link" data-gsap-underline :href="'/blog/' + post.slug" :aria-label="'Read ' + post.title">
                  Read <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-symbol" aria-hidden="true">
          <svg viewBox="0 0 48 48">
            <circle cx="21" cy="21" r="12"></circle>
            <path d="m30 30 9 9M16 21h10"></path>
          </svg>
        </div>
        <h3>No notes found</h3>
        <p>Try a broader keyword or switch back to all notes.</p>
        <button type="button" @click="clearFilters">Show all articles</button>
      </div>
    </section>

    <footer class="archive-footer">
      <div>
        <p class="footer-kicker">THAT'S THE NOTEBOOK</p>
        <p>More things are always taking shape somewhere.</p>
      </div>
      <a href="https://github.com/flessan" target="_blank" rel="noreferrer" data-gsap-underline>
        Explore my GitHub <span aria-hidden="true">↗</span>
      </a>
    </footer>
  </section>
</template>

<style scoped>
.blog-archive {
  --archive-gap: clamp(1rem, 2.2vw, 1.5rem);
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
}

.archive-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(15rem, 0.75fr);
  gap: var(--archive-gap);
  margin: 0 0 clamp(2.6rem, 5vw, 4rem);
}

.archive-hero-main,
.archive-aside {
  position: relative;
  min-width: 0;
  overflow: hidden;
}

.archive-hero-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 24rem;
  padding: clamp(1.5rem, 4vw, 3.4rem);
  border-radius: 36px 36px 36px 14px;
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.archive-kicker,
.section-kicker,
.footer-kicker {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.4;
}

.archive-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 2rem;
  padding: 0 0.9rem;
  border-radius: var(--md-shape-full);
  background: color-mix(in srgb, var(--md-on-primary-container) 8%, transparent);
  color: var(--md-on-primary-container);
}

.kicker-mark {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50% 50% 50% 15%;
  background: var(--md-primary);
  transform: rotate(-35deg);
}

.archive-hero-main h1 {
  max-width: 13ch;
  margin: 1.45rem 0 0;
  color: var(--md-on-primary-container);
  font-size: clamp(2.5rem, 5.5vw, 4.8rem);
  font-weight: 550;
  letter-spacing: -0.055em;
  line-height: 0.99;
  text-wrap: balance;
}

.archive-intro {
  max-width: 48ch;
  margin: 1.25rem 0 0;
  color: color-mix(in srgb, var(--md-on-primary-container) 82%, transparent);
  font-size: 1rem;
  line-height: 1.7;
}

.archive-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.65rem;
}

.archive-actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  min-height: 2.9rem;
  padding: 0 1.15rem;
  border: 1px solid transparent;
  border-radius: var(--md-shape-full);
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform var(--md-duration-medium) var(--md-ease-spring),
    background-color var(--md-duration-short) var(--md-ease-standard),
    box-shadow var(--md-duration-short) var(--md-ease-standard);
}

.archive-actions a:hover {
  transform: translateY(-2px);
}

.archive-actions a:active {
  transform: scale(0.97);
}

.archive-actions svg {
  width: 1.05rem;
  height: 1.05rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.action-filled {
  background: var(--md-on-primary-container);
  color: var(--md-primary-container);
}

.action-filled:hover {
  box-shadow: var(--md-elevation-2);
  color: var(--md-primary-container);
}

.action-tonal {
  background: color-mix(in srgb, var(--md-on-primary-container) 9%, transparent);
  color: var(--md-on-primary-container);
}

.action-tonal:hover {
  background: color-mix(in srgb, var(--md-on-primary-container) 15%, transparent);
  color: var(--md-on-primary-container);
}

.archive-aside {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 24rem;
  padding: 1.45rem;
  border-radius: 14px 36px 36px 36px;
  background: var(--md-tertiary-container);
  color: var(--md-on-tertiary-container);
}

.aside-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  color: color-mix(in srgb, var(--md-on-tertiary-container) 78%, transparent);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.09em;
}

.aside-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.62rem;
  border-radius: var(--md-shape-full);
  background: color-mix(in srgb, var(--md-on-tertiary-container) 8%, transparent);
}

.aside-status span {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 50%;
  background: currentColor;
}

.aside-count {
  position: relative;
  z-index: 1;
  margin: auto 0 0;
  color: var(--md-on-tertiary-container);
  font-size: clamp(4.5rem, 8vw, 7rem);
  font-weight: 500;
  letter-spacing: -0.08em;
  line-height: 0.9;
  font-variant-numeric: tabular-nums;
}

.aside-caption {
  position: relative;
  z-index: 1;
  margin: 0.5rem 0 0;
  color: color-mix(in srgb, var(--md-on-tertiary-container) 84%, transparent);
  font-size: 0.95rem;
}

.aside-art {
  position: absolute;
  right: -1.8rem;
  bottom: 3.1rem;
  width: 12rem;
  height: 12rem;
  opacity: 0.24;
  pointer-events: none;
}

.aside-art-ring {
  position: absolute;
  inset: 0.5rem;
  border: 1.4rem solid currentColor;
  border-radius: 42% 58% 52% 48%;
  transform: rotate(-24deg);
}

.aside-art-dot {
  position: absolute;
  top: 0.4rem;
  right: 1.4rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: currentColor;
}

.aside-art-pill {
  position: absolute;
  right: 1.3rem;
  bottom: 1.2rem;
  width: 5rem;
  height: 1.3rem;
  border-radius: var(--md-shape-full);
  background: currentColor;
  transform: rotate(-32deg);
}

.aside-copy {
  position: relative;
  z-index: 1;
  max-width: 24ch;
  margin: 1.4rem 0 0;
  padding-top: 1.15rem;
  border-top: 1px solid color-mix(in srgb, var(--md-on-tertiary-container) 20%, transparent);
  color: color-mix(in srgb, var(--md-on-tertiary-container) 84%, transparent);
  font-size: 0.88rem;
  line-height: 1.65;
}

.archive-content {
  min-width: 0;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 1.15rem;
}

.section-kicker {
  margin-bottom: 0.4rem;
  color: var(--md-primary);
}

.section-heading h2 {
  margin: 0;
  color: var(--md-on-surface);
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 550;
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.section-hint {
  max-width: 30ch;
  margin: 0 0 0.2rem;
  color: var(--md-on-surface-variant);
  font-size: 0.85rem;
  line-height: 1.5;
  text-align: right;
}

.archive-toolbar {
  display: grid;
  gap: 0.95rem;
  margin-bottom: 0.95rem;
}

.search-field {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  min-height: 3.45rem;
  padding: 0 1.05rem;
  border: 1px solid transparent;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface-variant);
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    box-shadow var(--md-duration-short) var(--md-ease-standard);
}

.search-field:focus-within {
  background: var(--md-surface-container-highest);
  box-shadow: inset 0 0 0 2px var(--md-primary);
}

.search-field > svg {
  flex: 0 0 auto;
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.search-field input {
  flex: 1;
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--md-on-surface);
  font: inherit;
  font-size: 0.94rem;
}

.search-field input::placeholder {
  color: var(--md-on-surface-variant);
  opacity: 0.85;
}

.search-field input::-webkit-search-cancel-button {
  display: none;
}

.clear-search {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: 50%;
  background: var(--md-surface-container-highest);
  color: var(--md-on-surface-variant);
  cursor: pointer;
}

.clear-search svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.archive-filter-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
}

.year-filter {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.55rem;
  min-height: 2.6rem;
  padding: 0 0.85rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-low);
  color: var(--md-on-surface-variant);
  font-size: 0.78rem;
}

.year-filter > span {
  font-weight: 600;
}

.year-filter select {
  max-width: 9rem;
  border: 0;
  background: transparent;
  color: var(--md-on-surface);
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}

.category-chips {
  flex: 1 1 auto;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow-x: auto;
  padding: 0.1rem 0 0.35rem;
  scrollbar-width: thin;
  overscroll-behavior-inline: contain;
}

.category-chips button {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.4rem;
  padding: 0 0.95rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-full);
  background: transparent;
  color: var(--md-on-surface-variant);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 550;
  cursor: pointer;
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    border-color var(--md-duration-short) var(--md-ease-standard),
    color var(--md-duration-short) var(--md-ease-standard),
    transform var(--md-duration-short) var(--md-ease-spring);
}

.category-chips button:hover {
  background: var(--md-surface-container-high);
  border-color: transparent;
  color: var(--md-on-surface);
}

.category-chips button:active {
  transform: scale(0.97);
}

.category-chips button.active {
  border-color: transparent;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.category-chips button span {
  min-width: 1.1rem;
  color: inherit;
  opacity: 0.72;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;
}

.category-tab-indicator {
  display: none;
  position: absolute;
  z-index: 0;
  top: 0.1rem;
  left: 0;
  height: 2.4rem;
  border-radius: var(--md-shape-full);
  background: var(--md-secondary-container);
  pointer-events: none;
}

.category-chips.has-gsap-indicator .category-tab-indicator {
  display: block;
}

.category-chips button {
  position: relative;
  z-index: 1;
}

.category-chips.has-gsap-indicator button.active {
  background: transparent;
}

.results-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  min-height: 1.8rem;
  margin: 0 0 0.85rem;
}

.results-line p {
  margin: 0;
  color: var(--md-on-surface-variant);
  font-size: 0.8rem;
}

.results-line strong {
  color: var(--md-on-surface);
  font-variant-numeric: tabular-nums;
}

.results-line button {
  border: 0;
  background: transparent;
  color: var(--md-primary);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.featured-card,
.article-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 30px;
  background: var(--md-surface-container-low);
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    box-shadow var(--md-duration-short) var(--md-ease-standard),
    border-radius var(--md-duration-medium) var(--md-ease-spring),
    transform var(--md-duration-medium) var(--md-ease-spring);
}

.featured-card {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  margin-bottom: var(--archive-gap);
}

.featured-card:hover,
.article-card:hover {
  background: var(--md-surface-container-high);
  box-shadow: var(--md-elevation-2);
  transform: translateY(-3px);
}

.featured-visual,
.card-visual {
  position: relative;
  display: block;
  min-width: 0;
  overflow: hidden;
  background: var(--md-surface-container-highest);
}

.featured-visual {
  min-height: 24rem;
  border-radius: 0 0 0 26px;
}

.featured-visual img,
.card-visual img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 750ms var(--md-ease-emphasized-decel);
}

.featured-visual img {
  position: absolute;
  inset: 0;
}

.featured-card:hover .featured-visual img,
.article-card:hover .card-visual img {
  transform: scale(1.045);
}

.visual-label {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  padding: 0.5rem 0.8rem;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-lowest);
  color: var(--md-on-surface);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.featured-content,
.card-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.featured-content {
  justify-content: center;
  padding: clamp(1.2rem, 3vw, 2.3rem);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 0.8rem;
  color: var(--md-on-surface-variant);
  font-size: 0.76rem;
}

.category-label {
  display: inline-flex;
  align-items: center;
  min-height: 1.8rem;
  padding: 0 0.72rem;
  border-radius: var(--md-shape-full);
  background: var(--md-tertiary-container);
  color: var(--md-on-tertiary-container);
  font-size: 0.7rem;
  font-weight: 600;
}

.article-meta time {
  font-variant-numeric: tabular-nums;
}

.featured-eyebrow {
  margin: 1.3rem 0 0.45rem;
  color: var(--md-primary);
  font-size: 0.68rem;
  font-weight: 750;
  letter-spacing: 0.12em;
}

.featured-content h3 {
  max-width: 19ch;
  margin: 0;
  color: var(--md-on-surface);
  font-size: clamp(1.65rem, 2.7vw, 2.35rem);
  font-weight: 550;
  letter-spacing: -0.045em;
  line-height: 1.1;
  text-wrap: balance;
}

.featured-content h3 a,
.card-content h3 a {
  color: inherit;
  text-decoration: none;
}

.featured-content h3 a:hover,
.card-content h3 a:hover {
  color: var(--md-primary);
}

.article-description {
  margin: 0.85rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.91rem;
  line-height: 1.7;
}

.featured-bottom,
.card-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.35rem;
}

.topic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  min-width: 0;
}

.topic-list span {
  padding: 0.3rem 0.6rem;
  border-radius: var(--md-shape-sm);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface-variant);
  font-size: 0.68rem;
}

.read-link {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.35rem;
  color: var(--md-primary);
  font-size: 0.82rem;
  font-weight: 650;
  text-decoration: none;
}

.read-link span {
  transition: transform var(--md-duration-short) var(--md-ease-spring);
}

.read-link:hover span {
  transform: translate(2px, -2px);
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--archive-gap);
}

.article-card {
  display: flex;
  flex-direction: column;
}

.card-visual {
  aspect-ratio: 16 / 9;
  border-radius: 0 0 26px 0;
}

.card-visual img {
  position: absolute;
  inset: 0;
}

.card-content {
  flex: 1;
  padding: 1.2rem;
}

.card-content h3 {
  margin: 0.9rem 0 0;
  color: var(--md-on-surface);
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.3;
}

.card-content .article-description {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  min-height: 4.6rem;
  margin-top: 0.65rem;
  font-size: 0.84rem;
}

.card-bottom {
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
}

.topic-summary {
  overflow: hidden;
  color: var(--md-on-surface-variant);
  font-size: 0.68rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cover-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.2rem;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.cover-fallback span {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cover-fallback strong {
  max-width: 18ch;
  font-size: clamp(1rem, 2vw, 1.45rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.cover-fallback-featured {
  padding: clamp(1.5rem, 3vw, 2.3rem);
  background: var(--md-tertiary-container);
  color: var(--md-on-tertiary-container);
}

.empty-state {
  display: grid;
  justify-items: center;
  padding: 3rem 1.2rem;
  border-radius: 32px;
  background: var(--md-surface-container-low);
  text-align: center;
}

.empty-symbol {
  display: grid;
  place-items: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 1.2rem 1.2rem 1.2rem 0.5rem;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.empty-symbol svg {
  width: 1.6rem;
  height: 1.6rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.empty-state h3 {
  margin: 1rem 0 0;
  color: var(--md-on-surface);
  font-size: 1.35rem;
}

.empty-state p {
  margin: 0.4rem 0 1rem;
  color: var(--md-on-surface-variant);
  font-size: 0.88rem;
}

.empty-state button {
  min-height: 2.6rem;
  padding: 0 1rem;
  border: 0;
  border-radius: var(--md-shape-full);
  background: var(--md-primary);
  color: var(--md-on-primary);
  font: inherit;
  font-size: 0.83rem;
  font-weight: 600;
  cursor: pointer;
}

.archive-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2.8rem;
  padding: 1.25rem 0 0.5rem;
  border-top: 1px solid var(--md-outline-variant);
}

.archive-footer p:last-child {
  margin: 0.2rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.84rem;
}

.footer-kicker {
  color: var(--md-primary);
  font-size: 0.65rem;
}

.archive-footer > a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--md-primary);
  font-size: 0.84rem;
  font-weight: 650;
  text-decoration: none;
}

.archive-footer > a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

:where(button, input, select, a):focus-visible {
  outline: 3px solid var(--md-primary);
  outline-offset: 3px;
}

@media (max-width: 1040px) {
  .article-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .archive-hero {
    grid-template-columns: 1fr;
  }

  .archive-hero-main,
  .archive-aside {
    min-height: auto;
  }

  .archive-hero-main {
    padding: 1.5rem;
  }

  .archive-hero-main h1 {
    max-width: 15ch;
    font-size: clamp(2.4rem, 10vw, 3.7rem);
  }

  .archive-aside {
    min-height: 15rem;
  }

  .aside-count {
    margin-top: 2.8rem;
    font-size: 4.5rem;
  }

  .aside-art {
    right: 0.5rem;
    bottom: 2.4rem;
    transform: scale(0.82);
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.4rem;
  }

  .section-hint {
    text-align: left;
  }

  .featured-card {
    grid-template-columns: 1fr;
  }

  .featured-visual {
    min-height: 0;
    aspect-ratio: 16 / 9;
    border-radius: 0 0 24px 0;
  }

  .featured-content {
    padding: 1.25rem;
  }

  .featured-content h3 {
    max-width: none;
    font-size: clamp(1.55rem, 6vw, 2rem);
  }
}

@media (max-width: 600px) {
  .article-grid {
    grid-template-columns: 1fr;
  }

  .archive-filter-row {
    align-items: flex-start;
    flex-direction: column;
  }

  .category-chips {
    width: 100%;
    margin-inline: -0.2rem;
    padding-inline: 0.2rem;
  }

  .article-card {
    display: grid;
    grid-template-columns: 7.2rem minmax(0, 1fr);
  }

  .card-visual {
    height: 100%;
    min-height: 9rem;
    aspect-ratio: auto;
    border-radius: 0 0 20px 0;
  }

  .card-content {
    padding: 0.9rem;
  }

  .card-content h3 {
    margin-top: 0.55rem;
    font-size: 0.98rem;
  }

  .card-content .article-description {
    display: none;
  }

  .card-bottom {
    padding-top: 0.65rem;
  }

  .featured-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .archive-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .archive-actions a,
  .category-chips button,
  .featured-card,
  .article-card,
  .featured-visual img,
  .card-visual img,
  .read-link span {
    transition: none;
  }

  .archive-actions a:hover,
  .archive-actions a:active,
  .featured-card:hover,
  .article-card:hover,
  .featured-card:hover .featured-visual img,
  .article-card:hover .card-visual img,
  .read-link:hover span {
    transform: none;
  }
}
</style>
