import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'

export default function DealFlowChart({ data }) {
  const rows = Object.entries(data)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([week, count]) => ({ week: week.replace(/^\d{4}-/, ''), count }))

  return (
    <div className="panel">
      <h2>Weekly Deal Flow</h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={rows} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3e8ff" />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 12, fontFamily: 'Nunito', fontWeight: 700 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 12, fontFamily: 'Nunito', fontWeight: 700 }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            formatter={(v) => [v, 'Deals']}
            contentStyle={{ borderRadius: 12, border: '2px solid #e9d5ff', fontFamily: 'Nunito', fontWeight: 700 }}
          />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#a855f7"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5, fill: '#ec4899' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
