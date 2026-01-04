import { useState, useRef, useEffect } from 'react'
import { useDesktop } from '../context/DesktopContext'
import { desktopIcons as initialDesktopIcons, profileData } from '../data/portfolioData'
import gsap from 'gsap'

// Map icon types to image paths
const iconImages = {
  drive: '/images/plain.png',
  folder: '/images/folder.png',
  about: '/images/contact.png',
  pdf: '/images/pdf.png',
  contact: '/images/contact.png'
}

function DraggableIcon({ icon, position, onPositionChange, onDoubleClick, isSelected, onSelect }) {
  const [isDragging, setIsDragging] = useState(false)
  const iconRef = useRef(null)
  const dragStartRef = useRef({ x: 0, y: 0 })
  const lastTapRef = useRef(0)
  const iconSrc = iconImages[icon.type] || '/images/folder.png'

  // Mouse handlers
  const handleMouseDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onSelect(icon.id)
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
  }

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    e.stopPropagation()
    const touch = e.touches[0]
    onSelect(icon.id)
    setIsDragging(true)
    dragStartRef.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y
    }
  }

  const handleTouchMove = (e) => {
    if (isDragging) {
      const touch = e.touches[0]
      const newX = touch.clientX - dragStartRef.current.x
      const newY = touch.clientY - dragStartRef.current.y

      // Boundary checks for mobile (no menubar)
      const boundedX = Math.max(10, Math.min(newX, window.innerWidth - 80))
      const boundedY = Math.max(20, Math.min(newY, window.innerHeight - 150))

      onPositionChange(icon.id, { x: boundedX, y: boundedY })
    }
  }

  const handleTouchEnd = (e) => {
    setIsDragging(false)

    // Double tap detection for mobile
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      onDoubleClick()
    }
    lastTapRef.current = now
  }

  // Click handler for single tap on mobile
  const handleClick = (e) => {
    e.stopPropagation()
    onSelect(icon.id)
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = e.clientX - dragStartRef.current.x
        const newY = e.clientY - dragStartRef.current.y

        // Boundary checks
        const boundedX = Math.max(0, Math.min(newX, window.innerWidth - 100))
        const boundedY = Math.max(50, Math.min(newY, window.innerHeight - 150))

        onPositionChange(icon.id, { x: boundedX, y: boundedY })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, icon.id, onPositionChange])

  return (
    <div
      ref={iconRef}
      className={`absolute desktop-icon flex flex-col items-center gap-1.5 p-3 rounded-lg cursor-pointer select-none touch-none ${
        isSelected ? 'selected' : ''
      } ${isDragging ? 'z-50' : 'z-10'}`}
      style={{
        left: position.x,
        top: position.y,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={onDoubleClick}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
    >
      <img
        src={iconSrc}
        alt={icon.name}
        className="w-16 h-16 max-sm:w-12 max-sm:h-12 object-contain drop-shadow-lg pointer-events-none"
        draggable={false}
      />
      <span
        className={`text-[11px] max-sm:text-[9px] text-center text-white font-medium leading-tight px-1.5 py-0.5 rounded max-w-[90px] max-sm:max-w-[70px] ${
          isSelected ? 'bg-macos-blue' : ''
        }`}
        style={{ textShadow: isSelected ? 'none' : '0 1px 3px rgba(0,0,0,0.8)' }}
      >
        {icon.name}
      </span>
    </div>
  )
}

export default function Desktop() {
  const { openWindow } = useDesktop()
  const [selectedIconId, setSelectedIconId] = useState(null)

  // Initialize icon positions - grid on mobile, right side on desktop
  const [iconPositions, setIconPositions] = useState(() => {
    const positions = {}
    const isMobile = window.innerWidth < 768
    const iconsPerRow = 4
    initialDesktopIcons.forEach((icon, index) => {
      if (isMobile) {
        // Mobile: position in a grid with margins
        const row = Math.floor(index / iconsPerRow)
        const col = index % iconsPerRow
        positions[icon.id] = {
          x: 15 + (col * 75),
          y: 20 + (row * 90)
        }
      } else {
        // Desktop: position on the right side
        positions[icon.id] = {
          x: window.innerWidth - 120,
          y: 80 + (index * 100)
        }
      }
    })
    return positions
  })

  const handlePositionChange = (iconId, newPosition) => {
    setIconPositions(prev => ({
      ...prev,
      [iconId]: newPosition
    }))
  }

  const handleDesktopClick = (e) => {
    // Deselect when clicking/tapping on the desktop background
    if (e.target === e.currentTarget) {
      setSelectedIconId(null)
    }
  }

  const handleDesktopTouch = (e) => {
    // Deselect when tapping on the desktop background
    if (e.target === e.currentTarget) {
      setSelectedIconId(null)
    }
  }

  const handleIconDoubleClick = (icon) => {
    switch (icon.action) {
      case 'finder':
        openWindow({
          id: 'finder',
          title: 'Finder',
          type: 'finder',
          position: { x: 150, y: 80 },
          size: { width: 900, height: 550 }
        })
        break
      case 'projects':
        openWindow({
          id: 'finder',
          title: 'Finder',
          type: 'finder',
          position: { x: 150, y: 80 },
          size: { width: 900, height: 550 }
        })
        break
      case 'about':
        openWindow({
          id: 'about',
          title: `${profileData.name} - Portfolio`,
          type: 'about',
          position: { x: 200, y: 60 },
          size: { width: 1000, height: 600 }
        })
        break
      case 'resume':
        openWindow({
          id: 'resume',
          title: 'Resume.pdf',
          type: 'resume',
          position: { x: 250, y: 80 },
          size: { width: 700, height: 550 }
        })
        break
      case 'contact':
        openWindow({
          id: 'contact',
          title: 'Contact',
          type: 'contact',
          position: { x: 300, y: 100 },
          size: { width: 400, height: 500 }
        })
        break
      default:
        break
    }
  }

  return (
    <div
      className="absolute inset-0 pt-8 md:pt-8 overflow-hidden"
      style={{
        backgroundImage: 'url(/images/wallpaper3.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      onMouseDown={handleDesktopClick}
      onTouchStart={handleDesktopTouch}
    >
      {/* Draggable Desktop icons */}
      {initialDesktopIcons.map((icon) => (
        <DraggableIcon
          key={icon.id}
          icon={icon}
          position={iconPositions[icon.id] || { x: 0, y: 0 }}
          onPositionChange={handlePositionChange}
          onDoubleClick={() => handleIconDoubleClick(icon)}
          isSelected={selectedIconId === icon.id}
          onSelect={setSelectedIconId}
        />
      ))}
    </div>
  )
}
