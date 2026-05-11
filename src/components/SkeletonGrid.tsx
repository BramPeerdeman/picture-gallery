export default function SkeletonGrid() {
  const heights = [260, 320, 280, 350, 300, 380, 260, 310]

  return (
    <div style={{ padding: '40px 48px 80px', columns: '3 280px', columnGap: 16 }}>
      {heights.map((h, i) => (
        <div
          key={i}
          style={{
            breakInside: 'avoid',
            marginBottom: 16,
            borderRadius: 4,
            height: h,
            background: 'linear-gradient(90deg, rgba(255,220,160,0.04) 25%, rgba(255,220,160,0.08) 50%, rgba(255,220,160,0.04) 75%)',
            backgroundSize: '200% 100%',
            animation: `shimmer 1.6s infinite`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  )
}