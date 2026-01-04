import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profileData } from '../data/portfolioData'

export default function SignIn({ onSignIn }) {
  const containerRef = useRef(null)
  const avatarRef = useRef(null)
  const nameRef = useRef(null)
  const welcomeRef = useRef(null)
  const descriptionRef = useRef(null)
  const buttonRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const tl = gsap.timeline()

    // Animate background
    tl.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    )

    // Animate avatar
    tl.fromTo(avatarRef.current,
      { opacity: 0, scale: 0.5, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(1.7)' },
      '-=0.2'
    )

    // Animate welcome text
    tl.fromTo(welcomeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )

    // Animate name
    tl.fromTo(nameRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    )

    // Animate description
    tl.fromTo(descriptionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    )

    // Animate button
    tl.fromTo(buttonRef.current,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power2.out' },
      '-=0.2'
    )

    return () => {
      tl.kill()
    }
  }, [])

  const handleSignIn = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: onSignIn
    })
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
      style={{
        backgroundImage: 'url(/images/wallpaper3.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

      {/* Time Display */}
      <div className="absolute top-12 text-center z-10 gap-11">
        <p className="text-white/80 text-lg font-light tracking-wide">
          {formatDate(currentTime)}
        </p>
        <p className="ios-blur-time font-bold tracking-tight  ">
          {formatTime(currentTime)}
        </p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center mt-45">
        {/* Avatar */}
        <div
          ref={avatarRef}
          className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl mb-6"
        >
          <img
            src="/images/mani.jpg"
            alt={profileData.name}
            className="object-cover w-[190%] h-[220%] relative -top-[70px]"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = `
                <div class="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span class="text-white text-4xl font-semibold">${profileData.name.charAt(0)}</span>
                </div>
              `
            }}
          />
        </div>

        {/* Welcome Text */}
        <p
          ref={welcomeRef}
          className="text-white/70 text-sm font-light tracking-wide mb-2"
        >
          Welcome
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="text-white text-5xl font-semibold tracking-wide mb-4"
        >
          {profileData.name}
        </h1>

        {/* Description */}
        <div ref={descriptionRef} className="text-center max-w-md px-6 mb-8">
          <p className="text-white/80 text-base font-light leading-relaxed mb-3">
            {profileData.title}
          </p>
          <p className="text-white/60 text-sm font-light leading-relaxed">
            Explore my portfolio to discover my projects, skills, and experience.
            Click below to enter my digital workspace and see what I've been building.
          </p>
        </div>

        <br />
        
        

        {/* Sign In Button */}
        <button
          ref={buttonRef}
          onClick={handleSignIn}
          className="mt-40 group relative cursor-pointer px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full border border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          <span className="text-white font-medium tracking-wide flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Sign In
          </span>
        </button>

        {/* Additional Info */}
        <p className="mt-6 text-white/40 text-xs font-light">
          Press Enter or click the button to continue
        </p>
      </div>

      {/* Bottom decoration */}
      {/* <div className="absolute bottom-8 text-center z-10">
        <p className="text-white/40 text-xs font-light tracking-wider">
          Portfolio Experience by {profileData.name}
        </p>
      </div> */}
    </div>
  )
}
