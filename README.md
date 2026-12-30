# WebbieCare website

Plain HTML, CSS and JavaScript. No packages, no build step, no paid hosting.

## Files
| File | What to change there |
|---|---|
| js/data.js | All text, prices, plans, team, industries, contact details |
| css/style.css | Colours and design (top of file) |
| js/app.js | Page layout |
| *.html | Page titles and descriptions |
| images/ | Your logo (logo.jpg) and pictures (keep the same file names) |

## 1. Run in VS Code
1. Unzip, then open the folder `webbiecare-site` in VS Code.
2. Get the pictures (needs Node 18+, old site must be online): `node download-images.js`
3. Install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

## 2. Put it on GitHub
Create a new **public** repository on github.com, for example `webbiecare-website`, without a README.
Then in the VS Code terminal (replace YOUR-USERNAME):

    git init
    git add .
    git commit -m "New WebbieCare website"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/webbiecare-website.git
    git push -u origin main

## 3. Turn on free hosting (GitHub Pages)
Repository > Settings > Pages > Source: "Deploy from a branch" > Branch: `main`, folder `/ (root)` > Save.
After a few minutes the site is at `https://YOUR-USERNAME.github.io/webbiecare-website/`.

## 4. Your domain (webbiecare.co.in), if you own it
1. Settings > Pages > Custom domain: `webbiecare.co.in` > Save.
2. At your domain provider add four A records for `@`:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
3. Add a CNAME record: `www` -> `YOUR-USERNAME.github.io`
4. When the check passes, tick "Enforce HTTPS".

## Updating later
Edit, then: `git add . && git commit -m "Update" && git push`
