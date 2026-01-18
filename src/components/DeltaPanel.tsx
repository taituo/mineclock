import React from 'react'
import { formatTime, formatDelta, formatDeltaVerbose } from '../types'

interface DeltaPanelProps {
  startT: number | null
  currentT: number
  delta: number
  isAnimating: boolean
}

const getTimePeriod = (t: number): string => {
  const h = Math.floor(t / 60)
  if (h >= 6 && h < 12) return '🌅 Aamu'
  if (h >= 12 && h < 18) return '☀️ Päivä'
  if (h >= 18 && h < 22) return '🌆 Ilta'
  return '🌙 Yö'
}

export const DeltaPanel: React.FC<DeltaPanelProps> = ({ startT, currentT, delta, isAnimating }) => {
  return (
    <>
      <div className="digital-display">
        {formatTime(currentT)}
        <div className="time-period">{getTimePeriod(currentT)}</div>
      </div>

      <div className="delta-panel">
        {isAnimating && <div className="animating-label">⏳ Siirretään...</div>}
        
        {startT !== null ? (
          <>
            <div className="delta-label">Lähtöaika</div>
            <div className="delta-value">{formatTime(startT)}</div>
            {delta !== 0 && (
              <>
                <div className={`delta-change ${delta >= 0 ? 'positive' : 'negative'}`}>
                  {formatDelta(delta)}
                </div>
                <div className="delta-verbose">{formatDeltaVerbose(delta)}</div>
              </>
            )}
          </>
        ) : (
          <div style={{ color: '#333', fontSize: '16px' }}>
            👆 Tartu viisariin ja siirrä!
          </div>
        )}
      </div>
    </>
  )
}
