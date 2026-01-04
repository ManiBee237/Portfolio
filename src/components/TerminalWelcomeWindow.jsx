import { useState, useEffect, useRef } from 'react'
import { useDesktop } from '../context/DesktopContext'
import { profileData } from '../data/portfolioData'
import Window from './Window'

export default function TerminalWelcomeWindow() {
  const { openWindow } = useDesktop()
  const [lines, setLines] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [isReady, setIsReady] = useState(false)
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  const hasInitialized = useRef(false)

  const helpText = `Available commands:
  --help          - Show this help message
  open projects - open projects folder
  open about    - open about me
  open resume   - open resume
  open contact  - open contact
  clear         - clear terminal
  whoami        - display current user`

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    if (hasInitialized.current) return
    hasInitialized.current = true

    const initialContent = [
      { type: 'info', text: `Last login: ${new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', year: 'numeric' })} on ttys000` },
      { type: 'spacer' },
      { type: 'command', text: 'cat welcome.txt' },
      { type: 'output', text: `Hello! Welcome to my portfolio. Feel free to explore the folders on the desktop to see my work.` },
      { type: 'spacer' },
      { type: 'output', text: `Type '--help' for available commands.` },
    ]

    let currentIndex = 0
    const addLine = () => {
      if (currentIndex < initialContent.length) {
        setLines(prev => [...prev, initialContent[currentIndex]])
        currentIndex++
        const delay = initialContent[currentIndex - 1]?.type === 'command' ? 300 : 100
        setTimeout(addLine, delay)
      } else {
        setIsReady(true)
      }
    }
    setTimeout(addLine, 200)
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  const handleCommand = (cmd) => {
    const command = cmd.trim().toLowerCase()

    // Add the command line
    setLines(prev => [...prev, { type: 'command', text: cmd }])

    if (command === '--help') {
      setLines(prev => [...prev, { type: '--help', text: helpText }])
    } else if (command === 'clear') {
      setLines([])
    } else if (command === 'whoami') {
      setLines(prev => [...prev, { type: 'output', text: profileData.name.toLowerCase().replace(' ', '') }])
    } else if (command === 'open projects' || command === 'open project') {
      setLines(prev => [...prev, { type: 'output', text: 'Opening Projects...' }])
      openWindow({
        id: 'finder',
        title: 'Finder',
        type: 'finder',
        position: { x: 150, y: 80 },
        size: { width: 900, height: 550 }
      })
    } else if (command === 'open about') {
      setLines(prev => [...prev, { type: 'output', text: 'Opening About Me...' }])
      openWindow({
        id: 'about',
        title: `${profileData.name} - Portfolio`,
        type: 'about',
        position: { x: 200, y: 60 },
        size: { width: 1000, height: 600 }
      })
    } else if (command === 'open resume') {
      setLines(prev => [...prev, { type: 'output', text: 'Opening Resume...' }])
      openWindow({
        id: 'resume',
        title: 'Resume.pdf',
        type: 'resume',
        position: { x: 250, y: 80 },
        size: { width: 700, height: 550 }
      })
    } else if (command === 'open contact') {
      setLines(prev => [...prev, { type: 'output', text: 'Opening Contact...' }])
      openWindow({
        id: 'contact',
        title: 'Contact',
        type: 'contact',
        position: { x: 300, y: 100 },
        size: { width: 400, height: 500 }
      })
    } else if (command === 'ls') {
      setLines(prev => [...prev, { type: 'output', text: 'Desktop    Documents    Downloads    Projects' }])
    } else if (command !== '') {
      setLines(prev => [...prev, { type: 'error', text: `~zsh: command not found: ${cmd.split(' ')[0]}` }])
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && isReady) {
      handleCommand(inputValue)
      setInputValue('')
    }
  }

  const handleTerminalClick = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const renderLine = (line, index) => {
    if (!line) return null
    switch (line.type) {
      case 'info':
        return (
          <div key={index} className="text-white/50 text-[13px]">
            {line.text}
          </div>
        )
      case 'spacer':
        return <div key={index} className="h-3" />
      case 'command':
        return (
          <div key={index} className="text-[13px]">
            <span className="text-[#4cd964]">mani@macbook</span>
            <span className="text-white"> ~ % </span>
            <span className="text-white">{line.text}</span>
          </div>
        )
      case 'output':
        return (
          <div key={index} className="text-white/90 text-[13px] leading-relaxed">
            {line.text}
          </div>
        )
      case '--help':
        return (
          <pre key={index} className="text-white/80 text-[13px] leading-relaxed whitespace-pre">
            {line.text}
          </pre>
        )
      case 'error':
        return (
          <div key={index} className="text-red-400 text-[13px]">
            {line.text}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Window id="terminal-welcome" title="Terminal">
      <div
        ref={terminalRef}
        className="h-full bg-[#1e2426] p-4 font-mono overflow-auto cursor-text"
        onClick={handleTerminalClick}
      >
        <div className="space-y-1">
          {lines.map((line, index) => renderLine(line, index))}

          {/* Input line */}
          {isReady && (
            <div className="text-[13px] flex items-center">
              <span className="text-[#4cd964]">mani@macbook</span>
              <span className="text-white"> ~ % </span>
              <span className="text-white">{inputValue}</span>
              <span
                className={`w-[8px] h-[16px] bg-white/80 ml-[1px] ${showCursor ? 'opacity-100' : 'opacity-0'}`}
              />
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="absolute opacity-0 pointer-events-none"
                autoFocus
              />
            </div>
          )}
        </div>
      </div>
    </Window>
  )
}
