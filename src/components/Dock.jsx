import { useState, useRef, useEffect } from 'react'
import { useDesktop } from '../context/DesktopContext'
import { profileData } from '../data/portfolioData'
import gsap from 'gsap'

export default function Dock() {
  const { openWindow, windows, minimizedWindows, restoreWindow } = useDesktop()
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [bouncingApp, setBouncingApp] = useState(null)
  const dockRef = useRef(null)
  const iconsRef = useRef([])

  const dockApps = [
    { id: 'finder', name: 'Finder', icon: '/images/finder.png', windowId: 'finder' },
    { id: 'safari', name: 'Safari', icon: '/images/safari.png', windowId: 'about' },
    { id: 'photos', name: 'Photos', icon: '/images/photos.png', windowId: null },
    { id: 'contacts', name: 'Contacts', icon: '/images/contact.png', windowId: 'contact' },
    { id: 'terminal', name: 'Terminal', icon: '/images/terminal.png', windowId: 'terminal-welcome' },
    { id: 'trash', name: 'Trash', icon: '/images/trash.png', windowId: null }
  ]

  // GSAP animation for dock icons
  useEffect(() => {
    if (hoveredIndex === null) {
      // Reset all icons when not hovering
      iconsRef.current.forEach((icon) => {
        if (icon) {
          gsap.to(icon, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          })
        }
      })
      return
    }

    // Animate icons based on distance from hovered icon
    iconsRef.current.forEach((icon, index) => {
      if (!icon) return

      const distance = Math.abs(hoveredIndex - index)
      let scale = 1
      let y = 0

      if (distance === 0) {
        scale = 1.1
        y = -19
      } else if (distance === 1) {
        scale = 1
        y = -5
      } else if (distance === 2) {
        scale = 1
        y = -2
      }

      gsap.to(icon, {
        scale,
        y,
        duration: 0.2,
        ease: 'power2.out'
      })
    })
  }, [hoveredIndex])

  // Bounce animation
  useEffect(() => {
    if (bouncingApp !== null) {
      const index = dockApps.findIndex(app => app.id === bouncingApp)
      const icon = iconsRef.current[index]
      if (icon) {
        gsap.to(icon, {
          y: -10,
          duration: 0.2,
          ease: 'power2.out',
          yoyo: true,
          repeat: 3,
          onComplete: () => {
            gsap.to(icon, { y: 0, duration: 0.2 })
          }
        })
      }
    }
  }, [bouncingApp])

  const handleAppClick = (app) => {
    setBouncingApp(app.id)
    setTimeout(() => setBouncingApp(null), 800)

    if (app.windowId === 'finder') {
      openWindow({
        id: 'finder',
        title: 'Finder',
        type: 'finder',
        position: { x: 150, y: 80 },
        size: { width: 900, height: 550 }
      })
    } else if (app.windowId === 'terminal-welcome') {
      openWindow({
        id: 'terminal-welcome',
        title: 'Terminal',
        type: 'terminal-welcome',
        position: { x: 60, y: 60 },
        size: { width: 450, height: 320 }
      })
    } else if (app.windowId === 'contact') {
      openWindow({
        id: 'contact',
        title: 'Contact',
        type: 'contact',
        position: { x: 300, y: 100 },
        size: { width: 400, height: 500 }
      })
    } else if (app.windowId === 'about') {
      openWindow({
        id: 'about',
        title: `${profileData.name} - Portfolio`,
        type: 'about',
        position: { x: 200, y: 60 },
        size: { width: 1000, height: 600 }
      })
    }
  }

  const isAppOpen = (windowId) => windowId && windows.some(w => w.id === windowId && !w.isMinimized)

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9998]">
      <div
        ref={dockRef}
        className="rounded-2xl px-3 py-2 md:px-3 md:py-2 flex items-end gap-1 max-sm:px-2 max-sm:py-1.5 max-sm:gap-0.5"
        style={{
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(30px) saturate(180%)',
          WebkitBackdropFilter: 'blur(30px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255,255,255,0.3)'
        }}
      >
        {dockApps.map((app, index) => {
          const isOpen = isAppOpen(app.windowId)
          const isTrash = app.id === 'trash'
          const isHovered = hoveredIndex === index

          return (
            <div key={app.id} className="relative flex flex-col items-center">
              {/* Separator before trash */}
              {isTrash && (
                <div className="absolute m-1.5 -left-2 top-1/2 -translate-y-6.5 w-[1.5px] rounded-2xl h-10 max-sm:h-8 bg-white/20"></div>
              )}

              {/* Tooltip - hidden on mobile */}
              {isHovered && (
                <div
                  className="absolute -top-25 left-1/2 -translate-x-1/2 bg-gray-800/95 backdrop-blur-md px-3 py-1.5 rounded-lg text-[12px] text-white whitespace-nowrap border border-white/10 z-50 shadow-lg hidden md:block"
                  style={{ pointerEvents: 'none' }}
                >
                  {app.name}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800/95 rotate-45 border-r border-b border-white/10"></div>
                </div>
              )}

              <button
                ref={el => iconsRef.current[index] = el}
                className="w-14 h-14 max-sm:w-11 max-sm:h-11 cursor-pointer"
                style={{ transformOrigin: 'bottom center' }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleAppClick(app)}
              >
                <img
                  src={app.icon}
                  alt={app.name}
                  className="w-full h-full object-contain drop-shadow-lg"
                  draggable={false}
                />
              </button>

              {/* Active indicator dot */}
              {isOpen && (
                <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-white/50 shadow-sm"></div>
              )}
            </div>
          )
        })}

        {/* Minimized windows section */}
        {minimizedWindows && minimizedWindows.length > 0 && (
          <>
            <div className="w-[1px] h-10 max-sm:h-8 bg-white/30 mx-2 max-sm:mx-1 self-center"></div>
            {minimizedWindows.map((win) => (
              <div key={win.id} className="relative flex flex-col items-center">
                <button
                  className="w-14 h-14 max-sm:w-11 max-sm:h-11 rounded-xl overflow-hidden border border-white/20 hover:border-white/40 transition-all hover:scale-110 shadow-lg"
                  onClick={() => restoreWindow(win.id)}
                  style={{
                    background: 'linear-gradient(135deg, rgba(60, 60, 60, 0.9) 0%, rgba(30, 30, 30, 0.9) 100%)'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center text-white/80 text-[9px] max-sm:text-[7px] p-1.5 text-center leading-tight font-medium">
                    {win.title}
                  </div>
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
