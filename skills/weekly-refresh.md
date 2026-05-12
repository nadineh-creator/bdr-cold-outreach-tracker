# Skill: weekly-refresh

## Purpose
Step-by-step runbook for adding a new week of data. Follow this exactly every week to ensure consistent results across Claude sessions.

---

## Before You Start

Read these two skill files before doing anything else:
1. `skills/load-bdr-data.md` — data ingestion rules
2. `skills/bdr-metrics.md` — canonical KPI definitions

Do not proceed until both files have been read. They govern every calculation in this runbook.

---

## Weekly Refresh Steps

### Step 1 — Drop the new Excel file
- Place the new `.xlsx` file in the `data/` folder
- Any filename is fine; the pipeline picks up the most recently modified `.xlsx`
- Do not delete the previous week's file yet — keep it for comparison

### Step 2 — Run the data pipeline
```bash
python parse_bdr_data.py
```
- This reads the Excel file from `data/`
- Applies all rules from `load-bdr-data.md`
- Calculates all metrics per `bdr-metrics.md`
- Writes output to `output/weekly_summary.json`

### Step 3 — Verify the output
Open `output/weekly_summary.json` and confirm:
- [ ] `week` field shows the correct ISO week
- [ ] `meetings_booked_total` is a non-zero integer (unless genuinely zero)
- [ ] `meetings_by_channel` has at least one channel entry
- [ ] `cold_calling_meetings` is ≤ `meetings_booked_total`
- [ ] `tof_closed_lost_rate` is a percentage string (e.g. `"14.3%"`)
- [ ] `active_placements` and `lost_deals` are non-negative integers
- [ ] `deal_owner_breakdown` lists all reps who have deals this week

If any value looks wrong, check `load-bdr-data.md` for column name expectations and re-run.

### Step 4 — Load the dashboard
```bash
# if using a local dev server:
npm start
# or open index.html directly in a browser
```
- Confirm all 5 KPI cards are populated
- Confirm the bar chart shows channel breakdown
- Confirm the line chart shows at least one data point
- Confirm the deal owner table is sorted descending

### Step 5 — Archive the previous week's file (optional)
- Move last week's `.xlsx` to `data/archive/` with the week label in the filename
- Example: `data/archive/bdr-data-2026-W19.xlsx`

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Script errors on missing column | Column name changed in Excel | Update column name in `parse_bdr_data.py` and `load-bdr-data.md` |
| Metric shows 0 unexpectedly | Filter value has extra whitespace or wrong case | Check raw Excel values; `load-bdr-data.md` requires strip + lowercase |
| Dashboard shows no data | JSON not written to `output/` | Re-run pipeline; check for script errors |
| Wrong week label | `HS Candidate Start Date` not parsing as date | Verify date column format in Excel |

---

## Notes Section (fill in after each week)

Use this section to record anything surprising, broken, or worth knowing for next time.

| Date | Note |
|---|---|
| — | — |
