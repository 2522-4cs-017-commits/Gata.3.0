# Google Sheet database setup

1. Create a new Google Sheet (e.g. "GATA 3.0 Registrations").
2. **Extensions → Apps Script**. Delete the default code and paste in `Code.gs`. Save.
3. **Deploy → New deployment** → gear icon → **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, authorise when asked (Advanced → Go to project).
4. Copy the **Web app URL** (ends in `/exec`). Opening it in a browser should show `{"ok":true,...}`.
5. In `gata-react/`, create `.env.local`:

   ```
   VITE_SHEET_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
   ```

   Restart `npm run dev`. On Vercel, add the same variable under
   Project → Settings → Environment Variables, then redeploy.

The `Registrations` tab and its header row are created automatically on the first submission.

If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the same URL serves the new code.
