/**
 * Focused GSAP enhancements for thio.cc.cd.
 *
 * Existing page choreography remains on anime.js. This layer borrows selected
 * GSAP Vault patterns for the hero, blog imagery, category filters and links.
 * GSAP is loaded lazily from its CDN only on pages that use these hooks.
 */
import type { Router } from 'vitepress'
import { whenHydrated } from './hydration'

type TweenVars = Record<string, unknown>

type GsapContext = {
  revert: () => void
}

type GsapTimeline = {
  fromTo: (
    target: Element,
    fromVars: TweenVars,
    toVars: TweenVars,
    position?: number | string
  ) => GsapTimeline
  set: (target: Element, vars: TweenVars, position?: number | string) => GsapTimeline
}

type GsapApi = {
  registerPlugin: (...plugins: unknown[]) => void
  context: (callback: () => void, scope?: Element | Document) => GsapContext
  to: (target: Element, vars: TweenVars) => unknown
  set: (target: Element, vars: TweenVars) => unknown
  timeline: (vars?: TweenVars) => GsapTimeline
  killTweensOf: (target: Element) => void
}

declare global {
  interface Window {
    gsap?: GsapApi
    ScrollTrigger?: unknown
  }
}

const GSAP_CORE_URL = 'https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js'
const SCROLL_TRIGGER_URL =
  'https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js'

let gsapPromise: Promise<GsapApi | null> | null = null
let activeContext: GsapContext | null = null
let disposers: Array<() => void> = []
let animationFrame = 0
let generation = 0
let installed = false

function motionDisabled(): boolean {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motion === 'off'
  )
}

function loadScript(id: string, src: string, isReady: () => boolean): Promise<void> {
  if (isReady()) return Promise.resolve()

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error(`Unable to load ${src}`)), {
        once: true
      })
      return
    }

    const script = document.createElement('script')
    script.id = id
    script.src = src
    script.async = true
    script.crossOrigin = 'anonymous'
    script.addEventListener(
      'load',
      () => {
        script.dataset.loaded = 'true'
        resolve()
      },
      { once: true }
    )
    script.addEventListener(
      'error',
      () => reject(new Error(`Unable to load ${src}`)),
      { once: true }
    )
    document.head.appendChild(script)
  })
}

function loadGsap(): Promise<GsapApi | null> {
  if (window.gsap && window.ScrollTrigger) return Promise.resolve(window.gsap)
  if (!gsapPromise) {
    gsapPromise = (async () => {
      await loadScript('thio-gsap-core', GSAP_CORE_URL, () => Boolean(window.gsap))
      await loadScript(
        'thio-gsap-scrolltrigger',
        SCROLL_TRIGGER_URL,
        () => Boolean(window.ScrollTrigger)
      )
      if (!window.gsap || !window.ScrollTrigger) return null
      window.gsap.registerPlugin(window.ScrollTrigger)
      return window.gsap
    })().catch(() => null)
  }
  return gsapPromise
}

function teardown() {
  generation += 1
  if (animationFrame) {
    window.cancelAnimationFrame(animationFrame)
    animationFrame = 0
  }
  disposers.splice(0).forEach((dispose) => {
    try {
      dispose()
    } catch {
      // A removed route must never block the next one.
    }
  })
  activeContext?.revert()
  activeContext = null
}

function mountEffects(gsap: GsapApi) {
  teardown()
  if (motionDisabled()) return

  const root = document.querySelector<HTMLElement>('.VPContent') ?? document.body
  activeContext = gsap.context(() => {
    // A restrained, unpinned scroll parallax keeps the existing hero composition.
    const hero = root.querySelector<HTMLElement>('[data-gsap-parallax]')
    if (hero) {
      const travel = window.matchMedia('(max-width: 767px)').matches ? -14 : -32
      gsap.to(hero, {
        y: travel,
        ease: 'none',
        scrollTrigger: {
          trigger: hero.closest('[data-hero]') ?? hero,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.55
        }
      })
    }

    // Directional image aperture inspired by GSAP Vault's Image Clip Reveal.
    const closedClip =
      'polygon(0% 0%, 0% 42%, 6% 50%, 0% 58%, 0% 100%, 0% 0%)'
    const openClip = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%, 0% 0%)'
    root.querySelectorAll<HTMLElement>('[data-gsap-clip-reveal]').forEach((wrapper) => {
      const image = wrapper.querySelector<HTMLImageElement>('img')
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 88%',
          once: true
        }
      })
      timeline.fromTo(
        wrapper,
        { clipPath: closedClip },
        { clipPath: openClip, duration: 0.92, ease: 'expo.inOut' },
        0
      )
      if (image) {
        timeline.fromTo(
          image,
          { scale: 1.12 },
          { scale: 1, duration: 1.08, ease: 'power3.out' },
          0
        )
        timeline.set(image, { clearProps: 'transform' }, '>')
      }
      timeline.set(wrapper, { clearProps: 'clipPath' }, '>')
    })

    // Sliding marker for the existing blog category buttons.
    const tabs = root.querySelector<HTMLElement>('[data-gsap-tabs]')
    const indicator = tabs?.querySelector<HTMLElement>('[data-gsap-indicator]')
    if (tabs && indicator) {
      const placeIndicator = (animate: boolean) => {
        const active = tabs.querySelector<HTMLElement>('button.active, button[aria-pressed="true"]')
        if (!active) return
        const values = { x: active.offsetLeft, width: active.offsetWidth }
        if (animate) {
          gsap.to(indicator, {
            ...values,
            duration: 0.34,
            ease: 'power3.out',
            overwrite: 'auto'
          })
        } else {
          gsap.set(indicator, values)
        }
        tabs.classList.add('has-gsap-indicator')
      }

      const onClick = () => window.requestAnimationFrame(() => placeIndicator(true))
      const onResize = () => placeIndicator(false)
      tabs.addEventListener('click', onClick)
      window.addEventListener('resize', onResize)
      const resizeObserver =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => placeIndicator(false))
          : null
      resizeObserver?.observe(tabs)
      tabs.querySelectorAll('button').forEach((button) => resizeObserver?.observe(button))
      placeIndicator(false)

      disposers.push(() => {
        tabs.removeEventListener('click', onClick)
        window.removeEventListener('resize', onResize)
        resizeObserver?.disconnect()
        tabs.classList.remove('has-gsap-indicator')
        gsap.killTweensOf(indicator)
        indicator.style.removeProperty('transform')
        indicator.style.removeProperty('width')
      })
    }

    // A small directional underline on important calls to action and read links.
    root.querySelectorAll<HTMLAnchorElement>('[data-gsap-underline]').forEach((link) => {
      const enter = () => {
        link.style.setProperty('--gsap-underline-origin', 'left center')
        gsap.to(link, {
          '--gsap-underline-progress': 1,
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto'
        })
      }
      const leave = () => {
        if (link.contains(document.activeElement)) return
        link.style.setProperty('--gsap-underline-origin', 'right center')
        gsap.to(link, {
          '--gsap-underline-progress': 0,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto'
        })
      }
      link.addEventListener('pointerenter', enter)
      link.addEventListener('pointerleave', leave)
      link.addEventListener('focusin', enter)
      link.addEventListener('focusout', leave)
      disposers.push(() => {
        link.removeEventListener('pointerenter', enter)
        link.removeEventListener('pointerleave', leave)
        link.removeEventListener('focusin', enter)
        link.removeEventListener('focusout', leave)
        gsap.killTweensOf(link)
        link.style.removeProperty('--gsap-underline-origin')
        link.style.removeProperty('--gsap-underline-progress')
      })
    })
  }, root)
}

function scheduleMount() {
  if (motionDisabled()) {
    teardown()
    return
  }
  if (animationFrame) window.cancelAnimationFrame(animationFrame)
  const currentGeneration = ++generation
  animationFrame = window.requestAnimationFrame(() => {
    animationFrame = window.requestAnimationFrame(async () => {
      animationFrame = 0
      if (currentGeneration !== generation) return
      const hasHooks = document.querySelector(
        '[data-gsap-parallax], [data-gsap-clip-reveal], [data-gsap-tabs], [data-gsap-underline]'
      )
      if (!hasHooks) return
      const gsap = await loadGsap()
      if (!gsap || currentGeneration !== generation || motionDisabled()) return
      mountEffects(gsap)
    })
  })
}

/** Install once and compose with the existing anime.js route lifecycle. */
export function installGsapEffects(router?: Router) {
  if (typeof window === 'undefined' || installed) return
  installed = true

  const onMotionChange = () => {
    if (motionDisabled()) teardown()
    else scheduleMount()
  }
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener?.('change', onMotionChange)
  window.addEventListener('flessan:settings', onMotionChange)

  const start = () => whenHydrated(() => scheduleMount())
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true })
  } else {
    start()
  }

  if (!router) return
  const previousBefore = router.onBeforeRouteChange
  const previousAfter = router.onAfterRouteChanged

  router.onBeforeRouteChange = async (to: string) => {
    teardown()
    await previousBefore?.(to)
  }
  router.onAfterRouteChanged = async (to: string) => {
    await previousAfter?.(to)
    scheduleMount()
  }
}
