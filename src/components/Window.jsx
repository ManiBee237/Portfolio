import { useState, useRef, useEffect, useCallback } from 'react'
import { useDesktop } from '../context/DesktopContext'

export default function Window({ id, title, children, icon }) {
  const {
    windows,
    activeWindowId,
    closeWindow,
    focusWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize
  } = useDesktop()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  const windowData = windows.find(w => w.id === id)
  const windowRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })

  // Listen for window resize to detect mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isActive = activeWindowId === id

  const handleMouseDown = useCallback((e) => {
    if (e.target.closest('.window-controls')) return
    focusWindow(id)

    // Disable dragging on mobile
    if (isMobile) return

    const rect = windowRef.current.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setIsDragging(true)
  }, [focusWindow, id, isMobile])

  const handleResizeStart = useCallback((e) => {
    e.stopPropagation()
    focusWindow(id)

    // Disable resizing on mobile
    if (isMobile) return

    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: windowData.size.width,
      height: windowData.size.height
    })
    setIsResizing(true)
  }, [focusWindow, id, windowData?.size, isMobile])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging && !windowData?.isMaximized) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - 100))
        const newY = Math.max(28, Math.min(e.clientY - dragOffset.y, window.innerHeight - 100))
        updateWindowPosition(id, { x: newX, y: newY })
      }

      if (isResizing) {
        const deltaX = e.clientX - resizeStart.x
        const deltaY = e.clientY - resizeStart.y
        const newWidth = Math.max(400, resizeStart.width + deltaX)
        const newHeight = Math.max(300, resizeStart.height + deltaY)
        updateWindowSize(id, { width: newWidth, height: newHeight })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
    }

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, isResizing, dragOffset, resizeStart, id, updateWindowPosition, updateWindowSize, windowData?.isMaximized])

  if (!windowData || windowData.isMinimized) return null

  // On mobile, windows are always fullscreen-like (no menubar)
  const style = isMobile
    ? {
        top: 0,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 80px)',
        zIndex: windowData.zIndex,
        borderRadius: 0
      }
    : windowData.isMaximized
    ? {
        top: 28,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 28px - 90px)',
        zIndex: windowData.zIndex
      }
    : {
        top: windowData.position.y,
        left: windowData.position.x,
        width: windowData.size.width,
        height: windowData.size.height,
        zIndex: windowData.zIndex
      }

  return (
    <div
      ref={windowRef}
      className={`fixed window-glass rounded-xl overflow-hidden flex flex-col animate-window-open shadow-2xl ${
        isActive ? 'ring-1 ring-white/20' : ''
      }`}
      style={style}
      onClick={() => focusWindow(id)}
    >
      {/* Title bar */}
      <div
        className={`h-12 flex items-center px-4 border-b border-white/10 cursor-default select-none ${
          isActive ? 'bg-white/5' : 'bg-black/20'
        }`}
        onMouseDown={handleMouseDown}
      >
        {/* Traffic lights */}
        <div className="window-controls flex items-center gap-2 mr-4">
          <button
            onClick={() => closeWindow(id)}
            className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition-all group relative"
          >
            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-black/60 text-[10px] font-bold">
              ×
            </span>
          </button>
          <button
            onClick={() => minimizeWindow(id)}
            className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 transition-all group relative"
          >
            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-black/60 text-[10px] font-bold">
              −
            </span>
          </button>
          <button
            onClick={async () => {
              if (!document.fullscreenElement) {
                try {
                  await document.documentElement.requestFullscreen()
                  setIsFullscreen(true)
                } catch (err) {
                  console.log('Fullscreen error:', err)
                }
              } else {
                await document.exitFullscreen()
                setIsFullscreen(false)
              }
            }}
            className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 transition-all group relative"
          >
            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-black/60 text-[8px] font-bold">
              {isFullscreen ? '⤡' : '⤢'}
            </span>
          </button>
        </div>

        {/* Title */}
        <div className="flex-1 text-center">
          <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-white/60'}`}>
            {title}
          </span>
        </div>

        {/* Spacer for symmetry */}
        <div className="w-16"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>

      {/* Resize handle - hidden on mobile */}
      {!windowData.isMaximized && !isMobile && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
          onMouseDown={handleResizeStart}
        >
          <svg className="w-3 h-3 text-white/30 absolute bottom-1 right-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 22H20V20H22V22ZM22 18H20V16H22V18ZM18 22H16V20H18V22ZM22 14H20V12H22V14ZM18 18H16V16H18V18ZM14 22H12V20H14V22Z"/>
          </svg>
        </div>
      )}
    </div>
  )
}
