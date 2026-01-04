import { useEffect, useState } from 'react'
import { DesktopProvider, useDesktop } from './context/DesktopContext'
import MenuBar from './components/MenuBar'
import Desktop from './components/Desktop'
import Dock from './components/Dock'
import FinderWindow from './components/FinderWindow'
import TerminalWindow from './components/TerminalWindow'
import TerminalWelcomeWindow from './components/TerminalWelcomeWindow'
import AboutWindow from './components/AboutWindow'
import ContactWindow from './components/ContactWindow'
import ResumeWindow from './components/ResumeWindow'
import Loader from './components/Loader'
import SignIn from './components/SignIn'

function WindowManager() {
  const { windows, openWindow } = useDesktop()

  // Auto-open terminal welcome window on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      openWindow({
        id: 'terminal-welcome',
        title: 'Terminal',
        type: 'terminal-welcome',
        position: { x: 60, y: 60 },
        size: { width: 450, height: 300 }
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {windows.map((window) => {
        switch (window.type) {
          case 'finder':
            return <FinderWindow key={window.id} />
          case 'terminal':
            return <TerminalWindow key={window.id} />
          case 'terminal-welcome':
            return <TerminalWelcomeWindow key={window.id} />
          case 'about':
            return <AboutWindow key={window.id} />
          case 'contact':
            return <ContactWindow key={window.id} />
          case 'resume':
            return <ResumeWindow key={window.id} />
          default:
            return null
        }
      })}
    </>
  )
}

function MacOSDesktop() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-black">
      <MenuBar />
      <Desktop />
      <WindowManager />
      <Dock />
    </div>
  )
}

function App() {
  const [appState, setAppState] = useState('loading') // 'loading' | 'signin' | 'desktop'

  const handleLoaderComplete = () => {
    setAppState('signin')
  }

  const handleSignIn = () => {
    setAppState('desktop')
  }

  return (
    <DesktopProvider>
      {appState === 'loading' && <Loader onComplete={handleLoaderComplete} />}
      {appState === 'signin' && <SignIn onSignIn={handleSignIn} />}
      {appState === 'desktop' && <MacOSDesktop />}
    </DesktopProvider>
  )
}

export default App
