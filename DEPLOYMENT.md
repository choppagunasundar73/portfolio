# Deployment Guide 🚀

## Prerequisites

Before deploying, ensure:

- ✅ All personal information is updated
- ✅ All links are working
- ✅ Content is proofread
- ✅ Tested on multiple devices
- ✅ `npm run build` completes successfully

---

## Option 1: Vercel (Recommended) ⭐

**Why Vercel?**

- Zero configuration needed
- Automatic HTTPS
- Global CDN
- Perfect for React/Vite
- Free tier is generous

### Setup

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```
2. **Login to Vercel**

   ```bash
   vercel login
   ```
3. **Deploy**

   ```bash
   vercel
   ```

   Follow the prompts:

   - Set up and deploy? **Y**
   - Which scope? (Choose your account)
   - Link to existing project? **N**
   - What's your project's name? `ai-portfolio` (or your choice)
   - In which directory is your code located? `./`
   - Want to override settings? **N**
4. **Production Deployment**

   ```bash
   vercel --prod
   ```

### Auto-Deploy from Git

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

**Result**: Every git push automatically deploys! 🎉

---

## Option 2: Netlify

**Why Netlify?**

- Drag-and-drop deployment
- Form handling built-in
- Serverless functions
- Great free tier

### Method A: Drag & Drop

1. **Build Your Site**

   ```bash
   npm run build
   ```
2. **Go to Netlify**

   - Visit [netlify.com](https://netlify.com)
   - Login or signup
   - Drag `dist` folder to the deployment area
3. **Done!** Your site is live.

### Method B: Git Integration

1. Push code to GitHub
2. Login to Netlify
3. Click "New site from Git"
4. Connect your repository
5. Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Custom Domain on Netlify

1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records as instructed
4. Enable HTTPS (automatic)

---

## Option 3: GitHub Pages

**Why GitHub Pages?**

- Free hosting
- Good for personal projects
- Integrated with GitHub

### Setup

1. **Install gh-pages**

   ```bash
   npm install --save-dev gh-pages
   ```
2. **Update package.json**

   ```json
   {
     "homepage": "https://yourusername.github.io/portfolio",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```
3. **Deploy**

   ```bash
   npm run deploy
   ```
4. **Enable GitHub Pages**

   - Go to repository settings
   - Scroll to "Pages"
   - Source: `gh-pages` branch
   - Save

**Note**: Update `base` in `vite.config.js`:

```javascript
export default defineConfig({
  base: '/portfolio/', // your repo name
  plugins: [react()],
})
```

---

## Option 4: AWS S3 + CloudFront

**Why AWS?**

- Extremely scalable
- Full control
- Professional hosting
- Global CDN

### Setup

1. **Build**

   ```bash
   npm run build
   ```
2. **Create S3 Bucket**

   - Go to AWS Console
   - Create bucket (e.g., `my-portfolio`)
   - Enable static website hosting
   - Bucket policy for public read
3. **Upload Files**

   ```bash
   aws s3 sync dist/ s3://my-portfolio --delete
   ```
4. **CloudFront (Optional)**

   - Create distribution
   - Point to S3 bucket
   - Configure SSL certificate
   - Set up custom domain

---

## Option 5: Firebase Hosting

**Why Firebase?**

- Google infrastructure
- Fast global CDN
- Easy CLI
- Good analytics

### Setup

1. **Install Firebase Tools**

   ```bash
   npm install -g firebase-tools
   ```
2. **Login**

   ```bash
   firebase login
   ```
3. **Initialize**

   ```bash
   firebase init hosting
   ```

   Select:

   - Public directory: `dist`
   - Single-page app: `yes`
   - GitHub integration: (optional)
4. **Build & Deploy**

   ```bash
   npm run build
   firebase deploy
   ```

---

## Custom Domain Setup

### For Vercel

1. Go to project settings
2. Domains tab
3. Add domain
4. Update DNS:

   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### For Netlify

1. Site settings → Domain management
2. Add custom domain
3. Update DNS:

   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   ```

   ```
   Type: CNAME
   Name: www
   Value: [your-site].netlify.app
   ```

---

## Environment Variables

If you add environment variables:

### Vercel

```bash
vercel env add VITE_API_KEY production
```

### Netlify

1. Site settings → Environment variables
2. Add variables with `VITE_` prefix

### GitHub Pages

Use `vite-plugin-environment` or include in build command

---

## Performance Optimization

### Before Deployment

1. **Compress Images**

   ```bash
   # Install imagemagick
   brew install imagemagick

   # Compress frames
   for f in frames/*.jpg; do
     convert "$f" -quality 85 "$f"
   done
   ```
2. **Check Bundle Size**

   ```bash
   npm run build
   # Check dist folder size
   du -sh dist
   ```
3. **Analyze Bundle**

   ```bash
   npm install --save-dev rollup-plugin-visualizer
   ```

   Add to `vite.config.js`:

   ```javascript
   import { visualizer } from 'rollup-plugin-visualizer'

   export default defineConfig({
     plugins: [
       react(),
       visualizer({ open: true })
     ],
   })
   ```

### After Deployment

1. **Enable Compression**

   - Most platforms enable Gzip/Brotli automatically
   - Verify in Network tab (check encoding)
2. **Test Performance**

   - [PageSpeed Insights](https://pagespeed.web.dev/)
   - [GTmetrix](https://gtmetrix.com/)
   - [WebPageTest](https://www.webpagetest.org/)
3. **Monitor**

   - Set up Google Analytics
   - Monitor error logs
   - Check user engagement

---

## SEO Checklist

Before going live:

- [ ] Title tag is descriptive
- [ ] Meta description is compelling
- [ ] Open Graph tags added
- [ ] Twitter card tags added
- [ ] Favicon included
- [ ] robots.txt configured
- [ ] sitemap.xml created

### Add to `index.html`:

```html
<!-- Open Graph -->
<meta property="og:title" content="Your Name - AI & ML Engineer" />
<meta property="og:description" content="Building the future of AI..." />
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:url" content="https://yoursite.com" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Your Name - AI & ML Engineer" />
<meta name="twitter:description" content="Building the future of AI..." />
<meta name="twitter:image" content="/twitter-image.jpg" />

<!-- Favicon -->
<link rel="icon" type="image/png" href="/favicon.png" />
```

---

## Analytics Setup

### Google Analytics

1. Get tracking ID from [analytics.google.com](https://analytics.google.com)
2. Add to `index.html` before `</head>`:

   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf node_modules
rm package-lock.json
npm install

# Try build again
npm run build
```

### 404 on Refresh

**Solution**: Configure routing for SPA

**Netlify**: Create `public/_redirects`:

```
/*    /index.html   200
```

**Vercel**: Create `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Images Not Loading

- Check file paths (case-sensitive!)
- Verify images are in `public/` or referenced correctly
- Check browser console for 404s

### Slow Load Times

- Compress images more
- Consider lazy loading for frames
- Enable CDN
- Check network tab in DevTools

---

## Launch Checklist

Final checks before announcing:

- [ ] All content is final and proofread
- [ ] All links work (especially external ones)
- [ ] Mobile responsive on real devices
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Performance scores are good
- [ ] Analytics tracking works
- [ ] Custom domain configured (if using)
- [ ] HTTPS is enabled
- [ ] SEO tags are complete
- [ ] Social media preview looks good
- [ ] Contact form/email works
- [ ] No console errors
- [ ] Lighthouse audit passes

---

## Post-Launch

1. **Share on Social Media**

   - LinkedIn
   - Twitter
   - Dev.to
   - Reddit (r/webdev)
2. **Add to Resume/CV**

   - Include portfolio link
   - Mention in cover letters
3. **Monitor Performance**

   - Check analytics weekly
   - Review error logs
   - Track conversion (contacts)
4. **Iterate**

   - Add new projects as you build them
   - Keep experience updated
   - Refresh content quarterly

---

## Support

If deployment fails:

1. Check platform documentation
2. Review error messages carefully
3. Google the specific error
4. Check platform status pages
5. Ask in platform's community forums

---

**Congratulations!** 🎉 Your portfolio is live and making an impression!

Remember: A portfolio is never "done" - keep it updated with your latest work!
