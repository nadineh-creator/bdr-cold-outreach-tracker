# Skill: load-bdr-data

## Purpose
Define the rules for ingesting the weekly Excel file so data is always loaded consistently, regardless of which Claude session is running.

---

## File Expectations

- **Format:** `.xlsx` (Excel workbook)
- **Location:** Drop the file into the `data/` folder in this project
- **Naming:** Any filename is acceptable; the pipeline picks up the most recently modified `.xlsx` file in `data/`
- **Sheets required:**
  - `Marketing` — cold outreach and pipeline stage data
  - `All Sales` — active placements and deal outcomes

---

## Marketing Sheet — Required Columns

| Column Name | Description |
|---|---|
| `HS Deal Stage` | Current pipeline stage for each contact/deal |
| `HS Attribution` | Channel that generated the lead or meeting |
| `HS Deal Owner` | Sales rep assigned to the deal |
| `HS Candidate Start Date` | Date used for weekly deal flow grouping |

## All Sales Sheet — Required Columns

| Column Name | Description |
|---|---|
| `All Sales Status` | Current status (Active, Lost, etc.) |
| `HS Deal Owner` | Sales rep assigned to the deal |
| `HS Candidate Start Date` | Date used for weekly deal flow grouping |

---

## Loading Rules

1. **Always read both sheets** — Marketing and All Sales — even if only one metric is needed. Cross-sheet consistency checks depend on both being loaded.
2. **Strip whitespace** from all column values before filtering. Excel data often has trailing spaces that break exact-match filters.
3. **Normalize case** — treat all string comparisons as case-insensitive.
4. **Do not drop rows silently** — if a required column is missing, raise an error and stop. Do not proceed with partial data.
5. **Date parsing** — parse `HS Candidate Start Date` as a date type, not a string. Group by ISO week (Monday start).
6. **Blank rows** — skip rows where all cells are empty. Do not skip rows where only some cells are empty.

---

## Output

After loading, pass the two DataFrames to the metrics pipeline (see `bdr-metrics.md`). Do not write raw data to disk — only the final `weekly_summary.json` is persisted.
