import React, { useState, useRef } from 'react'
import { ClockFace } from '../components/ClockFace'
import { useTime } from '../hooks/useTime'
import { useDrag } from '../hooks/useDrag'
import type { QuizQuestion } from '../types'
import { formatTime } from '../types'

// spec §8 - Tehtävät-välilehti
const generateQuestion = (): QuizQuestion => {
  const type = ['whatTime', 'elapsed', 'setTime'][Math.floor(Math.random() * 3)] as QuizQuestion['type']
  
  if (type === 'whatTime') {
    const h = Math.floor(Math.random() * 12) + 1
    const m = Math.floor(Math.random() * 12) * 5
    const clockTime = h * 60 + m
    const correct = formatTime(clockTime)
    
    const options = [correct]
    while (options.length < 4) {
      const fakeH = Math.floor(Math.random() * 12) + 1
      const fakeM = Math.floor(Math.random() * 12) * 5
      const fake = formatTime(fakeH * 60 + fakeM)
      if (!options.includes(fake)) options.push(fake)
    }
    
    return {
      type: 'whatTime',
      clockTime,
      options: options.sort(() => Math.random() - 0.5),
      correctAnswer: correct,
    }
  }
  
  if (type === 'elapsed') {
    const startH = Math.floor(Math.random() * 20) + 1
    const startM = Math.floor(Math.random() * 12) * 5
    const deltaH = Math.floor(Math.random() * 3) + 1
    const deltaM = Math.floor(Math.random() * 4) * 15
    
    const startTime = startH * 60 + startM
    const endTime = startTime + deltaH * 60 + deltaM
    
    const correct = `${deltaH} h ${deltaM} min`
    const options = [correct]
    
    while (options.length < 4) {
      const fakeH = Math.floor(Math.random() * 4) + 1
      const fakeM = Math.floor(Math.random() * 4) * 15
      const fake = `${fakeH} h ${fakeM} min`
      if (!options.includes(fake)) options.push(fake)
    }
    
    return {
      type: 'elapsed',
      clockTime: startTime,
      endTime,
      options: options.sort(() => Math.random() - 0.5),
      correctAnswer: correct,
    }
  }
  
  // setTime
  const h = Math.floor(Math.random() * 12) + 1
  const m = Math.floor(Math.random() * 12) * 5
  return {
    type: 'setTime',
    clockTime: 0,
    correctAnswer: h * 60 + m,
  }
}

export const QuizPage: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion>(generateQuestion)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const clockRef = useRef<HTMLDivElement>(null)
  
  const time = useTime(question.clockTime)
  
  useDrag({
    t: time.t,
    dragging: time.dragging,
    dragHand: time.dragHand,
    setTime: time.setTime,
    endDrag: time.endDrag,
    snapMinutes: 5,
    containerRef: clockRef,
  })

  const handleAnswer = (answer: string) => {
    if (answer === question.correctAnswer) {
      setScore(s => s + 1)
      setFeedback('Oikein! ⭐')
    } else {
      setFeedback(`Koita uudestaan! Oikea vastaus: ${question.correctAnswer}`)
    }
  }

  const handleCheckSetTime = () => {
    if (time.t === question.correctAnswer) {
      setScore(s => s + 1)
      setFeedback(`Jes! Löysit ajan ${formatTime(question.correctAnswer as number)}! ⭐`)
    } else {
      setFeedback(`Koita uudestaan! Tavoite: ${formatTime(question.correctAnswer as number)}`)
    }
  }

  const handleNext = () => {
    const newQ = generateQuestion()
    setQuestion(newQ)
    setFeedback(null)
    time.setTime(newQ.clockTime)
  }

  return (
    <div style={{ padding: '20px' }}>
      {/* Pisteet */}
      <div style={{ textAlign: 'center', fontSize: '24px', marginBottom: '16px' }}>
        ⭐ {score} pistettä
      </div>

      {/* Kysymys */}
      <div style={{
        background: '#fff3cd',
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '24px',
        textAlign: 'center',
        fontSize: '20px',
      }}>
        {question.type === 'whatTime' && 'Mitä kello on?'}
        {question.type === 'elapsed' && (
          <>
            Kuinka paljon aikaa kului?
            <div style={{ fontSize: '16px', marginTop: '8px', color: '#666' }}>
              {formatTime(question.clockTime)} → {formatTime(question.endTime!)}
            </div>
          </>
        )}
        {question.type === 'setTime' && (
          <>
            Siirrä kello aikaan:
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '8px' }}>
              {formatTime(question.correctAnswer as number)}
            </div>
          </>
        )}
      </div>

      {/* Kello */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
        <div ref={clockRef}>
          <ClockFace
            t={question.type === 'setTime' ? time.t : question.clockTime}
            onStartDrag={question.type === 'setTime' ? time.startDrag : undefined}
            disabled={question.type !== 'setTime' || !!feedback}
          />
        </div>
      </div>

      {/* Vastausvaihtoehdot */}
      {question.type !== 'setTime' && !feedback && (
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {question.options?.map(opt => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              style={{
                padding: '16px 24px',
                fontSize: '18px',
                border: '2px solid #333',
                borderRadius: '8px',
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Tarkista-nappi setTime-tehtävässä */}
      {question.type === 'setTime' && !feedback && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleCheckSetTime}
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
            Tarkista
          </button>
        </div>
      )}

      {/* Palaute */}
      {feedback && (
        <div style={{
          marginTop: '24px',
          padding: '20px',
          background: feedback.includes('Oikein') || feedback.includes('Jes') ? '#d4edda' : '#f8d7da',
          borderRadius: '12px',
          textAlign: 'center',
          fontSize: '20px',
          fontWeight: 'bold',
        }}>
          {feedback}
        </div>
      )}

      {/* Seuraava-nappi */}
      {feedback && (
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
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
            Seuraava tehtävä →
          </button>
        </div>
      )}
    </div>
  )
}
