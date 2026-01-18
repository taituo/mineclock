import React from 'react'

interface TimeControlsProps {
  onDelta: (delta: number) => void
  disabled: boolean
}

export const TimeControls: React.FC<TimeControlsProps> = ({ onDelta, disabled }) => {
  const buttons = [
    { label: '-1 h', delta: -60 },
    { label: '-30 min', delta: -30 },
    { label: '-5 min', delta: -5 },
    { label: '-1 min', delta: -1 },
    { label: '+1 min', delta: 1 },
    { label: '+5 min', delta: 5 },
    { label: '+30 min', delta: 30 },
    { label: '+1 h', delta: 60 },
  ]

  return (
    <div className="time-controls">
      {buttons.map(({ label, delta }) => (
        <button
          key={label}
          onClick={() => onDelta(delta)}
          disabled={disabled}
          className={`time-btn ${delta < 0 ? 'minus' : 'plus'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
