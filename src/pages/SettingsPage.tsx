import React from 'react'
import type { Settings } from '../types'

// spec §9 - Asetukset-sivu
interface SettingsPageProps {
  settings: Settings
  onChange: (settings: Settings) => void
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ settings, onChange }) => {
  const labelStyle = { display: 'block', marginBottom: '16px' }
  const selectStyle = { padding: '8px', fontSize: '16px', marginLeft: '8px' }

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>⚙️ Asetukset</h2>
      
      <label style={labelStyle}>
        Snäppäys:
        <select
          value={settings.snapMinutes}
          onChange={e => onChange({ ...settings, snapMinutes: +e.target.value as 1 | 5 })}
          style={selectStyle}
        >
          <option value={5}>5 min (helppo)</option>
          <option value={1}>1 min (tarkka)</option>
        </select>
      </label>

      <label style={labelStyle}>
        <input
          type="checkbox"
          checked={settings.hourOverflow}
          onChange={e => onChange({ ...settings, hourOverflow: e.target.checked })}
        />
        {' '}Isoviisari ylittää tunnin (59→0 = +1h)
      </label>

      <label style={labelStyle}>
        Animaationopeus:
        <select
          value={settings.animationSpeed}
          onChange={e => onChange({ ...settings, animationSpeed: e.target.value as Settings['animationSpeed'] })}
          style={selectStyle}
        >
          <option value="slow">Hidas</option>
          <option value="normal">Normaali</option>
          <option value="fast">Nopea</option>
        </select>
      </label>
    </div>
  )
}
