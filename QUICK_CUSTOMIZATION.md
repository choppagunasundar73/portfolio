# Quick Customization Cheat Sheet

## 🎯 Most Common Changes

### 1. Contact Information (5 min)

**File**: `src/components/Contact.jsx`

**Line 11-34**: Update all contact methods
```javascript
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'YOUR_EMAIL@example.com',        // ← Change
    link: 'mailto:YOUR_EMAIL@example.com',  // ← Change
    color: 'blue'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/YOUR_PROFILE',  // ← Change
    link: 'https://linkedin.com/in/YOUR_PROFILE',  // ← Change
    color: 'blue'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/YOUR_USERNAME',  // ← Change
    link: 'https://github.com/YOUR_USERNAME',  // ← Change
    color: 'purple'
  },
]
```

**Line 112**: Update email in CTA button
```javascript
href="mailto:YOUR_EMAIL@example.com"  // ← Change
```

---

### 2. Hero Title & Subtitle (2 min)

**File**: `src/components/Hero.jsx`

**Line 137-153**: Update hero text
```javascript
<h1>
  <span>Building the</span>
  <span>Future of AI</span>  {/* ← Change this */}
</h1>

<p>
  Transforming ideas into intelligent systems through
  <span> Machine Learning</span>,  {/* ← Customize */}
  <span> Agentic AI</span>, and     {/* ← Customize */}
  <span> Advanced RAG</span>        {/* ← Customize */}
</p>
```

---

### 3. About Section (10 min)

**File**: `src/components/About.jsx`

**Line 39-44**: Update main description
```javascript
<p>
  I'm an AI & Machine Learning Engineer specializing in...
  {/* ← Write your personal intro */}
</p>
```

**Line 76-87**: Update expertise areas
```javascript
[
  'Artificial Intelligence & Machine Learning',  // ← Modify
  'Large Language Models (LLMs)',
  'Agentic AI & Autonomous Systems',
  // ... add or remove skills
]
```

---

### 4. Experience Timeline (15 min)

**File**: `src/components/Experience.jsx`

**Line 8-46**: Update experience entries
```javascript
const experiences = [
  {
    role: 'YOUR JOB TITLE',              // ← Change
    company: 'COMPANY NAME',              // ← Change
    period: '2023 - Present',             // ← Change
    type: 'Full-time',                    // ← Change
    achievements: [
      'Achievement 1...',                 // ← Add your achievements
      'Achievement 2...',
      'Achievement 3...',
      // ... add more
    ],
    icon: Briefcase,
    color: 'blue'
  },
  // ... add more experiences
]
```

---

### 5. Projects (20 min)

**File**: `src/components/Projects.jsx`

**Line 11-51**: Update project details
```javascript
const projects = [
  {
    title: 'YOUR PROJECT NAME',           // ← Change
    subtitle: 'Short description',        // ← Change
    description: 'Brief overview...',     // ← Change
    longDescription: 'Detailed...',       // ← Change
    technologies: ['Python', 'React'],    // ← Update tech stack
    highlights: [
      'Key achievement 1',                // ← Add highlights
      'Key achievement 2',
    ],
    icon: Bot,                            // Choose: Bot, Mic, Brain, etc.
    gradient: 'from-blue-500 to-cyan-500',
    github: 'YOUR_GITHUB_LINK',          // ← Add link
    demo: 'YOUR_DEMO_LINK'               // ← Add link
  },
]
```

---

### 6. Skills (10 min)

**File**: `src/components/Skills.jsx`

**Line 8-23**: Update skill categories
```javascript
const skillCategories = [
  {
    category: 'Languages & Frameworks',    // ← Rename category
    skills: ['Python', 'JavaScript']       // ← Update skills
  },
  {
    category: 'AI & ML',
    skills: ['LangChain', 'LLMs', 'RAG']  // ← Update skills
  },
  // ... add or modify categories
]
```

**Line 130-134**: Update statistics
```javascript
[
  { label: 'AI Models Deployed', value: '15+' },  // ← Change numbers
  { label: 'Production Systems', value: '8+' },   // ← Change numbers
  { label: 'Lines of Code', value: '50K+' }       // ← Change numbers
]
```

---

### 7. Certifications (10 min)

**File**: `src/components/Certifications.jsx`

**Line 8-31**: Update certifications
```javascript
const certifications = [
  {
    title: 'YOUR CERTIFICATION NAME',      // ← Change
    issuer: 'ISSUING ORGANIZATION',        // ← Change
    date: '2023',                          // ← Change
    icon: Award
  },
  // ... add more certifications
]
```

---

### 8. Research Publications (15 min)

**File**: `src/components/Research.jsx`

**Line 8-32**: Update publications
```javascript
const publications = [
  {
    title: 'YOUR PAPER TITLE',             // ← Change
    venue: 'CONFERENCE NAME',              // ← Change
    year: '2023',                          // ← Change
    authors: 'Your Name, et al.',          // ← Change
    abstract: 'Brief description...',      // ← Change
    link: 'PAPER_LINK'                     // ← Add link
  },
  // ... add more publications
]
```

**Line 86-90**: Update research statistics
```javascript
[
  { label: 'Publications', value: '3+' },   // ← Change
  { label: 'Citations', value: '120+' },    // ← Change
  { label: 'H-Index', value: '5' }          // ← Change
]
```

---

### 9. Navigation Logo (2 min)

**File**: `src/components/Navigation.jsx`

**Line 34-38**: Update logo text
```javascript
<span className="glow-text">AI</span>    {/* ← Change */}
<span className="text-luxury-blue ml-1">ML</span>  {/* ← Change */}
```

---

### 10. Page Title & Meta (5 min)

**File**: `index.html`

**Line 6-7**: Update meta information
```html
<meta name="description" content="YOUR DESCRIPTION HERE" />
<title>YOUR NAME - AI & ML Engineer</title>
```

---

## 🎨 Color Customization

**File**: `tailwind.config.js`

**Line 8-12**: Change color scheme
```javascript
colors: {
  'luxury-black': '#0a0a0a',    // Background color
  'luxury-gray': '#1a1a1a',     // Secondary background
  'luxury-blue': '#60a5fa',     // Accent color (buttons, links)
  'luxury-glow': '#3b82f6',     // Glow effects
}
```

### Popular Color Schemes:

**Purple Theme**:
```javascript
'luxury-blue': '#a78bfa',    // Purple
'luxury-glow': '#8b5cf6',
```

**Green Theme**:
```javascript
'luxury-blue': '#34d399',    // Green
'luxury-glow': '#10b981',
```

**Cyan Theme**:
```javascript
'luxury-blue': '#22d3ee',    // Cyan
'luxury-glow': '#06b6d4',
```

---

## ⚡ Performance Tweaks

### Hero Animation Speed

**File**: `src/components/Hero.jsx`

**Line 60**: Adjust scroll sensitivity
```javascript
const progress = scrolled / (heroHeight * 0.8)
// 0.8 = current speed
// 1.2 = slower animation
// 0.5 = faster animation
```

### Animation Durations

**Global**: Search for `duration:` in component files

Fast animations: `duration: 0.3`  
Normal: `duration: 0.6`  
Slow: `duration: 1.0`

---

## 📱 Adding Social Links

**File**: `src/components/Contact.jsx`

Add new contact method to array:
```javascript
{
  icon: Twitter,  // Import from lucide-react
  label: 'Twitter',
  value: '@yourhandle',
  link: 'https://twitter.com/yourhandle',
  color: 'blue'
}
```

---

## 🔧 Common Icon Changes

Import from `lucide-react`:
- `Bot` - Robot/AI projects
- `Mic` - Audio/voice projects
- `Brain` - Intelligence/ML
- `Code` - Development
- `Database` - Data projects
- `Zap` - Performance/speed
- `Shield` - Security
- `Cloud` - Cloud services

---

## 📝 Text Size Adjustments

### Make Hero Text Bigger
**File**: `src/components/Hero.jsx`
```javascript
// Change from:
className="text-5xl md:text-7xl lg:text-8xl"
// To:
className="text-6xl md:text-8xl lg:text-9xl"
```

### Make Section Titles Bigger
Search for section headings and change:
```javascript
// From:
className="text-4xl md:text-6xl"
// To:
className="text-5xl md:text-7xl"
```

---

## ✅ Customization Checklist

- [ ] Update contact email, LinkedIn, GitHub
- [ ] Change hero title and subtitle
- [ ] Write personal About section
- [ ] Add real work experience
- [ ] Update project details and links
- [ ] List your actual skills
- [ ] Add certifications
- [ ] Include research/publications (if applicable)
- [ ] Update page title and meta description
- [ ] Test all links work
- [ ] Replace placeholder content

---

## 🚀 After Customization

1. Save all files
2. Check browser (should auto-refresh with Vite)
3. Test on mobile device
4. Verify all links work
5. Check scroll animation is smooth
6. Test navigation on mobile

---

**Pro Tip**: Make one change at a time and check the result immediately. This makes it easier to catch and fix any issues!
