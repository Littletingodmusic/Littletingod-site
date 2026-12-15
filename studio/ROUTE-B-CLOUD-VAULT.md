# ROUTE B — CLOUD VAULT BOOTSTRAP
**Date:** 2026-12-14
**Artist selection:** dedicated external cloud vault + PC backup; not ZIP-first intake.

## Work completed
A Drive-backed ChatGPT Space named **LTG Studio — Control Room** was created. It is an operational working area, **not the large-media storage account**.
- Space ID: `page_space_45785d9952e88191a8d233cd91529db5`
- Start: https://chatgpt.com/space/page_89d41b0136b48191bf4a56fa4117a316
- Intake: https://chatgpt.com/space/page_cd016c9b4838819188266eead77ac781
- Access/approvals: https://chatgpt.com/space/page_ce858e6f69488191a4e4a10fcd998065

## Architecture
**Source-of-truth media**: external cloud folder `LTG_STUDIO_VAULT` — pending artist creation + actual provider connector. Recommended folder names: `00_INBOX`, `01_PUBLIC_RELEASES`, `02_PROJECTS`, `03_BRAND`, `04_STUDIO_RECORDS`, `99_HOLDING`. Artist need only create top folder; finer structure can be provisioned when write access works.
**Studio workspace/catalog**: ChatGPT Space pages (active).
**Versioned code, decisions and canon**: GitHub repo, development branch; main untouched.
**Backup**: PC/offline second copy; sync is not a backup on its own.

## Pending external access
An external media provider was not yet chosen. No direct iCloud Photos, OneDrive, Dropbox, or Google Drive media connector has been established in this conversation. Cloud folder URL alone may not give assistant write/list capability. Test read access on a non-sensitive sample before copying thousands of personal photos. Prefer folder dedicated to LTG, never entire family photo library.

## Intake protocol
1. Capture file count, bytes, extensions, source paths, SHA-256, timestamps when accessible.
2. Avoid moving originals during first pass. Exact duplicates are flagged, not deleted.
3. Cross-reference released film YouTube IDs and source projects by artist confirmation; never infer overall LTG style from a single film's frames.
4. Visual characterization groups projects by composition, consciously authored colors, textures, characters and generation histories, with confidence/provenance.
5. Make preview sheets and dossiers. Only publish approved selects.

## Artist next action
Create private root `LTG_STUDIO_VAULT` in preferred cloud drive from Windows PC, then provide only the folder link/service name. Studio will verify actual connector rights and report next minimal step. No whole-photo-library connection or password requested. Do not manually sort or rename contents.
