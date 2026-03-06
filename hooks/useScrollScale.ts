"use client"

import { useEffect, useRef, useState } from "react"

interface UseScrollScaleOptions {
  minScale?: number
  maxScale?: number
  startOffset?: number
  endOffset?: number
}

export function useScrollScale({
  minScale = 0.8,
  maxScale = 1.2,
  startOffset = 0,
  endOffset = 400,
}: UseScrollScaleOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(minScale)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const elementRect = ref.current.getBoundingClientRect()
      const elementTop = elementRect.top
      const windowHeight = window.innerHeight

      // Calculate how far down the element is in the viewport
      // When element is at bottom of screen, progress = 0
      // When element is at top of screen, progress = 1
      const progress = Math.max(0, Math.min(1, (windowHeight - elementTop) / (windowHeight + elementRect.height)))

      // Calculate scale based on progress
      const newScale = minScale + (maxScale - minScale) * progress

      setScale(newScale)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [minScale, maxScale])

  return { ref, scale }
}
