import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'

const COLORS = ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']

function ColoredBar(props) {
  const { x, y, width, height, index } = props
  return (
    <rect
      x={x} y={y} width={width} height={height}
      fill={COLORS[index % COLORS.length]}
      rx={8}
    />
  )
}

export default function ChannelChart({ data }) {
  const rows = Object.entries(data)
    .map(([channel, count]) => ({ channel, count }))
    .sort((a, b) => b.count - a.count)

  return (
    <div className="panel">
      <h2>Meetings by Cold Channel</h2>
      <ResponsiveContainer width="100%" height={rows.length * 48 + 16}>
        <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 28, bottom: 0, left: 8 }}>
          <XAxis type="number" tick={{ fontSize: 13, fontFamily: 'Nunito', fontWeight: 700 }} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="channel"
            width={220}
            tick={{ fontSize: 14, fontFamily: 'Nunito', fontWeight: 700 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: '#f3e8ff' }}
            formatter={(v) => [v, 'Meetings']}
            contentStyle={{ borderRadius: 12, border: '2px solid #e9d5ff', fontFamily: 'Nunito', fontWeight: 700 }}
          />
          <Bar dataKey="count" shape={<ColoredBar />} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
