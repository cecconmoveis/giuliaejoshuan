"use client"

import { useEffect, useMemo, useState } from "react"

interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
  ready: boolean
}

function getParts(target: Date, now: number): CountdownParts {
  const diff = target.getTime() - now

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, ready: true }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds, isPast: false, ready: true }
}

export function useCountdown(date: string | null) {
  const target = useMemo(() => (date ? new Date(date) : null), [date])
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    if (!target) {
      return
    }

    const tick = () => setNow(Date.now())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [target])

  if (!target || Number.isNaN(target.getTime())) {
    return null
  }

  if (now === null) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, ready: false }
  }

  return getParts(target, now)
}
