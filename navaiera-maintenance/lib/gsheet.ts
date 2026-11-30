// The deployed Google Apps Script Web App URL (doPost handler that writes to
// the "Contact" / "Enroll" Google Sheet tabs and sends admin + confirmation
// emails). Same endpoint the original static site used.
//
// Can be overridden via NEXT_PUBLIC_GSHEET_ENDPOINT if the deployment URL
// ever changes (e.g. redeploying the script issues a new /exec URL).
export const GSHEET_ENDPOINT =
  process.env.NEXT_PUBLIC_GSHEET_ENDPOINT ||
  "https://script.google.com/macros/s/AKfycbxh_CdbsCTdpsZsq2L-N5AS9_GPrzeUEs3QAELakTrMTUb7uT4mlwwIDNm-_kSmJeVs0Q/exec";
