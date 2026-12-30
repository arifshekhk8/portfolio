import { useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

/** The drift is slow enough that 30 fps reads the same as 60 at half the cost. */
const FRAME_MS = 1000 / 30
/** How long the page can sit untouched before the scene settles. */
const IDLE_MS = 6000
/** Seconds the drift takes to ease to a stop, and to pick up again. */
const EASE_S = 1.2

const WAKE_EVENTS = ['pointermove', 'pointerdown', 'scroll', 'resize', 'keydown']

/**
 * Decides when the scene draws. The canvas runs with frameloop="demand", so
 * nothing renders unless this asks for it: at a capped rate while the visitor
 * is doing something, and not at all once they stop or leave the tab.
 *
 * It also owns the scene clock. `clockRef.time` only advances with rendered
 * frames, so the field slows to a stop and carries on from the same place
 * instead of jumping ahead by however long the page was left alone.
 */
export default function FrameDriver({ clockRef }) {
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    const clock = clockRef.current
    let raf = 0
    let lastDraw = 0
    let lastInput = performance.now()

    const tick = (now) => {
      clock.awake = now - lastInput < IDLE_MS
      if (!clock.awake && clock.speed === 0) {
        raf = 0
        return
      }
      // The 2 ms of slack stops a 60 Hz display from slipping to every third frame.
      if (now - lastDraw >= FRAME_MS - 2) {
        lastDraw = now
        invalidate()
      }
      raf = requestAnimationFrame(tick)
    }

    const wake = () => {
      lastInput = performance.now()
      if (!raf && !document.hidden) raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        wake()
      }
    }

    wake()
    WAKE_EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      WAKE_EVENTS.forEach((e) => window.removeEventListener(e, wake))
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [clockRef, invalidate])

  useFrame((_, delta) => {
    const clock = clockRef.current
    const dt = Math.min(delta, 0.05)
    const step = dt / EASE_S
    clock.speed = clock.awake
      ? Math.min(1, clock.speed + step)
      : Math.max(0, clock.speed - step)
    clock.time += dt * clock.speed
  })

  return null
}
