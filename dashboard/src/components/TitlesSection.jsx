export default function TitlesSection({ goodTitles, wrongTitles }) {
  return (
    <div className="titles-grid">
      <div className="titles-panel good">
        <h3>✅ Decision Makers We Reached</h3>
        <ul>
          {goodTitles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      </div>
      <div className="titles-panel wrong">
        <h3>❌ Not the Right Person</h3>
        <ul>
          {wrongTitles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
