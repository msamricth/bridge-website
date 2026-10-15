<template>
  <a
    ref="buttonEl"
    :href="href"
    :target="target"
    :aria-label="ariaLabel || label"
    role="button"
    class="group/cta relative inline-flex cursor-pointer items-center justify-center overflow-visible font-black uppercase tracking-[0.08em] transition-colors duration-300"
    :class="[toneClasses, sizeClasses]"
    @mouseenter="handleHoverIn"
    @mouseleave="handleHoverOut"
    @click.prevent="handleClick"
  >
    <span ref="labelEl" class="relative z-20 flex items-center justify-center gap-1" :class="labelSizeClasses">
      <span
        v-for="(word, index) in wordsForRender"
        :key="`${word}-${index}`"
        :ref="setWordRef"
        class="primary-word font-heading"
        :class="colors.text"
      >
        {{ word }}
      </span>
    </span>

    <svg viewBox="0 0 360 64" class="pointer-events-none absolute h-full w-full overflow-visible">
      <path
        ref="mainPath"
        :class="[colors.text, colors.background !== 'none' ? colors.background : '']"
        :fill="colors.background === 'none' ? 'none' : colors.background"
        stroke="currentColor"
        stroke-width="4"
        stroke-linejoin="round"
        stroke-linecap="round"
        d="M 0 32 C 0 14.3269 14.3269 0 32 0 H 328 C 345.6731 0 360 14.3269 360 32 C 360 49.6731 345.6731 64 328 64 H 32 C 14.3269 64 0 49.6731 0 32 Z"
      />
      <path
        ref="tailPath"
        class="opacity-0"
        fill="currentColor"
        d="M 0 32 C 0 14.3269 14.3269 0 32 0 H 328 C 345.6731 0 360 14.3269 360 32 C 360 49.6731 345.6731 64 328 64 H 32 C 14.3269 64 0 49.6731 0 32 Z"
      />
    </svg>
  </a>
</template>

<script setup>
import { computed, nextTick, onBeforeUpdate, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'

const props = defineProps({
  href: {
    type: String,
    default: '#'
  },
  label: {
    type: String,
    required: true
  },
  target: {
    type: String,
    default: '_self'
  },
  ariaLabel: {
    type: String,
    default: ''
  },
  tone: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'medium',
    validator: value => ['medium', 'large'].includes(value)
  },
  onClick: {
    type: Function,
    default: null
  },
  colors: {
    type: Object,
    default: () => ({
      background: 'none',
      text: 'text-cream',
    })
  }
})

const emit = defineEmits(['click'])

const buttonEl = ref(null)
const labelEl = ref(null)
const mainPath = ref(null)
const tailPath = ref(null)
const wordEls = ref([])

let timeline = null
let activeTL = null
let queuedTextReset = null
let wordTL = null

const isReducedMotion = computed(() => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

const toneClasses = computed(() => {
  if (props.tone === 'ink') {
    return 'text-plum hover:text-coral focus-visible:text-coral'
  }
  if (props.tone === 'secondary') {
    return 'text-cream hover:text-yellow focus-visible:text-yellow'
  }
  return 'text-yellow hover:text-coral focus-visible:text-coral'
})

const wordsForRender = computed(() => props.label.trim().split(/\s+/))

const sizeClasses = computed(() => {
  if (props.size === 'large') {
    // 360 × 64
    return 'h-[4rem] w-[22.5rem]'
  }

  // 270 × 48 default
  return 'h-[3rem] w-[16.875rem]'
})

const labelSizeClasses = computed(() => {
  if (props.size === 'large') {
    return 'text-xs sm:text-sm'
  }

  return 'text-[0.625rem] sm:text-xs'
})

const mainShapes = [
  'M 0 32 C 0 14.3269 14.3269 0 32 0 H 328 C 345.6731 0 360 14.3269 360 32 C 360 49.6731 345.6731 64 328 64 H 32 C 14.3269 64 0 49.6731 0 32 Z',
  'M 0 32 C 0 14.3269 20.2708 0 45.2761 0 H 139.7639 C 166.0539 0 191.573 5.6633 215.6256 13.1645 C 231.6832 18.1723 250.6075 22.7563 266.6871 23.0244 C 283.1941 23.2996 302.654 19.1261 319.5188 14.2596 C 337.8721 8.9642 360 17.9897 360 32 C 360 46.0103 337.8721 55.0358 319.5188 49.7404 C 302.6529 44.8739 283.1941 40.7004 266.6871 40.9756 C 250.6075 41.2437 231.6832 45.8277 215.6256 50.8355 C 191.573 58.3367 166.0539 64 139.7639 64 H 45.2761 C 20.2708 64 0 49.6731 0 32 Z',
  'M 0 32.0002 C 0 14.327 14.3269 0.0001 32 0.0001 H 125.4092 C 143.2833 0.0001 176.6871 0 184.4172 0.0002 C 212.0245 18.2102 281.5951 32.0002 281.5951 32.0002 C 281.5951 32.0002 216.4417 42.927 181.1043 64.0002 C 181.1043 64.0002 143.4633 64.0002 125.9117 64.0002 H 32 C 14.3269 64.0002 0 49.6732 0 32.0002 Z',
  'M 0 32 C 0 14.3269 14.3269 0 32 0 H 125.4092 C 143.2833 0 216.1171 0.4078 232.602 5.4634 C 263.435 14.9194 249.0184 32.3902 249.0184 32.3902 C 249.0184 32.3902 263.393 50.4865 232.602 59.7073 C 216.3578 64.5719 143.4633 64 125.9117 64 H 32 C 14.3269 64 0 49.6731 0 32 Z',
  'M 0 32.0005 C 0 14.3275 14.3269 0.0006 32 0.0006 H 125.4092 C 143.2833 0.0006 244.6012 0.0006 244.6012 0.0006 C 255.092 9.7564 255.092 32 255.092 32 C 255.092 32 256.1963 51.1225 244.6012 64.0005 C 244.6012 64.0005 143.4633 64.0005 125.9117 64.0005 H 32 C 14.3269 64.0005 0 49.6737 0 32.0005 Z',
  'M 0 32 C 0 14.3269 14.3269 0 32 0 H 125.4092 C 143.2833 0 262.2699 0 262.2699 0 V 64 C 262.2699 64 143.4633 64 125.9117 64 H 32 C 14.3269 64 0 49.6731 0 32 Z'
]

const tailShapes = [
  null,
  null,
  'M 282.1472 32.0002 C 299.2417 31.7167 319.1422 25.2748 335.9694 18.2102 C 351.4042 11.73 373.1753 19.1685 373.1753 31.8571 C 373.1753 44.4635 351.6802 51.9109 336.2621 45.5725 C 319.3741 38.6299 299.3411 32.2721 282.1472 32.0002 Z',
  'M 263.9264 32.7394 C 280.9314 32.4579 265.5751 14.562 282.314 7.545 C 297.6681 1.1086 354.4785 19.9945 354.4785 32.5974 C 354.4785 45.1186 297.6515 61.9038 282.314 55.6083 C 265.5144 48.7125 281.0297 33.0096 263.9264 32.7394 Z',
  'M 263.9264 32.7395 C 263.9264 32.7395 265.5751 10.5291 282.314 3.5122 C 297.6681 -2.9243 354.4785 19.9945 354.4785 32.5974 C 354.4785 45.1187 297.6515 66.3931 282.314 60.0976 C 265.5144 53.2018 263.9264 32.7395 263.9264 32.7395 Z',
  'M 275.6915 1.1707 L 354.4807 32.5968 L 275.6904 62.8293 L 275.6915 1.1707 Z'
]

const activeMainShapes = [
  'M 0 32.5565 C 0 14.8834 19.5797 0.5565 43.7326 0.5565 C 49.6731 0.5565 68.7865 4.0998 85.0307 4.0688 C 100.9185 4.0385 109.4695 0.5565 125.4092 0.5565 C 141.3497 0.5565 172.4687 6.2565 205.3988 5.6299 C 234.4671 5.0767 259.6815 -2.0051 262.2699 0.5565 C 267.7914 6.02 268.8957 59.8736 262.2699 64.5565 C 255.6442 69.2394 222.4314 59.0931 185.5215 59.0931 C 158.8572 59.0931 141.3497 64.9467 125.9117 64.5565 C 110.4736 64.1662 101.2786 59.1142 85.0307 59.0931 C 68.6227 59.0717 67.8854 64.5565 43.7326 64.5565 C 14.3269 64.5565 0 50.2296 0 32.5565 Z',
  'M 0 33.2716 C 0 15.5986 19.5797 1.2717 43.7326 1.2717 C 49.6731 1.2717 66.8098 5.1743 85.0307 1.2717 C 100.2357 -1.985 111.0534 4.0035 126.9939 4.0035 C 142.9344 4.0035 173.573 1.8984 206.5031 1.2717 C 235.5714 0.7185 259.6815 -1.2899 262.2699 1.2717 C 267.7914 6.7352 268.8957 60.5888 262.2699 65.2716 C 255.6442 69.9546 224.64 65.2716 187.7301 65.2716 C 161.0658 65.2716 144.0883 64.4912 128.6503 64.1009 C 113.2123 63.7107 100.5486 68.6754 85.0307 65.2716 C 69.0184 61.7596 67.8854 65.2716 43.7326 65.2716 C 14.3269 65.2716 0 50.9448 0 33.2716 Z'
]

const activeTailShapes = [
  'M 275.6915 1.7272 C 278.8344 0.5565 354.4807 30.628 354.4807 33.1533 C 354.4807 35.6787 281.382 64.9465 275.6904 63.3858 C 270 61.825 272.5476 2.898 275.6915 1.7272 Z',
  'M 275.6915 2.4424 C 298.7117 13.2683 354.4785 24.9756 354.4807 33.8685 C 354.4829 42.7614 308.0982 49.1707 275.6904 64.1009 C 279.3865 50.3415 272.7607 4.6829 275.6915 2.4424 Z'
]

function setWordRef(el) {
  if (el) wordEls.value.push(el)
}

onBeforeUpdate(() => {
  wordEls.value = []
})

async function setupButton() {
  await nextTick()
  if (!mainPath.value || !tailPath.value || !labelEl.value || isReducedMotion.value) return

  timeline?.kill()
  activeTL?.kill()

  timeline = gsap.timeline({ paused: true })
  activeTL = gsap.timeline({ paused: true })

  mainShapes.forEach((shape, index) => {
    let staggerAt = index * 0.2

    if (index === 3) {
      timeline.to(tailPath.value, { autoAlpha: 1, duration: 0 }, 0.48)
    }

    if (index === 4) staggerAt = 0.64
    if (index === 5) staggerAt = 1

    timeline.to(
      mainPath.value,
      {
        morphSVG: { shape, shapeIndex: 0 },
        duration: 0.2,
        ease: 'power1.out'
      },
      staggerAt
    )

    if (tailShapes[index]) {
      timeline.to(
        tailPath.value,
        {
          morphSVG: { shape: tailShapes[index], shapeIndex: 0 },
          duration: 0.2,
          ease: 'power1.out'
        },
        staggerAt
      )
    }
  })

  activeMainShapes.forEach((shape, index) => {
    const staggerAt = index * 0.06
    activeTL.to(
      mainPath.value,
      {
        morphSVG: { shape, shapeIndex: 0 },
        duration: 0.06,
        ease: 'power1.out'
      },
      staggerAt
    )
    activeTL.set(tailPath.value, { autoAlpha: 1 }, staggerAt)
    activeTL.to(
      tailPath.value,
      {
        morphSVG: { shape: activeTailShapes[index], shapeIndex: 0 },
        duration: 0.06,
        ease: 'power1.out'
      },
      staggerAt
    )
  })

  activeTL.call(() => {
    activeTL.reverse()
  }, null, 0.12)
}

function wordNudgeAnimation() {
  if (!wordEls.value.length || !labelEl.value) return

  wordTL?.kill()
  gsap.killTweensOf(labelEl.value)
  gsap.killTweensOf(wordEls.value)
  gsap.set(wordEls.value, { x: 0, y: 0, rotate: 0, scale: 1 })

  wordTL = gsap
    .timeline({
      onComplete: () => {
        // Reset words as part of hover-in sequence only.
        gsap.set(wordEls.value, { clearProps: 'x,y,rotate,scale,transform' })
        wordTL = null
      }
    })
    .fromTo(
      wordEls.value,
      { x: 0 },
      {
        x: -8,
        duration: 0.12,
        stagger: 0.05,
        ease: 'power1.out'
      },
      0.2
    )
    .fromTo(
      labelEl.value,
      { letterSpacing: 0 },
      {
        letterSpacing: -1,
        duration: 0.15,
        ease: 'none',
        autoRound: false
      },
      0.26
    )
    .to(
      wordEls.value,
      {
        x: 0,
        duration: 0.2,
        stagger: 0.05,
        ease: 'power2.out'
      },
      0.43
    )
    .to(
      labelEl.value,
      {
        letterSpacing: 0,
        duration: 0.2,
        ease: 'none',
        autoRound: false
      },
      '-=0.2'
    )
    

  gsap.to(labelEl.value, {
    paddingRight: '4.5rem',
    duration: 0.2,
    ease: 'back.inOut(0.7)',
    autoRound: false,
    overwrite: 'auto'
  })
}

function runMainAnimation() {
  if (!timeline) return
  timeline.timeScale(1)
  timeline.play(0)
  wordNudgeAnimation()
}

function wordSquishInOnHoverOut() {
  if (!wordEls.value.length) return

  wordTL?.kill()
  wordTL = null
  gsap.killTweensOf(wordEls.value)

  gsap.to(wordEls.value, {
    x: -8,
    duration: 0.12,
    stagger: 0.05,
    ease: 'power1.out',
    overwrite: 'auto'
  })
}

function clearLabelStyles() {
  if (labelEl.value) {
    gsap.killTweensOf(labelEl.value)
    gsap.to(labelEl.value, {
      paddingRight: 0,
      duration: 0.3,
      ease: 'power2.out',
      autoRound: false,
      overwrite: 'auto',
      onComplete: () => {
        gsap.set(labelEl.value, { clearProps: 'all' })
      }
    })
  }
}

function navigateAfterAnimation() {
  if (props.onClick) {
    props.onClick()
    return
  }

  emit('click')

  if (!props.href) return

  if (props.href.startsWith('#')) {
    const targetEl = document.querySelector(props.href)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
  }

  if (props.target === '_blank') {
    window.open(props.href, '_blank', 'noopener,noreferrer')
    return
  }

  window.location.href = props.href
}

function handleHoverIn() {
  if (isReducedMotion.value || window.innerWidth < 992 || !timeline) return
  if (queuedTextReset) {
    queuedTextReset.kill()
    queuedTextReset = null
  }
  runMainAnimation()
}

function handleHoverOut() {
  if (isReducedMotion.value || window.innerWidth < 992 || !timeline) return
  timeline.timeScale(1)
  wordSquishInOnHoverOut()
  timeline.reverse()
  if (queuedTextReset) queuedTextReset.kill()
  queuedTextReset = gsap.delayedCall(0.9, () => {
    clearLabelStyles()
    queuedTextReset = null
  })
}

function handleClick() {
  if (isReducedMotion.value) {
    navigateAfterAnimation()
    return
  }

  if (window.innerWidth < 992 || !timeline) {
    runMainAnimation()
    gsap.delayedCall(0.45, navigateAfterAnimation)
    return
  }

  activeTL?.play(0)

  gsap.delayedCall(0.5, navigateAfterAnimation)
}

onMounted(async () => {
  gsap.registerPlugin(MorphSVGPlugin)
  await setupButton()
})

onUnmounted(() => {
  if (queuedTextReset) queuedTextReset.kill()
  wordTL?.kill()
  timeline?.kill()
  activeTL?.kill()
})
</script>

<style scoped>
.primary-word {
  display: inline-block;
  will-change: transform;
}
</style>