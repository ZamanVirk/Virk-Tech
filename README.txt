VIRK TECH site (static, no build step)

EDIT
- config.js: WhatsApp, Instagram, YouTube, logo/portrait paths
- products.js: add/edit/remove products
- assets/: images. demos/: view-only product demos

DEPLOY NOW (Netlify, free)
1. Unzip this folder.
2. app.netlify.com > Add new site > Deploy manually > drag the unzipped FOLDER (the one containing index.html).
3. Open the .netlify.app link and test: View demo, Buy on WhatsApp, mobile view.
(_headers is picked up automatically. vercel.json is only for Vercel and is ignored elsewhere.)
Note: Vercel's free Hobby plan is non-commercial only, so use Netlify for now.

MOVE TO HOSTINGER LATER
1. hPanel > Websites > File Manager > public_html.
2. Upload the CONTENTS of this folder (index.html must sit directly inside public_html, not in a subfolder). Keep demos/.htaccess; it applies the demo protection on Hostinger.
3. Connect your domain in hPanel and enable free SSL.
4. Re-test demos and links on the live domain.
