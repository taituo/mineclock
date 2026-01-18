import React, { useRef, useState } from 'react'
import { ClockFace } from '../components/ClockFace'
import { TimeControls } from '../components/TimeControls'
import { DeltaPanel } from '../components/DeltaPanel'
import { useTime } from '../hooks/useTime'
import { useDrag } from '../hooks/useDrag'
import type { Settings } from '../types'
import { animationDelays, formatTime, formatDelta } from '../types'

interface HistoryItem { from: number; to: number; delta: number }

export const PracticePage: React.FC<{ settings: Settings }> = ({ settings }) => {
  const clockRef = useRef<HTMLDivElement>(null)
  const time = useTime(720)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [showPopup, setShowPopup] = useState(true)
  
  const addHistory = (from: number, to: number, delta: number) => {
    if (delta !== 0) setHistory(h => [{ from, to, delta }, ...h].slice(0, 10))
  }

  useDrag({
    t: time.t,
    dragging: time.dragging,
    dragHand: time.dragHand,
    setTime: time.setTime,
    endDrag: () => {
      if (time.dragStartT !== null) addHistory(time.dragStartT, time.t, time.delta)
      time.endDrag()
    },
    snapMinutes: settings.snapMinutes,
    containerRef: clockRef,
    hourOverflow: settings.hourOverflow,
  })

  const handleDelta = (delta: number) => {
    const from = time.t
    time.animateBy(delta, animationDelays[settings.animationSpeed])
    setTimeout(() => addHistory(from, (from + delta + 1440) % 1440, delta), 
      Math.abs(delta) * animationDelays[settings.animationSpeed] + 50)
  }

  const hours = Math.floor(time.t / 60)
  const crossedNoon = time.dragStartT !== null && 
    ((Math.floor(time.dragStartT / 60) < 12 && hours >= 12) ||
     (Math.floor(time.dragStartT / 60) >= 12 && hours < 12))

  return (
    <div className="page">
      {/* Minecraft popup */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-box" onClick={e => e.stopPropagation()}>
            <h3>🕐 Tiesitkö?</h3>
            <p>Kellotaulussa on numerot 1-12.</p>
            <p>Mutta päivässä on <strong>24 tuntia</strong>!</p>
            <p>
              🌅 Aamulla: 00:00 → 12:00<br/>
              🌆 Illalla: 12:00 → 24:00
            </p>
            <p>🎆 Keskiyöllä päivä vaihtuu!</p>
            <button 
              onClick={() => setShowPopup(false)}
              className="time-btn plus"
              style={{ marginTop: '16px' }}
            >
              Aloita harjoittelu!
            </button>
          </div>
        </div>
      )}

      <div className="clock-area">
        <div ref={clockRef} className="clock-wrapper">
          <ClockFace t={time.t} onStartDrag={time.startDrag} disabled={time.isAnimating} />
        </div>
      </div>
      
      <div className="info-row">
        <DeltaPanel startT={time.dragStartT} currentT={time.t} delta={time.delta} isAnimating={time.isAnimating} />
      </div>

      {crossedNoon && (
        <div className="popup-box" style={{ margin: '0 auto 20px', maxWidth: '500px', background: '#e3f2fd' }}>
          🔔 Viisari ylitti puolenpäivän!
        </div>
      )}
      
      <TimeControls onDelta={handleDelta} disabled={time.isAnimating} />

      {history.length > 0 && (
        <div className="history-log">
          <div className="history-title">📜 Historia</div>
          {history.map((item, i) => (
            <div key={i} className="history-item">
              <span>{formatTime(item.from)}</span>
              <span>→</span>
              <span>{formatTime(item.to)}</span>
              <span className={`history-delta ${item.delta >= 0 ? 'positive' : 'negative'}`}>
                {formatDelta(item.delta)}
              </span>
            </div>
          ))}
        </div>
      )}
      
      <div className="tips">
        <p>💡 Iso viisari = minuutit | Pieni viisari = tunnit</p>
        <p>💡 Numero 3 = vartti | Numero 6 = puoli</p>
      </div>
    </div>
  )
}
