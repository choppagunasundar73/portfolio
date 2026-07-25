# Setup Guide

## 🎬 Getting Your Portfolio Running

### Step 1: Install Dependencies

Open your terminal in the portfolio directory and run:

```bash
npm install
```

This will install all required packages including React, Vite, Framer Motion, and Tailwind CSS.

### Step 2: Verify Frame Files

Make sure all 240 video frames are in the `/frames/` directory:
- Files should be named: `ezgif-frame-001.jpg` through `ezgif-frame-240.jpg`
- These files are already present in your directory ✅

### Step 3: Start Development Server

```bash
npm run dev
```

Your portfolio will open at `http://localhost:3000`

### Step 4: Customize Your Content

Update these files with your personal information:

#### 📝 Contact Information (`src/components/Contact.jsx`)
- Email address
- LinkedIn profile URL
- GitHub profile URL
- Resume link

#### 👤 About Section (`src/components/About.jsx`)
- Professional summary
- Core expertise areas
- Skills list

#### 💼 Experience (`src/components/Experience.jsx`)
- Job titles and companies
- Employment dates
- Key achievements
- Technologies used

#### 🚀 Projects (`src/components/Projects.jsx`)
- Project titles and descriptions
- Technologies used
- GitHub and demo links
- Project highlights

#### 🎓 Certifications (`src/components/Certifications.jsx`)
- Certification names
- Issuing organizations
- Dates obtained

#### 📚 Research (`src/components/Research.jsx`)
- Publication titles
- Venues and dates
- Co-authors
- Paper links

#### 🛠️ Skills (`src/components/Skills.jsx`)
- Technical skills by category
- Statistics (models deployed, etc.)

### Step 5: Test Responsiveness

- Desktop: Full experience with custom cursor
- Tablet: Touch-optimized layout
- Mobile: Streamlined navigation

### Step 6: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates optimized files in the `dist` folder.

## 🎨 Customization Tips

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'luxury-black': '#0a0a0a',    // Background
  'luxury-blue': '#60a5fa',      // Accent color
  'luxury-glow': '#3b82f6',      // Glow effects
}
```

### Adjusting Animation Speed

In component files, modify Framer Motion `transition` props:

```javascript
transition={{ duration: 0.8 }}  // Slower
transition={{ duration: 0.3 }}  // Faster
```

### Hero Scroll Speed

Edit `src/components/Hero.jsx`:

```javascript
// Adjust the multiplier (currently 0.8)
const progress = Math.max(0, Math.min(1, scrolled / (heroHeight * 0.8)))
```

Higher values = slower animation  
Lower values = faster animation

## 🚀 Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Netlify
1. Run `npm run build`
2. Drag `dist` folder to Netlify
3. Done!

### GitHub Pages
```bash
npm run build
# Deploy dist folder to gh-pages branch
```

## 🐛 Troubleshooting

### Frames Not Loading
- Check that frame files are in `/frames/` directory
- Verify file names match pattern: `ezgif-frame-XXX.jpg`
- Check browser console for 404 errors

### Animations Not Smooth
- Enable hardware acceleration in browser
- Reduce number of simultaneous animations
- Check browser performance tools

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

## 📱 Testing Checklist

- [ ] All sections load correctly
- [ ] Hero animation responds to scroll
- [ ] Navigation works on mobile
- [ ] All links are updated with your info
- [ ] Images load properly
- [ ] Animations are smooth
- [ ] Contact information is correct
- [ ] Responsive on all devices

## 🎯 Performance Optimization

### Compress Frame Images
```bash
# Use imagemagick or similar
for file in frames/*.jpg; do
  convert "$file" -quality 85 "$file"
done
```

### Enable Gzip
Most hosting providers enable this automatically.

### Use CDN
Consider hosting frames on a CDN for faster global delivery.

## 💡 Pro Tips

1. **Update Regularly**: Keep your projects and experience current
2. **Analytics**: Add Google Analytics or similar
3. **SEO**: Update meta tags in `index.html`
4. **Favicon**: Add your own favicon
5. **Social Preview**: Add Open Graph meta tags

## 🤔 Need Help?

- Check browser console for errors
- Verify all dependencies installed correctly
- Test in different browsers
- Check responsive design tools

---

Happy coding! 🚀
