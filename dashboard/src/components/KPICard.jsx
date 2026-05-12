export default function KPICard({ label, value, sub, colorClass = 'card-lavender', sparkle = '✦' }) {
  return (
    <div className={`kpi-card ${colorClass}`} data-sparkle={sparkle}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  )
}
