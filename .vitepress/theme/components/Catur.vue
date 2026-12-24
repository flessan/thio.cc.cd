<script setup lang="ts">
import { computed, ref } from 'vue'
import directory from '../../../data/chess-directory.json'

type Platform = (typeof directory.platforms)[number]

const query = ref('')
const activeCategory = ref('all')

const categoryLabels = new Map(directory.categories.map((category) => [category.id, category.label]))

const filters = computed(() => [
  { id: 'all', label: 'All services', count: directory.platforms.length },
  ...directory.categories.map((category) => ({
    ...category,
    count: directory.platforms.filter((platform) => platform.category.includes(category.id)).length
  }))
])

const visiblePlatforms = computed(() => {
  const term = query.value.trim().toLocaleLowerCase()

  return directory.platforms.filter((platform) => {
    const matchesCategory =
      activeCategory.value === 'all' || platform.category.includes(activeCategory.value)
    if (!matchesCategory) return false
    if (!term) return true

    const searchable = [
      platform.name,
      platform.account,
      platform.notes,
      ...platform.features,
      ...platform.category.map((id) => categoryLabels.get(id) ?? id)
    ]
      .join(' ')
      .toLocaleLowerCase()

    return searchable.includes(term)
  })
})

function categoryLabel(id: string): string {
  return categoryLabels.get(id) ?? id
}

function initials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9 ]/g, ' ').trim().split(/\s+/).filter(Boolean)
  if (!words.length) return 'CH'
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase()
}

function destination(platform: Platform): string {
  return platform.my_profile_url.trim() || platform.url
}

function actionLabel(platform: Platform): string {
  return platform.my_profile_url.trim() ? 'My profile' : 'Visit service'
}
</script>

<template>
  <main class="catur-directory">
    <header class="catur-hero">
      <div class="catur-eyebrow">
        <span>PERSONAL CHESS DIRECTORY</span>
        <span class="catur-updated">Updated {{ directory.last_verified }}</span>
      </div>

      <div class="catur-hero-main">
        <div>
          <h1>Chess, in one place.</h1>
          <p>
            A personal index of places to play, practice, study, and follow the chess world.
          </p>
        </div>

        <div class="catur-stats" aria-label="Directory size">
          <div>
            <strong>{{ directory.platforms.length }}</strong>
            <span>services</span>
          </div>
          <div>
            <strong>{{ directory.categories.length }}</strong>
            <span>categories</span>
          </div>
        </div>
      </div>
    </header>

    <section class="catur-controls" aria-label="Find a chess service">
      <label class="catur-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          v-model="query"
          type="search"
          placeholder="Find a platform, feature, or category..."
          autocomplete="off"
          aria-label="Search chess services"
        />
        <button
          v-if="query"
          class="catur-clear"
          type="button"
          aria-label="Clear search"
          @click="query = ''"
        >
          Clear
        </button>
        <kbd> / </kbd>
      </label>

      <nav class="catur-filters" aria-label="Chess service categories">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          :class="{ 'is-active': activeCategory === filter.id }"
          :aria-pressed="activeCategory === filter.id"
          @click="activeCategory = filter.id"
        >
          <span>{{ filter.label }}</span>
          <small>{{ filter.count }}</small>
        </button>
      </nav>
    </section>

    <section class="catur-results" aria-live="polite">
      <div class="catur-results-heading">
        <span>{{ visiblePlatforms.length }} {{ visiblePlatforms.length === 1 ? 'service' : 'services' }}</span>
        <span>Personal profile link takes priority when configured</span>
      </div>

      <div v-if="visiblePlatforms.length" class="catur-list">
        <article v-for="platform in visiblePlatforms" :key="platform.id" class="catur-row">
          <div class="catur-mark" aria-hidden="true">{{ initials(platform.name) }}</div>

          <div class="catur-main">
            <div class="catur-title-line">
              <h2>{{ platform.name }}</h2>
              <span v-if="platform.my_profile_url" class="catur-profile-set">PROFILE SET</span>
            </div>

            <p class="catur-features">{{ platform.features.slice(0, 5).join(' · ') }}</p>
            <p class="catur-notes">{{ platform.notes }}</p>

            <div class="catur-tags">
              <span v-for="id in platform.category.slice(0, 3)" :key="id">
                {{ categoryLabel(id) }}
              </span>
              <span v-if="platform.category.length > 3" class="catur-more-tags">
                +{{ platform.category.length - 3 }}
              </span>
            </div>
          </div>

          <div class="catur-side">
            <span class="catur-account">{{ platform.account }}</span>
            <a
              class="catur-visit"
              :href="destination(platform)"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="actionLabel(platform) + ': ' + platform.name"
            >
              {{ actionLabel(platform) }}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
        </article>
      </div>

      <div v-else class="catur-empty">
        <strong>No chess services found.</strong>
        <span>Try another name, feature, or category.</span>
        <button type="button" @click="query = ''; activeCategory = 'all'">Reset filters</button>
      </div>
    </section>

    <footer class="catur-footer">
      <p>
        To add your account destination, edit <code>my_profile_url</code> for that service in
        <code>data/chess-directory.json</code>. Until then, its link opens the service homepage.
      </p>

      <p v-if="directory.historical_or_merged.length" class="catur-history">
        No longer listed as active:
        <span v-for="item in directory.historical_or_merged" :key="item.id">
          <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
          ({{ item.status }}).
        </span>
      </p>
    </footer>
  </main>
</template>

<style scoped>
.catur-directory {
  width: min(100%, 920px);
  margin: 0 auto;
  padding: clamp(1.25rem, 4vw, 2.6rem) clamp(1rem, 3vw, 1.6rem) 4rem;
  color: var(--md-on-surface);
}

.catur-hero {
  padding: 0 0 1.7rem;
  border-bottom: 1px solid var(--md-outline-variant);
}

.catur-eyebrow,
.catur-results-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: var(--md-on-surface-variant);
  font-family: var(--vp-font-family-mono);
  font-size: 0.67rem;
  letter-spacing: 0.075em;
  text-transform: uppercase;
}

.catur-eyebrow > span:first-child {
  color: var(--md-primary);
  font-weight: 700;
}

.catur-updated {
  letter-spacing: 0;
  text-transform: none;
}

.catur-hero-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 1.25rem;
}

.catur-hero h1 {
  margin: 0;
  color: var(--md-on-surface);
  font-size: clamp(2.35rem, 6vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 1.04;
}

.catur-hero p {
  max-width: 46rem;
  margin: 0.85rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.98rem;
  line-height: 1.65;
}

.catur-stats {
  display: flex;
  flex: none;
  gap: 1.4rem;
  padding-bottom: 0.15rem;
}

.catur-stats div {
  display: grid;
  gap: 0.12rem;
}

.catur-stats strong {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.06em;
}

.catur-stats span {
  color: var(--md-on-surface-variant);
  font-size: 0.7rem;
}

.catur-controls {
  padding: 1.2rem 0 0.6rem;
}

.catur-search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0 0.9rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-low);
  transition:
    border-color var(--md-duration-short) var(--md-ease-standard),
    background-color var(--md-duration-short) var(--md-ease-standard);
}

.catur-search:focus-within {
  border-color: var(--md-primary);
  background: var(--md-surface-container);
}

.catur-search > svg {
  width: 19px;
  height: 19px;
  flex: none;
  fill: none;
  stroke: var(--md-on-surface-variant);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.catur-search input {
  width: 100%;
  min-width: 0;
  padding: 0.8rem 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--md-on-surface);
  font: inherit;
  font-size: 0.88rem;
  box-shadow: none;
}

.catur-search input::placeholder {
  color: var(--md-on-surface-variant);
  opacity: 0.8;
}

.catur-search input::-webkit-search-cancel-button {
  display: none;
}

.catur-clear {
  flex: none;
  padding: 0.3rem 0.45rem;
  border: 0;
  border-radius: var(--md-shape-sm);
  background: transparent;
  color: var(--md-primary);
  font-size: 0.75rem;
  cursor: pointer;
}

.catur-search kbd {
  flex: none;
  min-width: 1.7rem;
  padding: 0.15rem 0.35rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: 5px;
  color: var(--md-on-surface-variant);
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  text-align: center;
}

.catur-filters {
  display: flex;
  gap: 0.45rem;
  overflow-x: auto;
  padding: 0.9rem 0 0.4rem;
  scrollbar-width: thin;
  scrollbar-color: var(--md-outline-variant) transparent;
}

.catur-filters button {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.45rem;
  min-height: 36px;
  padding: 0.35rem 0.72rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-full);
  background: transparent;
  color: var(--md-on-surface-variant);
  font: inherit;
  font-size: 0.75rem;
  cursor: pointer;
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    color var(--md-duration-short) var(--md-ease-standard),
    border-color var(--md-duration-short) var(--md-ease-standard);
}

.catur-filters button small {
  min-width: 1.15rem;
  padding: 0.05rem 0.18rem;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-high);
  color: inherit;
  font-size: 0.65rem;
  text-align: center;
}

.catur-filters button:hover {
  border-color: var(--md-outline);
  background: var(--md-surface-container);
  color: var(--md-on-surface);
}

.catur-filters button.is-active {
  border-color: transparent;
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.catur-filters button.is-active small {
  background: color-mix(in srgb, var(--md-on-primary-container) 12%, transparent);
}

.catur-results {
  padding-top: 0.9rem;
}

.catur-results-heading {
  padding: 0 0.2rem 0.65rem;
  font-size: 0.63rem;
  letter-spacing: 0.04em;
  text-transform: none;
}

.catur-results-heading span:first-child {
  color: var(--md-on-surface);
  font-weight: 700;
}

.catur-list {
  border-top: 1px solid var(--md-outline-variant);
}

.catur-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) minmax(180px, 240px);
  align-items: start;
  gap: 0.95rem;
  padding: 1.05rem 0.65rem;
  border-bottom: 1px solid var(--md-outline-variant);
  border-radius: 0;
  transition: background-color var(--md-duration-short) var(--md-ease-standard);
}

.catur-row:hover {
  background: var(--md-surface-container-low);
}

.catur-mark {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 13px;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.catur-main {
  min-width: 0;
}

.catur-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.catur-title-line h2 {
  margin: 0;
  color: var(--md-on-surface);
  font-size: 0.98rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.catur-profile-set {
  padding: 0.12rem 0.38rem;
  border-radius: var(--md-shape-full);
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
  font-family: var(--vp-font-family-mono);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.catur-features {
  margin: 0.2rem 0 0;
  color: var(--md-primary);
  font-size: 0.74rem;
  line-height: 1.55;
}

.catur-notes {
  margin: 0.28rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.73rem;
  line-height: 1.5;
}

.catur-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.32rem;
  margin-top: 0.48rem;
}

.catur-tags span {
  padding: 0.12rem 0.42rem;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface-variant);
  font-size: 0.62rem;
  line-height: 1.45;
}

.catur-tags .catur-more-tags {
  background: transparent;
  color: var(--md-on-surface-variant);
}

.catur-side {
  display: grid;
  justify-items: end;
  gap: 0.55rem;
  min-width: 0;
}

.catur-account {
  color: var(--md-on-surface-variant);
  font-size: 0.65rem;
  line-height: 1.45;
  text-align: right;
}

.catur-visit {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.68rem;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface);
  font-size: 0.72rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--md-duration-short) var(--md-ease-standard),
    color var(--md-duration-short) var(--md-ease-standard);
}

.catur-visit:hover {
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
  text-decoration: none;
}

.catur-visit svg {
  width: 13px;
  height: 13px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.catur-empty {
  display: grid;
  justify-items: center;
  gap: 0.55rem;
  padding: 3.5rem 1rem;
  border: 1px dashed var(--md-outline-variant);
  border-radius: var(--md-shape-xl);
  color: var(--md-on-surface-variant);
  text-align: center;
}

.catur-empty strong {
  color: var(--md-on-surface);
  font-size: 1rem;
}

.catur-empty span {
  font-size: 0.82rem;
}

.catur-empty button {
  margin-top: 0.5rem;
  padding: 0.5rem 0.85rem;
  border: 0;
  border-radius: var(--md-shape-full);
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
  cursor: pointer;
}

.catur-footer {
  display: grid;
  gap: 0.35rem;
  padding: 1.1rem 0.2rem 0;
  color: var(--md-on-surface-variant);
  font-size: 0.72rem;
  line-height: 1.6;
}

.catur-footer p {
  margin: 0;
}

.catur-footer code {
  color: var(--md-primary);
  font-size: 0.68rem;
}

.catur-history {
  opacity: 0.8;
}

.catur-history a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

@media (max-width: 720px) {
  .catur-hero-main {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.1rem;
  }

  .catur-stats {
    gap: 1.2rem;
  }

  .catur-row {
    grid-template-columns: 38px minmax(0, 1fr);
    gap: 0.65rem;
    padding: 0.95rem 0.25rem;
  }

  .catur-mark {
    width: 36px;
    height: 36px;
    border-radius: 11px;
    font-size: 0.7rem;
  }

  .catur-side {
    grid-column: 2;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    justify-items: start;
    gap: 0.65rem;
  }

  .catur-account {
    text-align: left;
  }

  .catur-results-heading span:last-child {
    display: none;
  }
}

@media (max-width: 420px) {
  .catur-eyebrow {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.25rem;
  }

  .catur-side {
    grid-template-columns: 1fr;
    gap: 0.45rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .catur-search,
  .catur-filters button,
  .catur-row,
  .catur-visit {
    transition: none;
  }
}
</style>