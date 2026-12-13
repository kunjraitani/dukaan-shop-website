# Dukaan Shop Website — Starter v1.0

A responsive, static informational website template for a local shop. It is separate from Dukaan Ledger and contains no accounting database or server code.

## Files

- `index.html` — website page and sections.
- `site-config.js` — shop name, description, address, phone, email and opening hours.
- `assets/styles.css` — responsive layout and styling.
- `assets/script.js` — fills the page from `site-config.js` and controls the mobile menu.
- `assets/favicon.svg` — site icon.
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing on the files.

## 1. Personalize your website before publishing

Open `site-config.js` in Notepad or VS Code and replace the starter information:

```js
window.SHOP_CONFIG = {
  name: "Your actual shop name",
  subline: "LOCAL SHOP · PERSONAL SERVICE",
  eyebrow: "YOUR NEIGHBOURHOOD SHOP",
  heroTitleLine1: "Good things.",
  heroTitleLine2: "Close to home.",
  heroDescription: "Write one or two lines about what your shop sells.",
  heroNote: "A short line about your shop.",
  aboutTitleLine1: "A familiar place",
  aboutTitleLine2: "for everyday needs.",
  aboutDescription: "Write a short, accurate description of your shop.",
  aboutSignoff: "Thank you for supporting local.",
  asideQuote: "Your neighbourhood, your shop.",
  visitIntro: "Come by during our opening hours.",
  address: "Your complete shop address",
  mapUrl: "https://maps.google.com/?q=YOUR_SHOP_LOCATION",
  phone: "+91XXXXXXXXXX",
  email: "",
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
    { day: "Sunday", time: "Closed" }
  ]
};
```

The values above are examples only. Replace them with accurate details. Keep the commas and quotation marks in place. If you do not want to show a phone, email, address or opening hours, leave that value blank (or leave `hours` as an empty array).

This starter intentionally does not invent your shop name, address, products, prices, phone number or timings. Give me those details later and the site can be personalized.

### Add products to the public range section

In the same `site-config.js` file, replace the empty `products` array with real public-facing product details:

```js
products: [
  { name: "Product name", category: "Category", description: "Short description", price: "₹100" },
  { name: "Another product", category: "Category", description: "Short description", price: "" }
],
```

Only add products and prices that you are happy to publish publicly. This public list is manually maintained; it does not connect to Dukaan Ledger or automatically update from your private stock/rate data. Do not put customer information, udhaar balances, sales history, passwords, API keys or `dukaan-data.json` in this public website repository.

## 2. Preview on your laptop

1. Extract this folder.
2. Open the folder and double-click `index.html`.
3. The website should open in your browser. Edit `site-config.js`, save, and refresh to see your changes.

No Python server, npm install or build step is needed for this static website.

## 3. Push the website to GitHub using the browser (easiest)

1. Sign in at <https://github.com>.
2. Click **New repository**.
3. Name it `dukaan-shop-website` (or another name you prefer).
4. Choose **Public** if you are using GitHub Free and want GitHub Pages. Do not upload your ledger database or private shop records.
5. Create the repository.
6. In the new empty repository, choose **Add file → Upload files**.
7. Open the extracted `dukaan-shop-website` folder on your laptop and select its contents — `index.html`, `site-config.js`, `assets` folder, `.nojekyll`, and the other files. Upload the contents, not an extra enclosing `dukaan-shop-website` folder.
8. Ensure `index.html` appears at the repository root (top level).
9. Add a commit message such as `Add shop website` and click **Commit changes**.

## 4. Publish with GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose `main` and folder `/(root)`.
5. Click **Save**.
6. Wait for the deployment to finish. Check the **Actions** tab or return to **Settings → Pages** and click **Visit site**.

For a project repository named `dukaan-shop-website`, the usual URL format is:

`https://YOUR-GITHUB-USERNAME.github.io/dukaan-shop-website/`

The actual URL shown in the Pages settings is authoritative. Updates can take several minutes to publish.

## 5. Push changes later using Git (optional)

Install Git for Windows, open Command Prompt or PowerShell inside the extracted website folder, and run these commands. Replace `YOUR-GITHUB-USERNAME` with your GitHub username:

```bash
git init
git add .
git commit -m "Initial shop website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/dukaan-shop-website.git
git push -u origin main
```

For future changes:

```bash
git add .
git commit -m "Update shop website"
git push
```

Every push to the publishing branch triggers a new Pages deployment when Pages is configured to publish from that branch.

## Hosting and privacy limits

- GitHub Pages serves static files. It cannot run the Python server used by Dukaan Ledger, and it cannot provide the shared `dukaan-data.json` API used by your laptop and phones.
- A Pages site is public on the internet. Never upload `dukaan-data.json`, customer names/phone numbers, udhaar details, transaction history, passwords, secret tokens or backups.
- GitHub's documentation says Pages is not intended as free hosting for an online business or e-commerce site. Use GitHub to store/version the website code, but use a host intended for a real commercial shop website. Cloudflare Pages supports connecting a GitHub repository and automatically deploying commits; see <https://developers.cloudflare.com/pages/get-started/git-integration/>.
- Do not expose the current local Python ledger server publicly. A proper secure backend, authentication, database, backups and HTTPS would be needed before making accounting data internet-accessible.

## Official references

- GitHub Pages: <https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site>
- Configure publishing from a branch: <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>
- GitHub Pages limits and restrictions: <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>
