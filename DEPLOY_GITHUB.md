# GitHub Pages Deployment Guide

Your portfolio is configured to deploy to: **https://choppagunasundar73.github.io/portfolio**

## 🚀 Quick Deploy Steps

### 1. Install Dependencies (if not already done)

```bash
npm install
```

This will install `gh-pages` package needed for deployment.

### 2. Create GitHub Repository

1. Go to https://github.com/choppagunasundar73
2. Click "New Repository"
3. Name it: **portfolio**
4. Make it **Public**
5. Don't initialize with README (you already have files)
6. Click "Create repository"

### 3. Initialize Git (if not already done)

```bash
cd /Users/choppagunasundar73/Downloads/portfolio
git init
git add .
git commit -m "Initial commit: Premium AI portfolio"
```

### 4. Link to GitHub

```bash
git remote add origin https://github.com/choppagunasundar73/portfolio.git
git branch -M main
git push -u origin main
```

### 5. Deploy to GitHub Pages

```bash
npm run deploy
```

This command will:
- Build your portfolio (`npm run build`)
- Create a `gh-pages` branch
- Push the built files to that branch
- Deploy automatically

### 6. Enable GitHub Pages

1. Go to: https://github.com/choppagunasundar73/portfolio/settings/pages
2. Under "Source", select branch: **gh-pages**
3. Click "Save"

### 7. Wait & Visit

- Wait 1-2 minutes for deployment
- Visit: **https://choppagunasundar73.github.io/portfolio**

---

## 🔄 Update Your Portfolio

Whenever you make changes:

```bash
# Make your changes to files
git add .
git commit -m "Update portfolio content"
git push

# Deploy the changes
npm run deploy
```

---

## ⚙️ Configuration Details

Your portfolio is already configured:

**package.json**
```json
{
  "homepage": "https://choppagunasundar73.github.io/portfolio",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**vite.config.js**
```javascript
export default defineConfig({
  base: '/portfolio/',  // Important for GitHub Pages
  // ...
})
```

---

## 🐛 Troubleshooting

### Deployment Fails

```bash
# Clear cache and try again
rm -rf node_modules package-lock.json
npm install
npm run deploy
```

### Site Shows 404

1. Check GitHub Pages settings (step 6 above)
2. Make sure branch is `gh-pages`
3. Wait a few minutes and refresh

### Images/Frames Not Loading

- Make sure frames are in the `/frames/` directory
- Check browser console for 404 errors
- Verify all 240 frames are present

### Site Looks Broken

- Clear browser cache (Cmd+Shift+R on Mac)
- Check console for errors
- Verify all dependencies installed

---

## 🎯 Custom Domain (Optional)

Want to use your own domain like `gunasundar.com`?

1. Buy domain from provider (Namecheap, GoDaddy, etc.)
2. Add file `public/CNAME` with your domain:
   ```
   gunasundar.com
   ```
3. Update DNS records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   Value: 185.199.109.153
   Value: 185.199.110.153
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: choppagunasundar73.github.io
   ```
4. Update `package.json`:
   ```json
   "homepage": "https://gunasundar.com"
   ```
5. Update `vite.config.js`:
   ```javascript
   base: '/'  // Remove /portfolio/
   ```
6. Deploy again: `npm run deploy`

---

## 📊 Deployment Checklist

Before deploying, make sure:

- [ ] All personal information is updated
- [ ] Contact links work (email, LinkedIn, GitHub, phone)
- [ ] All 240 frames are in `/frames/` directory
- [ ] No placeholder content remains
- [ ] Site works locally (`npm run dev`)
- [ ] No console errors in browser
- [ ] Responsive on mobile (test with DevTools)

---

## 🎉 You're Done!

Your portfolio will be live at:
**https://choppagunasundar73.github.io/portfolio**

Share this link:
- On your resume
- LinkedIn profile
- Email signature
- GitHub profile README
- Twitter/X bio

---

## 📝 Commands Summary

```bash
# Development
npm run dev          # Start local dev server

# Building
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run deploy       # Deploy to GitHub Pages

# Git
git add .
git commit -m "message"
git push
```

---

**Need help?** Check the main DEPLOYMENT.md file for more options like Vercel or Netlify.

Good luck! 🚀
