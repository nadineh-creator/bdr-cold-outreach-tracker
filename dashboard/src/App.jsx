import { useState, useEffect } from 'react'
import './App.css'
import KPICard from './components/KPICard'
import ChannelChart from './components/ChannelChart'
import DealFlowChart from './components/DealFlowChart'
import DealOwnerTable from './components/DealOwnerTable'
import TOFRateStat from './components/TOFRateStat'
import TitlesSection from './components/TitlesSection'

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/weekly_summary.json')
      .then((r) => {
        if (!r.ok) throw new Error(`Could not load data (${r.status})`)
        return r.json()
      })
      .then(setData)
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <div className="status-screen">⚠️ {error}</div>
  if (!data)  return <div className="status-screen">✨ Loading…</div>

  const ct = data.call_tracking

  return (
    <div>
      {/* ── Header ── */}
      <header className="header">
        <h1>💎 BDR Cold Outreach Tracker 💎</h1>
        <span className="week-label">Week: {data.week}</span>
      </header>

      {/* ── Call Activity ── */}
      <div className="section">
        <div className="section-title">Call Activity</div>
        <div className="card-grid-4">
          <KPICard label="Total Dials Made"       value={ct.total_dials}          colorClass="card-blue"    sparkle="📞" />
          <KPICard label="Wrong Numbers"           value={ct.wrong_numbers}        colorClass="card-rose"    sparkle="❌" />
          <KPICard label="Right Person Reached"    value={ct.right_person_reached} colorClass="card-mint"    sparkle="🎯" />
          <KPICard label="Conversations (60s+)"    value={ct.total_conversations}  colorClass="card-lavender" sparkle="💬" />
        </div>
      </div>

      {/* ── Conversation Quality ── */}
      <div className="section">
        <div className="section-title">Conversation Quality</div>
        <div className="card-grid-4">
          <KPICard
            label="Good Conversations"
            value={ct.good_conversations}
            sub="Decision maker, real interest"
            colorClass="card-mint"
            sparkle="✅"
          />
          <KPICard
            label="Bad Conversations"
            value={ct.bad_conversations}
            sub="Not interested or wrong fit"
            colorClass="card-peach"
            sparkle="🙅"
          />
          <KPICard
            label="Meetings Booked"
            value={ct.meetings_from_cold_outreach}
            sub="From cold outreach only"
            colorClass="card-pink"
            sparkle="📅"
          />
          <KPICard
            label="Conv → Meeting Ratio"
            value={ct.conversation_to_meeting_ratio}
            sub="Good conversations that converted"
            colorClass="card-yellow card-ratio"
            sparkle="⚡"
          />
        </div>
      </div>

      {/* ── Meetings by Channel ── */}
      <div className="section">
        <div className="section-title">Meetings by Cold Channel</div>
        <ChannelChart data={data.meetings_by_channel} />
      </div>

      {/* ── Who We Talked To ── */}
      <div className="section">
        <div className="section-title">Who We Talked To</div>
        <TitlesSection
          goodTitles={data.good_conversation_titles}
          wrongTitles={data.not_right_person_titles}
        />
      </div>

      {/* ── Deal Flow + Owner breakdown ── */}
      <div className="section">
        <div className="section-title">Pipeline Activity</div>
        <div className="two-col">
          <DealFlowChart data={data.weekly_deal_flow} />
          <DealOwnerTable data={data.deal_owner_breakdown} />
        </div>
      </div>

      {/* ── Pipeline Health ── */}
      <div className="section">
        <div className="section-title">Pipeline Health</div>
        <div className="card-grid-4">
          <KPICard label="Re-Engage Queue"   value={data.re_engage_queue}    sub="Contacts to follow up on"  colorClass="card-lavender" sparkle="🔁" />
          <KPICard label="Active Placements" value={data.active_placements}   sub="Deals currently active"    colorClass="card-mint"     sparkle="🟢" />
          <KPICard label="Lost Deals"        value={data.lost_deals}          sub="This week"                 colorClass="card-rose"     sparkle="📉" />
          <div /> {/* spacer */}
        </div>
      </div>

      {/* ── TOF Rate ── */}
      <div className="section">
        <div className="section-title">Top of Funnel Loss Rate</div>
        <TOFRateStat rate={data.tof_closed_lost_rate} />
      </div>
    </div>
  )
}
