export default function TOFRateStat({ rate }) {
  const numeric = parseFloat(rate)
  const colorClass = numeric >= 20 ? 'tof-red' : numeric >= 10 ? 'tof-amber' : 'tof-green'
  const note = numeric >= 20
    ? 'High — review TOF targeting'
    : numeric >= 10
    ? 'Moderate — keep an eye on this'
    : 'Looking good!'

  return (
    <div className="panel tof-panel">
      <div className={`tof-value ${colorClass}`}>{rate}</div>
      <div className="tof-label">✦ TOF Closed Lost Rate ✦</div>
      <div className="tof-sub">{note} — cold outreach contacts only</div>
    </div>
  )
}
