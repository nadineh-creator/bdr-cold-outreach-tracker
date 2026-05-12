# Skill: bdr-metrics

## Purpose
Canonical definitions for every KPI tracked in the weekly BDR dashboard. Always use these definitions exactly — never approximate or reinterpret them.

---

## Metric Definitions

### 1. Meetings Booked (Total)
- **Sheet:** Marketing
- **Filter:** `HS Deal Stage` == `"Meeting Scheduled"`
- **Output:** Count of rows matching the filter
- **Notes:** This is the top-line weekly meetings number. Do not include any other deal stages.

---

### 2. Meetings by Channel
- **Sheet:** Marketing
- **Filter:** `HS Deal Stage` == `"Meeting Scheduled"`
- **Group by:** `HS Attribution`
- **Output:** Count per unique `HS Attribution` value
- **Notes:** Each unique attribution value becomes its own bar in the chart. Null/blank attribution should be grouped as `"Unattributed"`.

---

### 3. Cold Calling Meetings
- **Sheet:** Marketing
- **Filter:** `HS Deal Stage` == `"Meeting Scheduled"` AND `HS Attribution` IN `["Cold Calling", "Imported For Cold Calling"]`
- **Output:** Count of rows matching both filters
- **Notes:** This is a subset of Meetings Booked (Total). Both attribution values count as cold calling — they represent the same channel with two naming conventions.

---

### 4. TOF Closed Lost Rate
- **Sheet:** Marketing
- **Numerator:** Count of rows where `HS Deal Stage` == `"Closed Lost TOF"`
- **Denominator:** Total row count in the Marketing sheet (all stages)
- **Output:** Percentage — round to 1 decimal place (e.g. `14.3%`)
- **Notes:** TOF = Top of Funnel. This rate shows how many leads are being lost at the earliest pipeline stage.

---

### 5. Re-Engage Queue
- **Sheet:** Marketing
- **Filter:** `HS Deal Stage` == `"Re-engage"`
- **Output:** Count of rows matching the filter
- **Notes:** This is a backlog count, not a conversion metric. It tells the BDR team how many contacts need a follow-up touch.

---

### 6. Active Placements
- **Sheet:** All Sales
- **Filter:** `All Sales Status` == `"Active"`
- **Output:** Count of rows matching the filter
- **Notes:** Active placements represent deals currently in progress. This is a point-in-time count from the current week's file.

---

### 7. Lost Deals This Week
- **Sheet:** All Sales
- **Filter:** `All Sales Status` == `"Lost"`
- **Output:** Count of rows matching the filter
- **Notes:** This reflects losses recorded in the current week's file. Compare week-over-week by storing prior week values in `weekly_summary.json`.

---

### 8. Weekly Deal Flow
- **Sheet:** All Sales
- **Group by:** ISO week derived from `HS Candidate Start Date` (Monday start)
- **Output:** Count of deals per week, sorted chronologically
- **Notes:** Used to plot a trend line. Exclude rows where `HS Candidate Start Date` is null.

---

### 9. Deal Owner Breakdown
- **Sheet:** All Sales
- **Group by:** `HS Deal Owner`
- **Output:** Count of deals per owner
- **Notes:** Includes all statuses (Active, Lost, etc.). Sort descending by count. Used for the leaderboard / breakdown table.

---

## Output Format

All metrics are written to `weekly_summary.json` with this structure:

```json
{
  "week": "2026-W20",
  "meetings_booked_total": 0,
  "meetings_by_channel": {},
  "cold_calling_meetings": 0,
  "tof_closed_lost_rate": "0.0%",
  "re_engage_queue": 0,
  "active_placements": 0,
  "lost_deals": 0,
  "weekly_deal_flow": {},
  "deal_owner_breakdown": {}
}
```
