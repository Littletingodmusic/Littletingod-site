# Bridge 001 — Local read-only iCloud inventory
Date: 2026-12-14

**Status:** executable Windows PowerShell + CMD bridge package built and available as conversation download. No direct iCloud connector established; no cloud file read or background ingestion claimed.

The package `LTG_Vault_Bridge_001.zip` contains:
- `START_HERE.cmd` — launches the PowerShell inventory locally
- `LTG_Vault_Inventory.ps1` — prompts for exact `LTG_STUDIO_VAULT`, enumerates file names, sizes, types and dates read-only; refuses mismatched directory names; skips directory reparse links; creates local output under Documents\LTG_STUDIO_REPORTS
- `README.txt` — setup and privacy notes

Produces a non-sensitive summary and a CSV manifest. The summary should be reviewed/uploaded first; CSV carries file names and requires user review before upload. This is a **PC visibility test**, not an authenticated ChatGPT iCloud connection. Do not upload file paths or source media to a public GitHub repository without explicit authorization. Future bridge should preferably use a private provider integration and granular access rather than credential-sharing or public link-sharing.

## Follow-up
User selects only their dedicated LTG folder via file picker and runs one local read-only scan. Study summary and actual result; then select an authorized remote bridge capable of private listing and processing. No bulk uploads or delete/move actions yet.
