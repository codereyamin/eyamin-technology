# Eyamin Technology website

A static company website in plain HTML, CSS and JavaScript. No build step, no server and no external requests: fonts, icons and images are all in this folder.

## Before you publish

1. **Connect the custom domain.** SEO metadata, `CNAME`, `sitemap.xml` and `robots.txt` are configured for `https://eyamintechnology.com/`. Follow [Use the custom domain](#use-the-custom-domain) to point DNS to GitHub Pages and enable HTTPS.
2. **Check that +8801517822052 is active on WhatsApp.** The site links to it.
3. **Read `privacy.html` and `terms.html`.** They describe how this site works today, but they are a starting draft, not legal advice. Have them reviewed.
4. **Read the service descriptions** and remove anything the company does not offer.

## Run it on your computer

Open `index.html` in a browser. To test it as a web server would deliver it, including the 404 page styles, run this from the folder that contains `eyamin-technology`:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/eyamin-technology/`.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Home: hero, about, services, solutions, why us, process, technology, contact |
| `about.html` | Approach and company information |
| `services.html` | All 16 services in detail |
| `contact.html` | Contact details and enquiry form |
| `privacy.html`, `terms.html` | Policies |
| `404.html` | Shown for missing pages |
| `css/style.css` | Design tokens and all main styles |
| `css/responsive.css` | Changes for smaller screens |
| `js/script.js` | Menu, tabs, section highlighting, back to top, footer year |
| `js/animations.js` | Scroll reveal, process timeline, interactive order example |
| `js/contact.js` | Form checks and email preparation |
| `assets/logo/` | Logo for light and dark backgrounds, single colour, mark and square tile |
| `assets/icons/` | Service icons, favicon and touch icon |
| `assets/images/` | Illustration and social sharing image |
| `assets/fonts/` | Schibsted Grotesk and its Open Font License |
| `favicon.ico`, `robots.txt`, `sitemap.xml`, `CNAME` | Browser, search engine and custom-domain files |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

The header and footer are repeated in each HTML file. If you change a phone number or menu item, use "Replace in Files" in your editor so that every page changes.

Colours are at the top of `css/style.css` under `:root`.

## How the contact form works

The website has no server, so the form cannot send messages by itself. It checks the fields and opens a prepared message in the visitor's email app. It also offers Gmail, WhatsApp and a copy button for visitors without one. The page says this clearly.

To receive messages directly later, connect a form service and update both the form note and the privacy policy.

## Put it on GitHub

1. Sign in to GitHub and create a **public** repository named `eyamin-technology`. Do not add a README there, because this folder already has one.
2. In a terminal, inside this folder, run the following with your own username:

```bash
git init
git add .
git commit -m "Publish company website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/eyamin-technology.git
git push -u origin main
```

Without a terminal: open the new repository, choose **uploading an existing file**, and drag in everything *inside* this folder. `index.html` must be at the top level. The `.nojekyll` file may be hidden on your computer; the site also works without it.

If you use a different repository name, change `/eyamin-technology/` near the top of `404.html`.

## Publish with GitHub Pages

1. In the repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then **Save**.
4. Under **Custom domain**, enter `eyamintechnology.com` and save. The repository's `CNAME` file already contains this domain.
5. Configure the domain's DNS records as described below, then wait for GitHub to verify the domain and enable **Enforce HTTPS**.

Later changes publish automatically when you push to `main`.

## Use the custom domain

The site uses `https://eyamintechnology.com/` as its canonical address. At your domain provider, add these GitHub Pages DNS records:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Remove conflicting A, AAAA or CNAME records for `@`. DNS changes can take up to a day or more. In the repository's **Settings > Pages**, set the custom domain to `eyamintechnology.com`; after the DNS check passes, tick **Enforce HTTPS**. Keep the root `CNAME` file in the published files.

GitHub recommends verifying the domain in your account settings to protect it. Current instructions: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>

## Search engine setup

Already in place: a unique title and description for each page, canonical links, sharing tags, Organization structured data, sitemap, robots file, heading order and image descriptions.

After publishing:

1. Publish the site and connect `eyamintechnology.com` as described above.
2. Add `https://eyamintechnology.com/` to [Google Search Console](https://search.google.com/search-console) and verify it.
3. Submit `https://eyamintechnology.com/sitemap.xml` under **Sitemaps**.
4. Request indexing for the home, services and contact pages.
5. Test the home page with the [Rich Results Test](https://search.google.com/test/rich-results).
6. Create a Google Business Profile with exactly the same name, address and phone number.
7. When you change a page, update its `lastmod` date in `sitemap.xml`.

Search engines can now find the sitemap at the root-domain `robots.txt`. Google Search Console submission is still recommended.

## Notes for a D-U-N-S Number application

- Use the same company name, address and phone number on the website, the application and your official documents. If your trade licence spells the address differently, change the website to match it.
- The site makes no claim of registration, certification, clients or awards. If you add a registration number later, copy it from the document. The place for it is **Company information** in `about.html`.
- A custom domain with an address such as `info@yourdomain.com` usually looks more established than a free email account.
- A website supports an application but does not guarantee approval.

## Final testing checklist

After publishing, check on a real phone and a computer:

- [ ] Canonical and sharing URLs point to `https://eyamintechnology.com/`
- [ ] Every menu and footer link opens the right page or section
- [ ] The mobile menu opens and closes
- [ ] The phone link starts a call, and WhatsApp opens a chat with the right number
- [ ] The contact form opens your email app with the message filled in
- [ ] A test email to eyamintechnology.tech@gmail.com arrives
- [ ] The Google Maps link shows the correct area
- [ ] A made-up address, such as `/test/page`, shows the 404 page with styles
- [ ] The padlock appears and `http://` moves to `https://`
- [ ] Sharing the link in WhatsApp or Facebook shows the title and image
- [ ] Name, address and phone match your official documents
