# wearec3.com

C3's website. It is a Vite + React static site, hosted on GitHub Pages, with DNS at GoDaddy.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`. `public/CNAME` pins the custom domain to `www.wearec3.com` (`wearec3.com` forwards to it).

## Contact form

The form has no backend. Submitting it opens the visitor's email app with a message to info@wearec3.com already written, using the subject "Inquiry via wearec3.com from …".
