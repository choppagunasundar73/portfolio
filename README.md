# Premium AI & ML Engineer Portfolio

A luxury, cinematic single-page portfolio website featuring **continuous scroll-controlled video animation throughout the entire page**. The sphere-to-neural-network transformation progresses as you scroll from top to bottom. Built with React, Framer Motion, and modern web technologies.

## 🌟 Features

- **Continuous Scroll-Controlled Animation**: 240 frames that progress through the entire page as background
- **Unified Experience**: Video animation spans all sections - no separate backgrounds
- **Glassmorphism Design**: Premium frosted glass UI elements float over the animated background
- **Smooth Animations**: Framer Motion powered transitions and parallax effects
- **Custom Cursor**: Magnetic cursor interactions on desktop
- **Neural Network Visualization**: Animated canvas background in Skills section (overlays video)
- **Responsive Design**: Fully responsive across all devices
- **Performance Optimized**: Efficient canvas rendering and frame management

## 🎬 How It Works

The entire portfolio uses a **single fixed canvas** that covers the viewport. As you scroll:

- **Start (Top)**: Frame 1 - Simple matte black sphere
- **Middle**: Frames 2-239 - Sphere gradually transforms into neural network
- **End (Bottom)**: Frame 240 - Fully formed glowing neural network

All content sections (About, Experience, Projects, etc.) are **transparent overlays** on top of this continuous animation. The frames map directly to your scroll position across the entire page height.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production files will be in the `dist` folder.

## 📁 Project Structure

```
portfolio/
├── frames/                  # Video frames (240 JPG images)
├── src/
│   ├── components/
│   │   ├── About.jsx       # About section
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx        # Scroll-controlled video hero
│   │   ├── Navigation.jsx
│   │   ├── Projects.jsx
│   │   ├── Research.jsx
│   │   ├── Skills.jsx
│   │   └── hooks/
│   │       └── useInView.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Customization

### Personal Information

Edit the following files to add your information:

1. **About Section** (`src/components/About.jsx`): Update expertise and skills
2. **Experience** (`src/components/Experience.jsx`): Add your work history
3. **Projects** (`src/components/Projects.jsx`): Showcase your projects
4. **Skills** (`src/components/Skills.jsx`): List your technical skills
5. **Certifications** (`src/components/Certifications.jsx`): Add your credentials
6. **Research** (`src/components/Research.jsx`): List publications
7. **Contact** (`src/components/Contact.jsx`): Update contact information

### Colors

The color scheme is defined in `tailwind.config.js`:
- `luxury-black`: #0a0a0a
- `luxury-gray`: #1a1a1a
- `luxury-blue`: #60a5fa
- `luxury-glow`: #3b82f6

### Video Frames

The animation uses 240 frames located in `/public/frames/` directory that serve as a **continuous background for the entire page**. The frames are named:
- `ezgif-frame-001.jpg` through `ezgif-frame-240.jpg`

**Important**: The frames are in the `public` folder so Vite includes them in the build. They are rendered on a fixed canvas that covers the viewport. As you scroll from top to bottom of the page, the animation progresses from frame 1 to frame 240. All content sections are transparent and float over this animated background.

To use your own animation:
1. Export your video as individual frames (240 frames recommended)
2. Name them sequentially with zero-padding
3. Replace files in the `/public/frames/` directory
4. The animation will automatically span the entire page height

## 🎯 Key Technologies

- **React 18**: Modern React with hooks
- **Vite**: Lightning-fast build tool
- **Framer Motion**: Professional animation library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon set
- **Canvas API**: For neural network visualization

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎭 Animation Features

- Scroll-triggered animations using Intersection Observer
- Smooth page transitions
- Parallax effects
- Glassmorphism hover states
- Custom cursor with magnetic effect (desktop only)
- Neural network canvas animation
- Frame-by-frame video scrubbing

## 🔧 Performance Tips

1. **Image Optimization**: Compress frame images for faster loading
2. **Lazy Loading**: Images load as user scrolls
3. **Code Splitting**: Vite handles automatic code splitting
4. **Canvas Optimization**: Neural network animation uses requestAnimationFrame

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📧 Contact

Update contact information in `src/components/Contact.jsx`

---

Built with ❤️ and cutting-edge AI technology
