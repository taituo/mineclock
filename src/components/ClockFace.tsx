import React from 'react'

interface ClockFaceProps {
  t: number
  highlightHand?: 'minute' | 'hour' | null
  highlightSectors?: number[]
  onStartDrag?: (hand: 'minute' | 'hour', e: React.PointerEvent) => void
  disabled?: boolean
}

export const ClockFace: React.FC<ClockFaceProps> = ({
  t,
  highlightHand,
  highlightSectors = [],
  onStartDrag,
  disabled,
}) => {
  const hours = Math.floor(t / 60) % 12
  const minutes = t % 60
  const minuteAngle = (minutes / 60) * 360
  const hourAngle = ((hours + minutes / 60) / 12) * 360

  const handlePointerDown = (hand: 'minute' | 'hour') => (e: React.PointerEvent) => {
    if (disabled) return
    e.preventDefault()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    onStartDrag?.(hand, e)
  }

  const renderSectors = () => highlightSectors.map(sector => {
    const startAngle = ((sector - 1) * 30 - 90) * Math.PI / 180
    const endAngle = (sector * 30 - 90) * Math.PI / 180
    const r = 46
    const x1 = 50 + r * Math.cos(startAngle)
    const y1 = 50 + r * Math.sin(startAngle)
    const x2 = 50 + r * Math.cos(endAngle)
    const y2 = 50 + r * Math.sin(endAngle)
    return (
      <path
        key={sector}
        d={`M 50 50 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
        fill="rgba(255,100,100,0.25)"
      />
    )
  })

  return (
    <svg viewBox="0 0 100 100" className="clock-svg">
      <circle cx="50" cy="50" r="48" className="clock-face" />
      {renderSectors()}
      
      {Array.from({ length: 60 }, (_, i) => {
        const angle = (i * 6 - 90) * Math.PI / 180
        const isHour = i % 5 === 0
        const r1 = isHour ? 40 : 44
        const r2 = 47
        return (
          <line
            key={i}
            x1={50 + r1 * Math.cos(angle)}
            y1={50 + r1 * Math.sin(angle)}
            x2={50 + r2 * Math.cos(angle)}
            y2={50 + r2 * Math.sin(angle)}
            className={isHour ? 'tick-hour' : 'tick-min'}
          />
        )
      })}

      {Array.from({ length: 12 }, (_, i) => {
        const num = i + 1
        const angle = (num * 30 - 90) * Math.PI / 180
        const r = 33
        return (
          <text
            key={num}
            x={50 + r * Math.cos(angle)}
            y={50 + r * Math.sin(angle)}
            style={{
              fontSize: '8px',
              fontWeight: 'bold',
              fontFamily: 'Arial, sans-serif',
              fill: '#222',
              textAnchor: 'middle',
              dominantBaseline: 'central'
            }}
          >
            {num}
          </text>
        )
      })}

      <line
        x1="50" y1="50" x2="50" y2="26"
        className={`hand hand-hour ${highlightHand === 'hour' ? 'highlight' : ''}`}
        style={{ transform: `rotate(${hourAngle}deg)` }}
        onPointerDown={handlePointerDown('hour')}
      />

      <line
        x1="50" y1="50" x2="50" y2="12"
        className={`hand hand-minute ${highlightHand === 'minute' ? 'highlight' : ''}`}
        style={{ transform: `rotate(${minuteAngle}deg)` }}
        onPointerDown={handlePointerDown('minute')}
      />

      <circle cx="50" cy="50" r="3" className="clock-center" />
    </svg>
  )
}
