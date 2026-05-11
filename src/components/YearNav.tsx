const ALL_YEARS = [2023, 2024, 2025, 2026]

interface YearNavProps {
  activeYear: number
  onChange: (year: number) => void
}

export default function YearNav({ activeYear, onChange }: YearNavProps) {
  return (
    <nav className="year-nav" style={{
      display: 'flex', borderBottom: '1px solid rgba(255,220,160,0.10)',
      overflowX: 'auto', padding: '0 48px',
    }}>
      {ALL_YEARS.map(year => (
        <button
          key={year}
          onClick={() => onChange(year)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '20px 28px', whiteSpace: 'nowrap',
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.15rem', fontWeight: 300,
            color: activeYear === year ? '#d4a24c' : 'rgba(240,230,208,0.45)',
            borderBottom: activeYear === year ? '2px solid #d4a24c' : '2px solid transparent',
            transition: 'color 0.25s, border-color 0.25s',
          }}
        >
          {year}
        </button>
      ))}
    </nav>
  )
}