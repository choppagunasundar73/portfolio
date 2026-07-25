import React, { useEffect, useRef, useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Education from './components/Research'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'

function App() {
  const canvasRef = useRef(null)
  const [currentFrame, setCurrentFrame] = useState(0)
  const [images, setImages] = useState([])
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const frameCount = 240

  // Preload all frames
  useEffect(() => {
    const loadedImages = []
    let loadedCount = 0

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image()
      const frameNumber = i.toString().padStart(3, '0')
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`
      
      img.onload = () => {
        loadedCount++
        if (loadedCount === frameCount) {
          setImagesLoaded(true)
        }
      }
      
      loadedImages.push(img)
    }

    setImages(loadedImages)
  }, [])

  // Update frame based on scroll through entire page
  useEffect(() => {
    if (!imagesLoaded || images.length === 0) return

    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      
      // Calculate progress through entire page
      const progress = Math.max(0, Math.min(1, scrolled / documentHeight))
      
      // Map progress to frame number
      const frameIndex = Math.floor(progress * (frameCount - 1))
      setCurrentFrame(frameIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [imagesLoaded, images])

  // Draw current frame on canvas
  useEffect(() => {
    if (!imagesLoaded || !images[currentFrame]) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const img = images[currentFrame]

    // Set canvas size
    const scale = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * scale
    canvas.height = window.innerHeight * scale
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    ctx.scale(scale, scale)

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Calculate scaling to cover canvas while maintaining aspect ratio
    const canvasAspect = canvas.width / canvas.height
    const imgAspect = img.width / img.height

    let drawWidth, drawHeight, offsetX, offsetY

    if (canvasAspect > imgAspect) {
      drawWidth = canvas.width / scale
      drawHeight = drawWidth / imgAspect
      offsetX = 0
      offsetY = (canvas.height / scale - drawHeight) / 2
    } else {
      drawHeight = canvas.height / scale
      drawWidth = drawHeight * imgAspect
      offsetX = (canvas.width / scale - drawWidth) / 2
      offsetY = 0
    }

    // Draw image
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
  }, [currentFrame, imagesLoaded, images])

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (imagesLoaded && images[currentFrame]) {
        setCurrentFrame(prev => prev)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [imagesLoaded, images, currentFrame])

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      
      {/* Fixed Canvas Background - Spans Entire Page */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full z-0"
        style={{ background: '#0a0a0a' }}
      />

      {/* Loading State */}
      {!imagesLoaded && (
        <div className="fixed inset-0 flex items-center justify-center bg-luxury-black z-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-luxury-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400 text-sm">Loading Experience...</p>
          </div>
        </div>
      )}

      {/* Content Over Canvas */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </div>
    </div>
  )
}

export default App
