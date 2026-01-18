import React, { useState, useRef, useEffect } from 'react'
import { ClockFace } from '../components/ClockFace'
import { DeltaPanel } from '../components/DeltaPanel'
import { useTime } from '../hooks/useTime'
import { useDrag } from '../hooks/useDrag'
import { lessonSteps } from '../data/lessonSteps'

// spec §6 - Opetus-välilehti
export const LessonPage: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const clockRef = useRef<HTMLDivElement>(null)
  
  const step = lessonSteps[stepIndex]
  const initialTime = step.id === 7 ? 16 * 60 + 40 : 0 // 16:40 viimeisessä tehtävässä
  
  const time = useTime(initialTime)
  
  useDrag({
    t: time.t,
    dragging: time.dragging,
    dragHand: time.dragHand,
    setTime: time.setTime,
    endDrag: time.endDrag,
    snapMinutes: 5,
    containerRef: clockRef,
  })

  // Tarkista ehto
  useEffect(() => {
    if (step.checkCondition && !feedback) {
      const passed = step.checkCondition(time.t, time.dragStartT ?? 0)
      if (passed && time.dragging === false && time.dragStartT !== null) {
        setFeedback(step.successMessage)
      }
    }
  }, [time.t, time.dragging, time.dragStartT, step, feedback])

  const handleNext = () => {
    if (stepIndex < lessonSteps.length - 1) {
      setStepIndex(stepIndex + 1)
      setFeedback(null)
      time.setTime(lessonSteps[stepIndex + 1].id === 7 ? 16 * 60 + 40 : 0)
    }
  }

  const handleStartDrag = (hand: 'minute' | 'hour', _e?: React.PointerEvent) => {
    if (hand === 'minute' && !step.allowMinute) return
    if (hand === 'hour' && !step.allowHour) return
    time.startDrag(hand)
  }

  const isLastStep = stepIndex === lessonSteps.length - 1

  return (
    <div style={{ padding: '20px' }}>
      {/* Vaihe-indikaattori */}
      <div style={{ textAlign: 'center', marginBottom: '16px', color: '#666' }}>
        Vaihe {stepIndex + 1} / {lessonSteps.length}
      </div>

      {/* Ohjeteksti */}
      <div style={{
        background: '#e8f4fd',
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '24px',
        textAlign: 'center',
        fontSize: '18px',
        whiteSpace: 'pre-line',
      }}>
        {step.instruction}
      </div>

      {/* Kello + laskuri */}
      <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div ref={clockRef}>
          <ClockFace
            t={time.t}
            highlightHand={step.highlightHand}
            highlightSectors={step.highlightSectors}
            onStartDrag={handleStartDrag}
            disabled={!!feedback}
          />
        </div>
        
        <DeltaPanel
          startT={time.dragStartT}
          currentT={time.t}
          delta={time.delta}
          isAnimating={time.isAnimating}
        />
      </div>

      {/* Palaute */}
      {feedback && (
        <div style={{
          marginTop: '24px',
          padding: '20px',
          background: '#d4edda',
          borderRadius: '12px',
          textAlign: 'center',
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#155724',
        }}>
          {feedback}
        </div>
      )}

      {/* Seuraava-nappi */}
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        {step.id === 0 ? (
          <button
            onClick={handleNext}
            style={{
              padding: '16px 32px',
              fontSize: '18px',
              background: '#3498db',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Aloitetaan! →
          </button>
        ) : feedback && !isLastStep ? (
          <button
            onClick={handleNext}
            style={{
              padding: '16px 32px',
              fontSize: '18px',
              background: '#27ae60',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Seuraava →
          </button>
        ) : feedback && isLastStep ? (
          <div style={{ fontSize: '24px' }}>🏆 Olet suorittanut opetuksen! 🏆</div>
        ) : null}
      </div>
    </div>
  )
}
