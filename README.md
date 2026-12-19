# TradeLock Africa website

A one-page site in plain HTML, CSS and JavaScript. No framework, no build step:
open `index.html` in a browser and it works.

## Files

```
tradelock-site/
├── index.html      All the words and the structure, one <section> per part of the page
├── css/styles.css  How it looks: colours, spacing, layout, phone sizes
├── js/main.js      What moves: phone menu, waitlist pop-up, form checks, footer year
└── README.md       This file
```

## How the three files work together

- **HTML is the content.** Each part of the page is a `<section>` with an `id`
  (`features`, `how`, `solutions`, `pricing`, `faq`, `about`, `contact`).
  Menu links like `href="#pricing"` jump to the section with that id.
- **CSS is the look.** The colours sit at the top as variables (`--navy`, `--green`).
  Change one line there and the whole site follows. The `@media` blocks at the bottom
  rearrange things for phones.
- **JavaScript is the behaviour.** It finds elements with `document.querySelector`
  and reacts to clicks and form submits with `addEventListener`.

## Still to fill in (search the code for `PLACEHOLDER`)

1. **About section**: no text yet. The old site's menu linked to it, but it never existed.
2. **Logo**: a simple drawn shield stands in. Swap in your real logo file.
3. **Fee Calculator**: the link points to Pricing until that page exists.
4. **Login** and **Help Center**: links do nothing until those pages exist.
5. **Business email** in the Contact section.
6. **Forms don't save anything yet** (see below).

## Making the forms actually save signups

A web page alone can't store data. `saveSignup()` in `js/main.js` is the one place to change.
Common options, from simplest:

- **Formspree** or **Basin**: a form service that emails you each signup. Free tiers exist.
- **Google Sheets** with a small Google Apps Script: each signup becomes a row.
- **Netlify Forms**: free if you host the site on Netlify.
- **Supabase**: a real database, more work, worth it once you build the app.

## Putting it online

Any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages.
You upload these files, then point `tradelockafrica.com` at the new host in your domain settings.
try