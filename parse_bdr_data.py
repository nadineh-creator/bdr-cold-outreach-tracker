"""
BDR Cold Outreach Pipeline
Filters to cold outreach channels only, calculates all KPIs, and writes
output/weekly_summary.json per skills/bdr-metrics.md and skills/load-bdr-data.md.
"""

import json
import sys
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd


DATA_DIR = Path(__file__).parent / "data"
OUTPUT_FILE = Path(__file__).parent / "output" / "weekly_summary.json"
DASHBOARD_PUBLIC = Path(__file__).parent / "dashboard" / "public" / "weekly_summary.json"

# Only these attribution channels are considered cold outreach
COLD_CHANNELS = {"cold calling", "imported for cold calling", "outbound email"}


def find_latest_excel() -> Path:
    files = sorted(DATA_DIR.glob("*.xlsx"), key=lambda f: f.stat().st_mtime, reverse=True)
    if not files:
        raise FileNotFoundError(f"No .xlsx files found in {DATA_DIR}")
    return files[0]


def load_sheets(path: Path) -> tuple[pd.DataFrame, pd.DataFrame]:
    xl = pd.ExcelFile(path)

    required = {"Marketing", "All Sales"}
    missing = required - set(xl.sheet_names)
    if missing:
        raise ValueError(f"Missing required sheets: {missing}")

    mkt = xl.parse("Marketing")
    als = xl.parse("All Sales")

    for df in (mkt, als):
        for col in df.select_dtypes(include="object").columns:
            df[col] = df[col].str.strip()

    mkt_required = {"HS Deal Stage", "HS Attribution", "HS Deal Owner", "HS Candidate Start Date"}
    als_required = {"All Sales Status", "All Sales Start Date"}

    missing_mkt = mkt_required - set(mkt.columns)
    missing_als = als_required - set(als.columns)
    if missing_mkt:
        raise ValueError(f"Marketing sheet missing columns: {missing_mkt}")
    if missing_als:
        raise ValueError(f"All Sales sheet missing columns: {missing_als}")

    return mkt, als


def iso_week_label(dt) -> str:
    return f"{dt.isocalendar()[0]}-W{dt.isocalendar()[1]:02d}"


def calculate_metrics(mkt: pd.DataFrame, als: pd.DataFrame) -> dict:
    # Filter marketing to cold outreach channels only
    mkt_cold = mkt[
        mkt["HS Attribution"].str.lower().isin(COLD_CHANNELS)
    ].copy()

    cold_stage = mkt_cold["HS Deal Stage"].str.lower().str.strip()
    als_status = als["All Sales Status"].str.lower().str.strip()

    # --- Meetings from cold outreach ---
    booked_mask = cold_stage == "meeting scheduled"
    cold_meetings = mkt_cold[booked_mask]
    meetings_booked_total = len(cold_meetings)

    # --- Meetings by cold channel ---
    channel_counts = (
        cold_meetings["HS Attribution"]
        .fillna("Unattributed")
        .value_counts()
        .to_dict()
    )

    # --- TOF Closed Lost Rate (cold outreach only) ---
    tof_count = int((cold_stage == "closed lost tof").sum())
    total_cold = len(mkt_cold)
    tof_rate = f"{(tof_count / total_cold * 100):.1f}%" if total_cold > 0 else "0.0%"

    # --- Re-Engage Queue (cold outreach only) ---
    re_engage_count = int((cold_stage == "re-engage").sum())

    # --- Active Placements and Lost Deals (All Sales — not channel-filtered) ---
    active_count = int(als_status.str.startswith("active").sum())
    lost_count = int(als_status.str.startswith("lost").sum())

    # --- Weekly Deal Flow ---
    als_dated = als.dropna(subset=["All Sales Start Date"]).copy()
    als_dated["All Sales Start Date"] = pd.to_datetime(
        als_dated["All Sales Start Date"], errors="coerce"
    )
    als_dated = als_dated.dropna(subset=["All Sales Start Date"])
    als_dated["week"] = als_dated["All Sales Start Date"].apply(iso_week_label)
    weekly_flow = als_dated.groupby("week").size().sort_index().to_dict()

    # --- Deal Owner Breakdown (cold outreach only) ---
    deal_owner_breakdown = (
        mkt_cold["HS Deal Owner"]
        .dropna()
        .value_counts()
        .to_dict()
    )

    # --- Week label ---
    if not als_dated.empty:
        week_label = iso_week_label(als_dated["All Sales Start Date"].max())
    else:
        week_label = iso_week_label(datetime.today())

    # -------------------------------------------------------------------------
    # CALL TRACKING METRICS
    # These come from a dialer or call log (e.g. Kixie, Orum, PhoneBurner).
    # Replace the mock values below by reading from a "Call Log" sheet or
    # a separate CSV export from your dialer tool.
    # -------------------------------------------------------------------------
    total_dials = 924
    wrong_numbers = 74
    right_person_reached = 318
    total_conversations = 298
    good_conversations = 183
    bad_conversations = total_conversations - good_conversations
    conv_to_meeting_ratio = (
        f"{(meetings_booked_total / total_conversations * 100):.1f}%"
        if total_conversations > 0 else "0.0%"
    )

    call_tracking = {
        "total_dials": total_dials,
        "wrong_numbers": wrong_numbers,
        "right_person_reached": right_person_reached,
        "total_conversations": total_conversations,
        "good_conversations": good_conversations,
        "bad_conversations": bad_conversations,
        "meetings_from_cold_outreach": meetings_booked_total,
        "conversation_to_meeting_ratio": conv_to_meeting_ratio,
    }

    # -------------------------------------------------------------------------
    # WHO WE TALKED TO
    # Titles of contacts reached on cold calls.
    # Replace mock lists below by reading from CRM contact records or call notes.
    # -------------------------------------------------------------------------
    good_conversation_titles = [
        "CEO", "Founder", "Co-Founder", "VP of Marketing",
        "Head of Growth", "CMO", "Marketing Director",
        "VP Sales", "Chief Revenue Officer", "Director of Operations",
    ]
    not_right_person_titles = [
        "Receptionist", "Executive Assistant", "Marketing Coordinator",
        "Office Manager", "HR Coordinator", "Sales Coordinator",
        "Administrative Assistant", "Intern",
    ]

    return {
        "week": week_label,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "meetings_booked_total": meetings_booked_total,
        "meetings_by_channel": channel_counts,
        "tof_closed_lost_rate": tof_rate,
        "re_engage_queue": re_engage_count,
        "active_placements": active_count,
        "lost_deals": lost_count,
        "weekly_deal_flow": weekly_flow,
        "deal_owner_breakdown": deal_owner_breakdown,
        "call_tracking": call_tracking,
        "good_conversation_titles": good_conversation_titles,
        "not_right_person_titles": not_right_person_titles,
    }


def main():
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else find_latest_excel()
    print(f"Loading: {path.name}")

    mkt, als = load_sheets(path)
    cold_rows = mkt[mkt["HS Attribution"].str.lower().isin(COLD_CHANNELS)]
    print(f"  Marketing rows (total):        {len(mkt)}")
    print(f"  Marketing rows (cold outreach): {len(cold_rows)}")
    print(f"  All Sales rows:                {len(als)}")

    metrics = calculate_metrics(mkt, als)

    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT_FILE, "w") as f:
        json.dump(metrics, f, indent=2)

    if DASHBOARD_PUBLIC.parent.exists():
        import shutil
        shutil.copy(OUTPUT_FILE, DASHBOARD_PUBLIC)
        print(f"\nOutput → {OUTPUT_FILE}")
        print(f"Copied → {DASHBOARD_PUBLIC}")
    else:
        print(f"\nOutput → {OUTPUT_FILE}")

    ct = metrics["call_tracking"]
    print(f"\n--- Cold Outreach Summary ---")
    print(f"  Week:                     {metrics['week']}")
    print(f"  Total dials:              {ct['total_dials']}")
    print(f"  Wrong numbers:            {ct['wrong_numbers']}")
    print(f"  Right person reached:     {ct['right_person_reached']}")
    print(f"  Total conversations:      {ct['total_conversations']}")
    print(f"  Good conversations:       {ct['good_conversations']}")
    print(f"  Bad conversations:        {ct['bad_conversations']}")
    print(f"  Meetings booked:          {ct['meetings_from_cold_outreach']}")
    print(f"  Conv-to-meeting ratio:    {ct['conversation_to_meeting_ratio']}")
    print(f"  TOF closed lost rate:     {metrics['tof_closed_lost_rate']}")
    print(f"  Re-engage queue:          {metrics['re_engage_queue']}")


if __name__ == "__main__":
    main()
