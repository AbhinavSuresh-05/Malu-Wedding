# Connecting the Join Us RSVP Form to Google Sheets (100% Free)

Your website posts every RSVP to `/api/rsvp` (`Timestamp`, `Name`, `Attending`, `Guests`, `Message`).
To store every submission directly in your Google Sheet:

1. Open your Google Sheet (or create a new one at https://sheets.new).
2. Add these 5 headers in Row 1 (`A1:E1`):
   `Timestamp` | `Name` | `Attending` | `Guests` | `Message`
3. In the Google Sheet menu, click **Extensions → Apps Script**, replace the editor contents with:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.name || "",
      data.attending || "",
      data.guests || 0,
      data.message || ""
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy**, authorize it, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
5. Add that URL as an environment variable:
   - **Local testing:** create `.env.local` with:
     `GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_ID/exec"`
   - **Vercel:** Project → **Settings → Environment Variables** → add `GOOGLE_SHEETS_WEBHOOK_URL` and redeploy.
