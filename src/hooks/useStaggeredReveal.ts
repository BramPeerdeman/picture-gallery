import { useEffect, useRef } from 'react'
import type { Photo } from '../types/index'

export function useStaggeredReveal(photos: Photo[]) {
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  useEffect(() => {
    const nodes = Array.from(cardRefs.current.values())

    // Reset all cards
    nodes.forEach(el => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(20px)'
    })

    // Stagger them back in
    nodes.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.45s ease, transform 0.45s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, i * 50)
    })
  }, [photos])

  function setRef(id: string) {
    return (el: HTMLDivElement | null) => {
      if (el) cardRefs.current.set(id, el)
      else cardRefs.current.delete(id)
    }
  }

  return { setRef }
}