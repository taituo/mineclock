import { useEffect, useCallback, useRef } from 'react'
import { normalizeTime } from '../types'

interface UseDragProps {
  t: number
  dragging: boolean
  dragHand: 'minute' | 'hour' | null
  setTime: (t: number) => void
  endDrag: () => void
  snapMinutes?: 1 | 5
  containerRef: React.RefObject<HTMLElement | null>
  hourOverflow?: boolean
}

export const useDrag = ({
  t,
  dragging,
  dragHand,
  setTime,
  endDrag,
  snapMinutes = 5,
  containerRef,
  hourOverflow = false,
}: UseDragProps) => {
  const pointerIdRef = useRef<number | null>(null)
  const prevMinutesRef = useRef<number>(t % 60)
  
  const getAngleFromPointer = useCallback((clientX: number, clientY: number): number => {
    const el = containerRef.current
    if (!el) return 0
    
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    
    const dx = clientX - cx
    const dy = clientY - cy
    
    let angle = Math.atan2(dx, -dy) * (180 / Math.PI)
    if (angle < 0) angle += 360
    
    return angle
  }, [containerRef])

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!dragging || !dragHand) return
    
    const angle = getAngleFromPointer(e.clientX, e.clientY)
    
    if (dragHand === 'minute') {
      let newMinutes = Math.round((angle / 360) * 60)
      if (snapMinutes === 5) {
        newMinutes = Math.round(newMinutes / 5) * 5
      }
      newMinutes = newMinutes % 60
      
      const currentHour = Math.floor(t / 60)
      const prevMin = prevMinutesRef.current
      
      let hourDelta = 0
      if (hourOverflow) {
        if (prevMin > 45 && newMinutes < 15) hourDelta = 1
        else if (prevMin < 15 && newMinutes > 45) hourDelta = -1
      }
      
      prevMinutesRef.current = newMinutes
      setTime(normalizeTime((currentHour + hourDelta) * 60 + newMinutes))
    } else {
      let newHour = Math.round((angle / 360) * 12)
      if (newHour === 0) newHour = 12
      
      const currentMinutes = t % 60
      const currentHour24 = Math.floor(t / 60)
      
      const option1 = newHour
      const option2 = newHour + 12
      
      const diff1 = Math.abs(option1 - currentHour24)
      const diff2 = Math.abs(option2 - currentHour24)
      
      const finalHour = diff1 <= diff2 ? option1 : option2
      setTime(normalizeTime(finalHour * 60 + currentMinutes))
    }
  }, [dragging, dragHand, t, setTime, snapMinutes, hourOverflow, getAngleFromPointer])

  const handlePointerUp = useCallback(() => {
    if (dragging) {
      if (pointerIdRef.current !== null && containerRef.current) {
        containerRef.current.releasePointerCapture(pointerIdRef.current)
        pointerIdRef.current = null
      }
      endDrag()
    }
  }, [dragging, endDrag, containerRef])

  useEffect(() => {
    if (dragging) {
      prevMinutesRef.current = t % 60
    }
  }, [dragging, t])

  useEffect(() => {
    if (dragging) {
      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
      
      return () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', handlePointerUp)
      }
    }
  }, [dragging, handlePointerMove, handlePointerUp])
}
