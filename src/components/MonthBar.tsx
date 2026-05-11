const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

interface MonthBarProps {
  activeMonth: number | null
  availableMonths: number[]
  onChange: (month: number | null) => void
}

export default function MonthBar({ activeMonth, availableMonths, onChange }: MonthBarProps) {
  const chipStyle = (active: boolean): React.CSSProperties => ({
    background: active ? 'rgba(212,162,76,0.18)' : 'none',
    border: `1px solid ${active ? '#d4a24c' : 'rgba(255,220,160,0.10)'}`,
    borderRadius: 100, padding: '5px 14px', cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem',
    fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase' as const,
    color: active ? '#d4a24c' : 'rgba(240,230,208,0.45)',
    transition: 'all 0.2s',
  })

  return (
    <div className="month-bar" style={{
      display: 'flex', gap: 8, flexWrap: 'wrap',
      padding: '18px 48px',
      borderBottom: '1px solid rgba(255,220,160,0.10)',
      background: 'rgba(255,220,160,0.02)',
    }}>
      <button style={chipStyle(activeMonth === null)} onClick={() => onChange(null)}>
        All
      </button>
      {availableMonths.map(m => (
        <button
          key={m}
          style={chipStyle(activeMonth === m)}
          onClick={() => onChange(activeMonth === m ? null : m)}
        >
          {MONTHS[m]}
        </button>
      ))}
    </div>
  )
}