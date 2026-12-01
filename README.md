# OneCall website

A responsive static website for a general handyman and home maintenance business.

## Files
- `index.html` — main website
- `css/styles.css` — layout, responsive styles and branding
- `js/script.js` — mobile navigation, reveal effects and enquiry form validation
- `privacy.html` / `terms.html` — draft legal placeholder pages

## Preview locally
Open `index.html` in a modern browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing
1. Replace the service-area placeholder with the actual operating area.
2. Replace stock photography with genuine OneCall project photos where available. Current photos load from Unsplash and require an internet connection.
3. Connect the enquiry form to a secure form backend (for example, a server endpoint or reputable form provider). The current form validates inputs and shows a demo confirmation but **does not send or store enquiries**.
4. Complete and review the privacy policy and terms with accurate business details.
5. Add genuine customer reviews only, and add verified business information before adding local business schema.
6. Confirm that each advertised service is within the business's competence and legal scope. Refer specialist or regulated work to qualified professionals.

## Form integration
The form handler is in `js/script.js`. Replace the demonstration-only success behaviour with a `fetch()` request to your secure backend. Handle uploads server-side, enforce file type and size limits there too, and never place private API keys in browser code.
