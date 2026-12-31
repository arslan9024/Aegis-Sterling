# Akoya PMS & Arslan-Only Sheet Sync + Linda MD Direct Chat (2026-12-31)

## 1. Why We Did It
1. **Survey Sync Across Both Sheets**: Field survey results for **Janusia**, **Albizia**, and **Vardon** clusters needed to be reflected in both `Akoya-Oxygen-2023-Arslan-only` (`1gV4-hSAhDyWsivajBb2E2DSs25CMbqhc-6oufP1ZX04`) and `Akoya-Oxygen-PMS` (`1NRqC1GywTZqKGfzeqM3ZrGb2nh9WOyOQr3xHMP4c1-o`), including municipality numbers and owner mobile number extraction.
2. **Status Consistency**: Vacant units must be marked `Looks Vacant ` (`2` in PMS), while all other units in the surveyed cluster that do not already have an active status (`Available for Rent `, `Rented`, `Sale as VOT`, `Occupied by owner`) must be marked `Occupied by owner` (`3` in PMS) so inventory stays in sync.
3. **Linda MD Direct Chat**: Enable **Arslan Malik (MD, `0589969886`)** to chat directly with Linda (`0505760056` / `session-971505760056`) over WhatsApp without lead coaching interference.

## 2. How We Did It
1. **Google Sheets Service Account (`../secrets/google/goraha-key.json`)**:
   - Used `googleapis` (`sheets` v4) with `goraha-key.json` (which has read/write access to both `Akoya-Oxygen-2023-Arslan-only` and `Akoya-Oxygen-PMS`).
   - **`Akoya-Oxygen-2023-Arslan-only`**: Matched `Sheet1` by `Project` (Col `B`) and `Units` (Col `P`), updating `PropertyStatus` (Col `Q`) and `Municipality no ` (Col `S`).
   - **`Akoya-Oxygen-PMS`**: Resolved cluster `Project Code` from `ProjectsInD2` (`JANUSIA` = `9`, `ALBIZIA` = `30`, `VARDON` = `1`), mapped `Door Number` → `P-Number` in `DB_Properties_Door_Numbers` (and updated Municipality in Col `F`), then updated `PropertyStatus` in `DB_Properties` (Col `E`).
2. **Linda MD Direct Chat (`White-Caves-Server/server/services/whatsapp/LindaMultiSimPoolService.ts`)**:
   - Added an MD-authorized check in `handleInboundWhatsAppMessage` for `senderDigits.endsWith('589969886')` to bypass `evaluateRealTimeCoaching` and route directly through `handleInboundWhatsAppMessage`.
