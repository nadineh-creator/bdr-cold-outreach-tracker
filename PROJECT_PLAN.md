# Project: Weekly BDR Performance Summary Dashboard

## Goal
Build a weekly BDR performance summary dashboard that reads from a drop-in Excel file each week and shows key cold outreach KPIs — meetings booked by channel, pipeline stage trends, attribution breakdown, and conversion ratios. Skills stored as markdown files will govern how new data is loaded and how the dashboard is updated.

---

## Metrics Tracked

| Metric | Source Sheet | Filter |
|---|---|---|
| Meetings booked (total) | Marketing | HS Deal Stage = "Meeting Scheduled" |
| Meetings by channel | Marketing | HS Attribution × HS Deal Stage |
| Cold calling meetings | Marketing | Attribution = "Cold Calling" / "Imported For Cold Calling" |
| TOF closed lost rate | Marketing | HS Deal Stage = "Closed Lost TOF" |
| Re-engage queue | Marketing | HS Deal Stage = "Re-engage" |
| Active placements | All Sales | All Sales Status = "Active" |
| Lost deals this week | All Sales | All Sales Status = "Lost" |
| Weekly deal flow | All Sales | HS Candidate Start Date grouped by week |
| Deal owner breakdown | All Sales | HS Deal Owner |

---

## Skill Files

| File | Purpose |
|---|---|
| `skills/load-bdr-data.md` | Rules for ingesting the weekly Excel file |
| `skills/bdr-metrics.md` | Canonical definitions for every KPI |
| `skills/dashboard-layout.md` | Visual spec for the dashboard layout |
| `skills/weekly-refresh.md` | Step-by-step runbook for adding new data each week |

---

## Build Order

1. Write the 4 skill files
2. Build `parse_bdr_data.py` — reads Excel, outputs `weekly_summary.json`
3. Build the React dashboard that displays the metrics
4. Test with the mock data file
5. Finalize `weekly-refresh.md` with lessons learned

---

## How Skills Are Used When New Data Arrives

Each week when a new Excel file is uploaded, Claude reads `weekly-refresh.md` first, which tells it to load `load-bdr-data.md` and `bdr-metrics.md` before doing anything. This ensures metrics are always calculated the same way and the dashboard always looks the same — even across separate Claude sessions.

---

## Feature Checklist

### Setup
- [ ] Create `skills/` folder with all 4 skill files
- [ ] Create `data/` folder for drop-in Excel files
- [ ] Create `output/` folder for generated `weekly_summary.json`

### Data Pipeline (`parse_bdr_data.py`)
- [ ] Read Excel file from `data/` folder
- [ ] Parse **Marketing** sheet
- [ ] Parse **All Sales** sheet
- [ ] Filter meetings booked (HS Deal Stage = "Meeting Scheduled")
- [ ] Break down meetings by HS Attribution channel
- [ ] Isolate cold calling meetings by attribution value
- [ ] Calculate TOF closed lost rate
- [ ] Count re-engage queue entries
- [ ] Count active placements
- [ ] Count lost deals for the week
- [ ] Group deal flow by HS Candidate Start Date week
- [ ] Break down deals by HS Deal Owner
- [ ] Output clean `weekly_summary.json`

### React Dashboard
- [ ] Scaffold React app
- [ ] Build KPI summary cards (meetings booked, active placements, lost deals)
- [ ] Build meetings-by-channel bar chart
- [ ] Build pipeline stage trend chart
- [ ] Build deal owner breakdown table
- [ ] Build re-engage queue count widget
- [ ] Load data from `weekly_summary.json`
- [ ] Add week selector / date label
- [ ] Style and layout per `dashboard-layout.md`

### Testing
- [ ] Run `parse_bdr_data.py` against mock Excel file
- [ ] Verify all KPI values match expected output
- [ ] Confirm dashboard renders correctly with mock data
- [ ] Test with a second week of data to verify refresh flow

### Documentation
- [ ] Finalize `weekly-refresh.md` with real-world lessons learned
- [ ] Add usage instructions to this file
