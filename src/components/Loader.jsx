import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)
  const logoContainerRef = useRef(null)
  const logoGlitch1Ref = useRef(null)
  const logoGlitch2Ref = useRef(null)
  const shineRef = useRef(null)
  const progressBarRef = useRef(null)
  const progressFillRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const tl = gsap.timeline()

    // Initial fade in of logo
    tl.fromTo(logoRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Glass shine/reflection animation - continuous
    const shineAnimation = gsap.timeline({ repeat: -1, repeatDelay: 2 })
    shineAnimation.fromTo(shineRef.current,
      { x: '-100%', opacity: 0 },
      { x: '200%', opacity: 1, duration: 1.5, ease: 'power2.inOut' }
    )

    // Glitch effect function
    const glitchEffect = () => {
      const glitchTl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 })

      glitchTl
        // First glitch burst
        .to(logoGlitch1Ref.current, {
          x: () => gsap.utils.random(-10, 10),
          opacity: 0.7,
          duration: 0.05,
          ease: 'power2.inOut'
        })
        .to(logoGlitch2Ref.current, {
          x: () => gsap.utils.random(-10, 10),
          opacity: 0.7,
          duration: 0.05,
          ease: 'power2.inOut'
        }, '<')
        .to([logoGlitch1Ref.current, logoGlitch2Ref.current], {
          x: 0,
          opacity: 0,
          duration: 0.05
        })
        // Second glitch burst
        .to(logoGlitch1Ref.current, {
          x: () => gsap.utils.random(-6, 6),
          y: () => gsap.utils.random(-3, 3),
          opacity: 0.5,
          duration: 0.03,
          delay: 0.15
        })
        .to(logoGlitch2Ref.current, {
          x: () => gsap.utils.random(-6, 6),
          y: () => gsap.utils.random(-3, 3),
          opacity: 0.5,
          duration: 0.03
        }, '<')
        .to([logoGlitch1Ref.current, logoGlitch2Ref.current], {
          x: 0,
          y: 0,
          opacity: 0,
          duration: 0.05
        })
        // Intense glitch
        .to(logoRef.current, {
          x: () => gsap.utils.random(-4, 4),
          duration: 0.02,
          delay: 0.25
        })
        .to(logoGlitch1Ref.current, {
          x: -8,
          opacity: 0.8,
          scaleX: 1.03,
          duration: 0.02
        }, '<')
        .to(logoGlitch2Ref.current, {
          x: 8,
          opacity: 0.8,
          scaleX: 1.03,
          duration: 0.02
        }, '<')
        .to(logoRef.current, {
          x: 0,
          duration: 0.02
        })
        .to([logoGlitch1Ref.current, logoGlitch2Ref.current], {
          x: 0,
          opacity: 0,
          scaleX: 1,
          duration: 0.03
        })
        // Brightness flicker
        .to(logoContainerRef.current, {
          filter: 'brightness(1.3)',
          duration: 0.03,
          delay: 0.3
        })
        .to(logoContainerRef.current, {
          filter: 'brightness(1)',
          duration: 0.03
        })

      return glitchTl
    }

    const glitchAnimation = glitchEffect()

    // Show progress bar
    tl.fromTo(progressBarRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    )

    // Progress animation: 0% to 65% in 3 seconds
    tl.to(progressFillRef.current, {
      width: '65%',
      duration: 3,
      ease: 'power1.inOut',
      onUpdate: function() {
        setProgress(Math.round(this.progress() * 65))
      }
    })

    // Pause at 65% for 1 second with a slight pulse effect
    tl.to(logoContainerRef.current, {
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out'
    })
    .to(logoContainerRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.in'
    })
    .to({}, { duration: 0.4 }) // Additional pause

    // Continue from 65% to 100% in 2 seconds
    tl.to(progressFillRef.current, {
      width: '100%',
      duration: 2,
      ease: 'power1.inOut',
      onUpdate: function() {
        setProgress(65 + Math.round(this.progress() * 35))
      }
    })

    // Stop glitch and shine
    tl.add(() => {
      glitchAnimation.kill()
      shineAnimation.kill()
      gsap.to([logoGlitch1Ref.current, logoGlitch2Ref.current], {
        opacity: 0,
        duration: 0.1
      })
    })

    // Final logo pulse before fade
    tl.to(logoContainerRef.current, {
      scale: 1.08,
      filter: 'brightness(1.4)',
      duration: 0.25,
      ease: 'power2.out'
    })
    .to(logoContainerRef.current, {
      scale: 1,
      filter: 'brightness(1)',
      duration: 0.2
    })

    // Fade out the loader
    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        onComplete()
      }
    })

    return () => {
      tl.kill()
      glitchAnimation.kill()
      shineAnimation.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[10000]"
    >
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
          backgroundSize: '100% 4px'
        }}
      />

      {/* Subtle radial gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, transparent 60%)'
        }}
      />

      {/* Logo container with glitch layers - no glass card */}
      <div ref={logoContainerRef} className="relative mb-16">
        {/* Glitch layer 1 - Cyan */}
        <img
          ref={logoGlitch1Ref}
          src="/images/webexcel.png"
          alt=""
          className="absolute inset-0 w-40 h-40 object-contain opacity-0"
          style={{
            filter: 'invert(1) sepia(1) saturate(5) hue-rotate(150deg)',
            mixBlendMode: 'screen'
          }}
        />

        {/* Glitch layer 2 - Red/Magenta */}
        <img
          ref={logoGlitch2Ref}
          src="/images/webexcel.png"
          alt=""
          className="absolute inset-0 w-40 h-40 object-contain opacity-0"
          style={{
            filter: 'invert(1) sepia(1) saturate(5) hue-rotate(-30deg)',
            mixBlendMode: 'screen'
          }}
        />

        {/* Main logo */}
        <img
          ref={logoRef}
          src="/images/webexcel.png"
          alt="WebExcel"
          className="relative w-40 h-40 object-contain"
          style={{ filter: 'invert(1)' }}
        />
      </div>

      {/* Progress Bar */}
      <div
        ref={progressBarRef}
        className="w-56 h-1 bg-white/10 rounded-full overflow-hidden"
      >
        <div
          ref={progressFillRef}
          className="h-full rounded-full"
          style={{
            width: '0%',
            background: 'linear-gradient(90deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.9) 100%)'
          }}
        />
      </div>

      {/* Progress percentage */}
      {/* <p className="mt-4 text-white/40 text-xs font-light tracking-widest font-mono">
        {progress}%
      </p> */}

      {/* Loading text with glass reflection effect */}
      <div className="mt-2 relative overflow-hidden rounded-lg px-4 py-1">
        {/* Glass background for text */}
        <div
          className="absolute inset-0 rounded-lg"
        />
        {/* Glass shine/reflection effect on text */}
        <div
          ref={shineRef}
          className="absolute inset-0 pointer-events-none"
        />
        <p className="relative text-white/60 text-sm font-light tracking-wide animate-pulse">
          Loading <span>{progress}%</span>
        </p>
      </div>
    </div>
  )
}
