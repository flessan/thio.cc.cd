<script setup lang="ts">
import { computed, ref } from 'vue'
import directory from '../../../data/chess-directory.json'

type Platform = (typeof directory.platforms)[number]

const query = ref('')
const activeCategory = ref('all')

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
      ...platform.category.map((id) => categoryLabel(id))
    ]
      .join(' ')
      .toLocaleLowerCase()

    return searchable.includes(term)
  })
})

function categoryLabel(id: string): string {
  return directory.categories.find((category) => category.id === id)?.label ?? id
}

function destination(platform: Platform): string {
  return platform.my_profile_url.trim() || platform.url
}

function actionLabel(platform: Platform): string {
  return platform.my_profile_url.trim() ? 'My profile' : 'Visit service'
}

function hideBrokenLogo(event: Event): void {
  if (event.currentTarget instanceof HTMLImageElement) {
    event.currentTarget.hidden = true
  }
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
        <div class="catur-intro">
          <h1>Find your next game.</h1>
          <p>
            A little corner for the places where I play, learn, explore, and follow chess.
          </p>
        </div>

        <div class="catur-stats" aria-label="Directory size">
          <div>
            <strong>{{ directory.platforms.length }}</strong>
            <span>active services</span>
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
          placeholder="Search platforms, features, or categories..."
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
        <span>Choose a service to open its website or your saved profile.</span>
      </div>

      <div v-if="visiblePlatforms.length" class="catur-grid">
        <a
          v-for="platform in visiblePlatforms"
          :key="platform.id"
          class="catur-card"
          :href="destination(platform)"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="actionLabel(platform) + ': ' + platform.name"
        >
          <div class="catur-logo-placeholder" aria-hidden="true">
            <span class="catur-logo-inner">
              <img
                :src="platform.logo_url"
                :alt="''"
                loading="lazy"
                decoding="async"
                @error="hideBrokenLogo"
              />
            </span>
          </div>

          <div class="catur-card-body">
            <div class="catur-card-heading">
              <h2>{{ platform.name }}</h2>
              <span v-if="platform.my_profile_url" class="catur-profile-set">Akunku</span>
            </div>

            <p class="catur-features">{{ platform.features.slice(0, 4).join(' · ') }}</p>
            <p class="catur-notes">{{ platform.notes }}</p>

            <div class="catur-card-bottom">
              <span class="catur-kind">{{ categoryLabel(platform.category[0]) }}</span>
              <span class="catur-visit">
                {{ actionLabel(platform) }}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </div>
          </div>
        </a>
      </div>

      <div v-else class="catur-empty">
        <strong>No chess services found.</strong>
        <span>Try another name, feature, or category.</span>
        <button type="button" @click="query = ''; activeCategory = 'all'">Reset filters</button>
      </div>
    </section>

    <footer class="catur-footer">
      <p>
        Personal links are managed in <code>data/chess-directory.json</code>.
        Set <code>logo_url</code> to customize a service logo, and fill in
        <code>my_profile_url</code> to make a card open your own account.
      </p>

      <details v-if="directory.unavailable_services?.length" class="catur-unavailable">
        <summary>
          {{ directory.unavailable_services.length }}
          temporarily unavailable
        </summary>
        <div v-for="item in directory.unavailable_services" :key="item.id" class="catur-unavailable-item">
          <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
          <span>HTTP {{ item.observed_http_status }} · checked {{ item.last_checked }}</span>
          <p>{{ item.notes }}</p>
        </div>
      </details>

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
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: clamp(1.25rem, 4vw, 2.8rem) clamp(1rem, 3vw, 1.8rem) 4rem;
  color: var(--md-on-surface);
}

.catur-hero {
  padding: 0 0 1.8rem;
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
  margin-top: 1.35rem;
}

.catur-intro {
  min-width: 0;
}

.catur-hero h1 {
  margin: 0;
  color: var(--md-on-surface);
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  font-weight: 650;
  letter-spacing: -0.07em;
  line-height: 1.02;
}

.catur-hero p {
  max-width: 42rem;
  margin: 0.85rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.98rem;
  line-height: 1.65;
}

.catur-stats {
  display: flex;
  flex: none;
  gap: 1.5rem;
  padding-bottom: 0.18rem;
}

.catur-stats div {
  display: grid;
  gap: 0.12rem;
}

.catur-stats strong {
  font-size: 1.55rem;
  font-weight: 650;
  letter-spacing: -0.06em;
  font-variant-numeric: tabular-nums;
}

.catur-stats span {
  color: var(--md-on-surface-variant);
  font-size: 0.7rem;
}

.catur-controls {
  padding: 1.35rem 0 0.65rem;
}

.catur-search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 54px;
  padding: 0 1rem;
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
  font-size: 0.9rem;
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

.catur-filters {
  display: flex;
  gap: 0.48rem;
  overflow-x: auto;
  padding: 0.9rem 0 0.45rem;
  scrollbar-width: thin;
  scrollbar-color: var(--md-outline-variant) transparent;
}

.catur-filters button {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.48rem;
  min-height: 37px;
  padding: 0.35rem 0.76rem;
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
  min-width: 1.2rem;
  padding: 0.05rem 0.2rem;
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
  padding-top: 0.85rem;
}

.catur-results-heading {
  padding: 0 0.15rem 0.85rem;
  font-size: 0.65rem;
  letter-spacing: 0.02em;
  text-transform: none;
}

.catur-results-heading span:first-child {
  color: var(--md-on-surface);
  font-weight: 700;
}

.catur-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: 1rem;
}

.catur-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--md-outline-variant);
  border-radius: 24px;
  background: var(--md-surface-container-low);
  color: var(--md-on-surface);
  text-decoration: none;
  transition:
    border-color var(--md-duration-short) var(--md-ease-standard),
    background-color var(--md-duration-short) var(--md-ease-standard),
    box-shadow var(--md-duration-medium) var(--md-ease-standard),
    transform var(--md-duration-medium) var(--md-ease-spring);
}

.catur-card:hover {
  border-color: color-mix(in srgb, var(--md-primary) 38%, var(--md-outline-variant));
  background: var(--md-surface-container);
  box-shadow: var(--md-elevation-2);
  color: var(--md-on-surface);
  text-decoration: none;
  transform: translateY(-3px);
}

.catur-card:focus-visible {
  outline: 3px solid var(--md-primary);
  outline-offset: 3px;
}

.catur-logo-placeholder {
  display: grid;
  width: 100%;
  aspect-ratio: 1 / 1;
  flex: none;
  place-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--md-outline-variant);
  background: var(--md-surface-container-high);
}

.catur-logo-inner {
  display: block;
  width: 84%;
  aspect-ratio: 1 / 1;
  border: 1px solid color-mix(in srgb, var(--md-on-surface-variant) 12%, transparent);
  border-radius: 21%;
  background: var(--md-surface-container-highest);
  transform: scale(1);
  transform-origin: 50% 60%;
}

.catur-logo-inner img {
  display: block;
  width: 100%;
  height: 100%;
  padding: 10%;
  object-fit: contain;
}

.catur-card:hover .catur-logo-inner,
.catur-card:focus-visible .catur-logo-inner {
  animation: catur-logo-wiggle 640ms var(--md-ease-spring) both;
}

@keyframes catur-logo-wiggle {
  0% { transform: rotate(0deg) scale(1); }
  18% { transform: rotate(-7deg) scale(1.13); }
  38% { transform: rotate(6deg) scale(1.18); }
  58% { transform: rotate(-4deg) scale(1.16); }
  76% { transform: rotate(2deg) scale(1.12); }
  100% { transform: rotate(0deg) scale(1.14); }
}

.catur-card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: 1rem 1rem 0.95rem;
}

.catur-card-heading {
  display: flex;
  width: 100%;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.catur-card-heading h2 {
  min-width: 0;
  margin: 0;
  color: var(--md-on-surface);
  font-size: 0.98rem;
  font-weight: 680;
  letter-spacing: -0.025em;
  line-height: 1.35;
}

.catur-profile-set {
  padding: 0.12rem 0.38rem;
  border-radius: var(--md-shape-full);
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
  font-family: var(--vp-font-family-mono);
  font-size: 0.55rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.catur-features {
  display: -webkit-box;
  overflow: hidden;
  width: 100%;
  margin: 0.42rem 0 0;
  color: var(--md-primary);
  font-size: 0.72rem;
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.catur-notes {
  display: -webkit-box;
  overflow: hidden;
  width: 100%;
  margin: 0.4rem 0 0;
  color: var(--md-on-surface-variant);
  font-size: 0.72rem;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.catur-card-bottom {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 0.9rem;
}

.catur-kind {
  overflow: hidden;
  max-width: 55%;
  padding: 0.18rem 0.52rem;
  border-radius: var(--md-shape-full);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface-variant);
  font-size: 0.62rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.catur-visit {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.28rem;
  color: var(--md-primary);
  font-size: 0.71rem;
  font-weight: 700;
  white-space: nowrap;
}

.catur-visit svg {
  width: 13px;
  height: 13px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  transition: transform var(--md-duration-short) var(--md-ease-standard);
}

.catur-card:hover .catur-visit svg {
  transform: translate(2px, -2px);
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
  gap: 0.65rem;
  padding: 1.25rem 0.15rem 0;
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

.catur-unavailable {
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-lg);
  background: var(--md-surface-container-low);
}

.catur-unavailable summary {
  color: var(--md-on-surface-variant);
  cursor: pointer;
  font-weight: 650;
}

.catur-unavailable-item {
  padding-top: 0.8rem;
}

.catur-unavailable-item a {
  color: var(--md-primary);
  font-weight: 700;
}

.catur-unavailable-item span {
  margin-left: 0.55rem;
  color: var(--md-on-surface-variant);
  font-family: var(--vp-font-family-mono);
  font-size: 0.63rem;
}

.catur-unavailable-item p {
  margin: 0.3rem 0 0;
}

.catur-history {
  opacity: 0.8;
}

.catur-history a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

@media (max-width: 1100px) {
  .catur-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .catur-hero-main {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.1rem;
  }

  .catur-stats {
    gap: 1.2rem;
  }

  .catur-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
  }

  .catur-card-body {
    padding: 0.85rem 0.85rem 0.9rem;
  }
}

@media (max-width: 460px) {
  .catur-eyebrow,
  .catur-results-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.25rem;
  }

  .catur-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.65rem;
  }

  .catur-card-body {
    padding: 0.72rem;
  }

  .catur-card-heading h2 {
    font-size: 0.9rem;
  }

  .catur-features,
  .catur-notes {
    font-size: 0.67rem;
  }

  .catur-card-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.5rem;
  }
}

@media (max-width: 340px) {
  .catur-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .catur-search,
  .catur-filters button,
  .catur-card,
  .catur-visit svg {
    transition: none;
  }

  .catur-card:hover {
    transform: none;
  }

  .catur-card:hover .catur-logo-inner,
  .catur-card:focus-visible .catur-logo-inner {
    animation: none;
  }
}
</style>
