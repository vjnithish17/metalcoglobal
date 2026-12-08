export default function Loader({ label = 'Loading Experience' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '50vh',
        display: 'grid',
        placeItems: 'center',
        padding: '4rem 1.5rem',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            margin: '0 auto 1rem',
            borderRadius: '50%',
            border: '2px solid rgba(197, 203, 210, 0.15)',
            borderTopColor: 'var(--accent-blue)',
            animation: 'metalcoSpin 0.85s linear infinite',
          }}
        />
        <p className="tech-label">{label}</p>
        <style>{`@keyframes metalcoSpin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
