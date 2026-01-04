import { useState, useEffect } from 'react'
import { useDesktop } from '../context/DesktopContext'

export default function MenuBar() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [activeMenu, setActiveMenu] = useState(null)
  const { windows, activeWindowId } = useDesktop()

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).replace(',', '')
  }

  const activeWindow = windows.find(w => w.id === activeWindowId)
  const appName = activeWindow ?
    (activeWindow.id === 'finder' ? 'Finder' :
     activeWindow.id === 'terminal-welcome' ? 'Terminal' :
     activeWindow.title?.split(' - ')[0] || 'Finder')
    : 'Finder'

  const menuItems = [
    { name: 'File', items: ['New Finder Window', 'New Folder', 'Open', 'Close Window'] },
    { name: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
    { name: 'View', items: ['as Icons', 'as List', 'as Columns', 'as Gallery'] },
    { name: 'Go', items: ['Back', 'Forward', 'Enclosing Folder', 'Home'] },
    { name: 'Window', items: ['Minimize', 'Zoom', 'Move Window to Left', 'Move Window to Right'] },
    { name: 'Help', items: ['macOS Help', 'See What\'s New in macOS'] }
  ]

  return (
    <div className="menubar-glass fixed top-0 left-0 right-0 h-[35px] hidden md:flex items-center justify-between px-4 z-[9999] text-white text-[13px]">
      {/* Left side - Apple logo and menus */}
      <div className="flex items-center gap-5 ">
        {/* Apple Logo */}
        <button className="hover:bg-white/10 ml-1.5 px-1.5 py-0.5 rounded transition-colors">
          <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
        </button>

        {/* App name */}
        <span className="font-semibold">{appName}</span>

        {/* Menu items */}
        {menuItems.map((menu) => (
          <div key={menu.name} className="relative">
            <button
              className="hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors font-normal"
              onMouseEnter={() => activeMenu && setActiveMenu(menu.name)}
              onClick={() => setActiveMenu(activeMenu === menu.name ? null : menu.name)}
            >
              {menu.name}
            </button>
            {activeMenu === menu.name && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setActiveMenu(null)}
                />
                <div className="absolute top-full left-0 mt-0.5 window-glass rounded-md py-1 min-w-[200px] z-20 shadow-xl">
                  {menu.items.map((item, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-3 py-1 hover:bg-macos-blue text-white/90 hover:text-white transition-colors text-[13px]"
                      onClick={() => setActiveMenu(null)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Right side - Status icons and time */}
      <div className="flex items-center gap-4">
        {/* Battery */}
        <svg className="w-[18px] h-[18px] opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="7" width="18" height="10" rx="2" />
          <rect x="4" y="9" width="12" height="6" fill="currentColor" />
          <path d="M20 10v4a1 1 0 001 1h1v-6h-1a1 1 0 00-1 1z" fill="currentColor" />
        </svg>

        {/* WiFi */}
        {/* <svg className="w-[16px] h-[16px] opacity-80" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 18 10.6 18.5 12 18.5s2.6-.5 3.5-1.4l1.4-1.4c-1.3-1.3-3.1-2.1-4.9-2.1s-3.6.8-4.9 2.1zm-2.8-2.8l1.4 1.4C7.3 16 9.5 17 12 17s4.7-1 6.3-2.7l1.4-1.4C17.5 10.7 14.9 9.5 12 9.5s-5.5 1.2-7.7 3.4zm-2.8-2.8l1.4 1.4C5.3 13 8.5 11.5 12 11.5s6.7 1.5 9.1 4l1.4-1.4C19.5 11 15.9 9 12 9s-7.5 2-10.5 5.1z"/>
        </svg> */}

        {/* Search / Spotlight */}
        <svg className="w-[16px] h-[16px] opacity-80" fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>

        {/* Control Center */}
        <svg className="w-[16px] h-[16px] opacity-80" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/>
        </svg>

        {/* Date and Time */}
        <span className="font-normal text-[13px]">{formatDate(currentTime)}</span>
      </div>
    </div>
  )
}
