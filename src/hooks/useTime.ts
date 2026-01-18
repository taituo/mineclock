import { useState, useCallback, useRef } from 'react'
import type { TimeState } from '../types'
import { normalizeTime } from '../types'

export const useTime = (initialTime = 720) => {
  const [state, setState] = useState<TimeState>({
    t: initialTime,
    dragging: false,
    dragStartT: null,
    dragHand: null,
    isAnimating: false,
  })
  
  const animationRef = useRef<number | null>(null)
  const targetRef = useRef<number>(0)
  const directionRef = useRef<number>(1)

  const setTime = useCallback((newT: number) => {
    setState(s => ({ ...s, t: normalizeTime(newT) }))
  }, [])

  const startDrag = useCallback((hand: 'minute' | 'hour') => {
    setState(s => ({
      ...s,
      dragging: true,
      dragStartT: s.t,
      dragHand: hand,
    }))
  }, [])

  const endDrag = useCallback(() => {
    setState(s => ({ ...s, dragging: false, dragHand: null }))
  }, [])

  const animateBy = useCallback((deltaMin: number, stepDelayMs = 35) => {
    setState(s => {
      if (s.isAnimating) return s
      
      targetRef.current = normalizeTime(s.t + deltaMin)
      directionRef.current = deltaMin > 0 ? 1 : -1
      
      const step = () => {
        setState(prev => {
          if (prev.t === targetRef.current) {
            return { ...prev, isAnimating: false }
          }
          const nextT = normalizeTime(prev.t + directionRef.current)
          animationRef.current = window.setTimeout(step, stepDelayMs)
          return { ...prev, t: nextT }
        })
      }
      
      animationRef.current = window.setTimeout(step, stepDelayMs)
      return { ...s, isAnimating: true, dragStartT: s.t }
    })
  }, [])

  const stopAnimation = useCallback(() => {
    if (animationRef.current) {
      clearTimeout(animationRef.current)
      animationRef.current = null
    }
    setState(s => ({ ...s, isAnimating: false }))
  }, [])

  const delta = state.dragStartT !== null ? state.t - state.dragStartT : 0

  return {
    ...state,
    delta,
    setTime,
    startDrag,
    endDrag,
    animateBy,
    stopAnimation,
  }
}
