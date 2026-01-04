import { createContext, useContext, useState, useCallback } from 'react'

const DesktopContext = createContext(null)

export function DesktopProvider({ children }) {
  const [windows, setWindows] = useState([])
  const [activeWindowId, setActiveWindowId] = useState(null)
  const [highestZIndex, setHighestZIndex] = useState(100)

  const openWindow = useCallback((windowConfig) => {
    const existingWindow = windows.find(w => w.id === windowConfig.id)
    if (existingWindow) {
      focusWindow(windowConfig.id)
      return
    }

    const newZIndex = highestZIndex + 1
    setHighestZIndex(newZIndex)

    setWindows(prev => [...prev, {
      ...windowConfig,
      zIndex: newZIndex,
      isMinimized: false,
      isMaximized: false,
      position: windowConfig.position || { x: 100 + (prev.length * 30), y: 50 + (prev.length * 30) },
      size: windowConfig.size || { width: 800, height: 500 }
    }])
    setActiveWindowId(windowConfig.id)
  }, [windows, highestZIndex])

  const closeWindow = useCallback((windowId) => {
    setWindows(prev => prev.filter(w => w.id !== windowId))
    if (activeWindowId === windowId) {
      setActiveWindowId(null)
    }
  }, [activeWindowId])

  const focusWindow = useCallback((windowId) => {
    const newZIndex = highestZIndex + 1
    setHighestZIndex(newZIndex)
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, zIndex: newZIndex, isMinimized: false } : w
    ))
    setActiveWindowId(windowId)
  }, [highestZIndex])

  const minimizeWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, isMinimized: true } : w
    ))
    if (activeWindowId === windowId) {
      setActiveWindowId(null)
    }
  }, [activeWindowId])

  const maximizeWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, isMaximized: !w.isMaximized } : w
    ))
  }, [])

  const updateWindowPosition = useCallback((windowId, position) => {
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, position } : w
    ))
  }, [])

  const updateWindowSize = useCallback((windowId, size) => {
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, size } : w
    ))
  }, [])

  const minimizedWindows = windows.filter(w => w.isMinimized)

  const restoreWindow = useCallback((windowId) => {
    const newZIndex = highestZIndex + 1
    setHighestZIndex(newZIndex)
    setWindows(prev => prev.map(w =>
      w.id === windowId ? { ...w, isMinimized: false, zIndex: newZIndex } : w
    ))
    setActiveWindowId(windowId)
  }, [highestZIndex])

  return (
    <DesktopContext.Provider value={{
      windows,
      activeWindowId,
      minimizedWindows,
      openWindow,
      closeWindow,
      focusWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      updateWindowPosition,
      updateWindowSize
    }}>
      {children}
    </DesktopContext.Provider>
  )
}

export function useDesktop() {
  const context = useContext(DesktopContext)
  if (!context) {
    throw new Error('useDesktop must be used within a DesktopProvider')
  }
  return context
}
