# Sprout Pot landing page

`index.html` is a static page with a native signup. `apps-script/Code.gs` writes signups into a Google Sheet.

## How signup works
1. A visitor types an email and taps one button. That is the whole signup, and it is saved right away.
2. Three optional tap questions appear (struggle, decor, price). Each tap updates the same row, matched by email.

## Connect Google Sheets (5 minutes)
1. Create a Google Sheet.
2. Open **Extensions > Apps Script**, paste in `apps-script/Code.gs`, and save.
3. **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and authorize.
4. Copy the `/exec` URL into `config.js` as `SHEET_ENDPOINT`.
5. Open `index.html`, sign up, and check the **Waitlist** tab.

After editing `Code.gs`, use **Deploy > Manage deployments > Edit > New version**.

## Notes
- With an empty `SHEET_ENDPOINT` the page runs in demo mode and keeps data in the browser only.
- The browser can't read Apps Script's reply, so the page shows success once the request is sent. The sheet is the source of truth.
- Host `index.html` and `config.js` on any static host (Netlify Drop, GitHub Pages, Vercel).
