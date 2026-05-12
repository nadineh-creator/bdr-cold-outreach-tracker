# Skill: dashboard-layout

## Purpose
Visual and structural specification for the weekly BDR dashboard. Always build and render the dashboard according to this spec — do not reorder sections or rename labels without updating this file first.

---

## Page Structure

```
┌─────────────────────────────────────────────────────────┐
│  Weekly BDR Performance Summary          Week: 2026-W20  │
├──────────┬──────────┬──────────┬──────────┬─────────────┤
│ Meetings │  Cold    │  Active  │   Lost   │  Re-Engage  │
│  Booked  │ Calling  │Placements│  Deals   │   Queue     │
│  (total) │ Meetings │          │          │             │
├──────────┴──────────┴──────────┴──────────┴─────────────┤
│                 Meetings by Channel                       │
│              (Horizontal Bar Chart)                      │
├─────────────────────────────┬───────────────────────────┤
│     Weekly Deal Flow        │   Deal Owner Breakdown     │
│       (Line Chart)          │       (Table)              │
├─────────────────────────────┴───────────────────────────┤
│              TOF Closed Lost Rate                        │
│               (Large % stat + label)                     │
└─────────────────────────────────────────────────────────┘
```

---

## Section Specs

### Header
- Title: `"Weekly BDR Performance Summary"`
- Week label: derived from `weekly_summary.json` → `week` field (e.g. `Week: 2026-W20`)
- Font: bold, large (h1 equivalent)

---

### KPI Cards (top row — 5 cards)

Each card shows:
- **Label** (top, small caps)
- **Value** (center, large number)

| Card | Label | Value Source |
|---|---|---|
| 1 | Meetings Booked | `meetings_booked_total` |
| 2 | Cold Calling Meetings | `cold_calling_meetings` |
| 3 | Active Placements | `active_placements` |
| 4 | Lost Deals | `lost_deals` |
| 5 | Re-Engage Queue | `re_engage_queue` |

- Cards are equal width, full-row, horizontal layout
- Use a light border and subtle background color per card
- No icons required

---

### Meetings by Channel (bar chart)
- **Type:** Horizontal bar chart
- **X-axis:** Count of meetings
- **Y-axis:** Attribution channel name
- **Sort:** Descending by count
- **Data source:** `meetings_by_channel`
- **Label:** `"Meetings by Channel"`

---

### Weekly Deal Flow (line chart)
- **Type:** Line chart
- **X-axis:** ISO week label (e.g. `W18`, `W19`, `W20`)
- **Y-axis:** Deal count
- **Data source:** `weekly_deal_flow`
- **Label:** `"Weekly Deal Flow"`
- **Notes:** Plot all weeks present in the data. Single-week data shows as a single point.

---

### Deal Owner Breakdown (table)
- **Columns:** `Deal Owner` | `Deal Count`
- **Sort:** Descending by Deal Count
- **Data source:** `deal_owner_breakdown`
- **Label:** `"Deal Owner Breakdown"`

---

### TOF Closed Lost Rate (stat block)
- **Display:** Single large percentage value
- **Sub-label:** `"TOF Closed Lost Rate"`
- **Data source:** `tof_closed_lost_rate`
- **Color rule:** Red if > 20%, amber if 10–20%, green if < 10%

---

## Data Loading

The dashboard reads from `output/weekly_summary.json`. It does not connect to any live data source. On page load, fetch the JSON file and populate all components.

---

## Styling Guidelines

- Clean, minimal layout — no heavy shadows or gradients
- Font: system font stack (e.g. `-apple-system, BlinkMacSystemFont, sans-serif`)
- Color palette: neutral grays for backgrounds, one accent color (blue `#2563EB`) for charts
- Responsive: cards stack vertically on screens < 768px
- No authentication required — this is an internal read-only view
