<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import WorkspaceIcon from './WorkspaceIcon.vue'
import WeatherIcon from './WeatherIcon.vue'
import { islandColour } from '../../kerja/region'
import {
  buildWeatherProvincePaths,
  projectWeatherPoint,
  WEATHER_MAP_VIEWBOX
} from '../../kerja/weather-map'
import type { WeatherKind } from '../../kerja/bmkg'

const props = defineProps<{
  location: string
  province: string
  latitude: number | null
  longitude: number | null
  kind: WeatherKind
  temperature: number
  description: string
}>()

const loading = ref(true)
const unavailable = ref(false)
const provincePaths = ref<ReturnType<typeof buildWeatherProvincePaths>>([])
const point = computed(() => projectWeatherPoint(props.latitude, props.longitude))
const pointLabel = computed(() =>
  point.value
    ? `Forecast point for ${props.location}`
    : `Map of Indonesia. Coordinates are not available for ${props.location}.`
)

onMounted(async () => {
  try {
    const response = await fetch('/geo/indonesia-provinces.geojson', { cache: 'force-cache' })
    if (!response.ok) throw new Error(`Map data unavailable (${response.status})`)
    provincePaths.value = buildWeatherProvincePaths(await response.json())
    if (!provincePaths.value.length) throw new Error('The province map data is empty.')
  } catch {
    unavailable.value = true
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section class="kw-weather-map" aria-label="Weather location map">
    <header class="kw-weather-map-head">
      <div>
        <span class="kw-eyebrow">Forecast map</span>
        <strong>{{ location }}</strong>
        <span>{{ province }}</span>
      </div>
      <span class="kw-weather-map-kind" :data-kind="kind">
        <WeatherIcon :kind="kind" :size="19" />
        {{ temperature }}°
      </span>
    </header>

    <div class="kw-weather-map-stage">
      <svg
        v-if="provincePaths.length"
        :viewBox="WEATHER_MAP_VIEWBOX"
        role="img"
        :aria-label="pointLabel"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          v-for="path in provincePaths"
          :key="path.key"
          class="kw-weather-map-province"
          :d="path.d"
          :fill="islandColour(path.island)"
          :aria-label="path.name"
        />
        <g v-if="point" class="kw-weather-map-marker" aria-hidden="true">
          <circle :cx="point.x" :cy="point.y" r="17" class="kw-weather-map-halo" />
          <circle :cx="point.x" :cy="point.y" r="8" class="kw-weather-map-dot" />
          <circle :cx="point.x" :cy="point.y" r="3" class="kw-weather-map-core" />
        </g>
      </svg>
      <div v-else class="kw-weather-map-placeholder" role="status">
        <WorkspaceIcon :name="unavailable ? 'map' : 'loader'" :size="25" />
        <span>{{ unavailable ? 'Map preview unavailable' : 'Loading local map…' }}</span>
      </div>
      <div class="kw-weather-map-caption">
        <span v-if="point">
          <span class="kw-weather-map-key" aria-hidden="true" />
          Selected forecast point
        </span>
        <span v-else>BMKG coordinates unavailable for this point</span>
        <span v-if="loading">Loading</span>
        <span v-else>Local map · no map tiles</span>
      </div>
    </div>

    <p class="kw-weather-map-description">{{ description }}</p>
  </section>
</template>

<style scoped>
.kw-weather-map {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--md-shape-2xl);
  background: var(--md-surface-container-low);
}

.kw-weather-map-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 1rem 0.2rem;
}

.kw-weather-map-head > div {
  display: grid;
  min-width: 0;
  gap: 0.15rem;
}

.kw-weather-map-head strong {
  overflow: hidden;
  color: var(--md-on-surface);
  font-size: 0.88rem;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.kw-weather-map-head > div > span:last-child {
  color: var(--md-on-surface-variant);
  font-size: 0.72rem;
}

.kw-weather-map-kind {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.25rem;
  padding: 0.35rem 0.55rem;
  border-radius: var(--md-shape-full);
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
  font-size: 0.75rem;
  font-weight: 650;
}

.kw-weather-map-stage {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 165px;
  margin: 0.35rem 0.65rem 0;
  overflow: hidden;
  border-radius: var(--md-shape-lg);
  background: var(--md-surface-container-high);
}

.kw-weather-map-stage svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 220px;
}

.kw-weather-map-province {
  stroke: color-mix(in srgb, var(--md-on-surface) 55%, transparent);
  stroke-width: 0.55;
  stroke-linejoin: round;
  fill-opacity: 0.76;
  vector-effect: non-scaling-stroke;
}

.kw-weather-map-marker {
  transform-box: view-box;
}

.kw-weather-map-halo {
  fill: var(--md-primary);
  fill-opacity: 0.18;
}

.kw-weather-map-dot {
  fill: var(--md-primary);
  stroke: var(--md-surface);
  stroke-width: 2.2;
}

.kw-weather-map-core {
  fill: var(--md-on-primary);
}

.kw-weather-map-placeholder {
  display: grid;
  justify-items: center;
  gap: 0.45rem;
  min-height: 165px;
  align-content: center;
  color: var(--md-on-surface-variant);
  font-size: 0.75rem;
}

.kw-weather-map-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.35rem 0.7rem;
  padding: 0.45rem 0.75rem 0;
  color: var(--md-on-surface-variant);
  font-size: 0.62rem;
}

.kw-weather-map-caption > span:first-child {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.kw-weather-map-key {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--md-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-primary) 18%, transparent);
}

.kw-weather-map-description {
  margin: 0;
  padding: 0.35rem 0.85rem 0.85rem;
  color: var(--md-on-surface-variant);
  font-size: 0.74rem;
  line-height: 1.4;
}

@media (max-width: 900px) {
  .kw-weather-map-stage svg {
    max-height: 260px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kw-weather-map * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
