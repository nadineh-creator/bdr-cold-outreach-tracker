export default function DealOwnerTable({ data }) {
  const rows = Object.entries(data).sort(([, a], [, b]) => b - a)

  return (
    <div className="panel" style={{ overflowY: 'auto', maxHeight: 340 }}>
      <h2>Deal Owner Breakdown</h2>
      <table className="owner-table">
        <thead>
          <tr>
            <th>Rep</th>
            <th style={{ textAlign: 'right' }}>Deals</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([owner, count]) => (
            <tr key={owner}>
              <td>{owner}</td>
              <td>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
