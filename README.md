# ADDGENIE website

Plain HTML, CSS and JavaScript. No framework, no build step.

## Structure
```
netlify.toml            Netlify settings and security headers
public/                 <- publish directory (this is what gets hosted)
  index.html            page, SEO tags, hidden Netlify form
  404.html  robots.txt  sitemap.xml
  assets/css/styles.css
  assets/js/content.js  EDIT HERE: contact details, copy, services, wishes
  assets/js/app.js      site logic (navigation, accordion, carousel, form)
  assets/img/           mascot (svg/png), favicons, og-image.png
```

## Deploy on Netlify through GitHub
- Build command: leave blank
- Publish directory: `public`

1. Create a GitHub repository and upload everything in this folder (keep `netlify.toml` at the top level).
2. In Netlify: Add new site > Import an existing project > GitHub > pick the repo.
3. Leave the build command empty, set publish directory to `public` (netlify.toml already says this), then Deploy.
4. Site configuration > Domain management: add your domain.

## Before launch
1. Open `public/assets/js/content.js` and fill `CONFIG` (phone, email, address, WhatsApp number with country code and no +, social links).
2. Replace `https://YOUR-DOMAIN` with your real domain in `public/index.html`, `public/robots.txt` and `public/sitemap.xml`.
3. Replace the case study placeholders in `content.js` with real work only.

## Contact form
The form uses Netlify Forms (form name: `enquiry`), detected from the hidden form in `index.html` at deploy time.
- Submissions appear in Netlify > Forms.
- For email alerts: Forms > Form notifications > Add notification > Email.
- Free plan allows about 100 submissions per month.
- It does not work on a plain local file; it works once deployed on Netlify.
- If a submission fails, visitors see a fallback with WhatsApp and copy buttons.

## Local preview
`cd public && python3 -m http.server 8000`
