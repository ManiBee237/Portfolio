import { useState, useEffect, useRef } from 'react'
import { techStack, profileData } from '../data/portfolioData'
import Window from './Window'

export default function TerminalWindow() {
  const [lines, setLines] = useState([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const terminalRef = useRef(null)

  const terminalContent = [
    { type: 'command', text: `@${profileData.name.toLowerCase()} % show tech stack` },
    { type: 'spacer' },
    { type: 'header', cols: ['Category', 'Technologies'] },
    { type: 'spacer' },
    ...Object.entries(techStack).map(([category, techs]) => ({
      type: 'row',
      category,
      techs: techs.join(', ')
    })),
    { type: 'spacer' },
    { type: 'success', text: `✓  ${Object.keys(techStack).length} of ${Object.keys(techStack).length} stacks loaded successfully (100%)` },
    { type: 'info', text: '⚑  Render time: 6ms' }
  ]

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    if (currentLineIndex < terminalContent.length) {
      const delay = currentLineIndex === 0 ? 500 : 100
      const timer = setTimeout(() => {
        setLines(prev => [...prev, terminalContent[currentLineIndex]])
        setCurrentLineIndex(prev => prev + 1)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [currentLineIndex])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  const renderLine = (line, index) => {
    switch (line.type) {
      case 'command':
        return (
          <div key={index} className="flex items-center gap-2 font-mono text-sm">
            <span className="text-white/90">{line.text}</span>
          </div>
        )
      case 'spacer':
        return <div key={index} className="h-4" />
      case 'header':
        return (
          <div key={index} className="grid grid-cols-[120px_1fr] gap-4 font-mono text-sm text-white/60 font-medium">
            {line.cols.map((col, i) => (
              <span key={i}>{col}</span>
            ))}
          </div>
        )
      case 'row':
        return (
          <div key={index} className="grid grid-cols-[120px_1fr] gap-4 font-mono text-sm items-start">
            <div className="flex items-center gap-2">
              <span className="text-macos-green">✓</span>
              <span className="text-macos-green font-medium">{line.category}</span>
            </div>
            <span className="text-white/80">{line.techs}</span>
          </div>
        )
      case 'success':
        return (
          <div key={index} className="font-mono text-sm text-macos-green">
            {line.text}
          </div>
        )
      case 'info':
        return (
          <div key={index} className="font-mono text-sm text-white/50">
            {line.text}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Window id="terminal" title="Tech Stack">
      <div
        ref={terminalRef}
        className="h-full bg-[#1e1e1e] p-4 font-mono text-sm overflow-auto"
      >
        <div className="space-y-2">
          {lines.map((line, index) => renderLine(line, index))}

          {/* Cursor line */}
          {currentLineIndex >= terminalContent.length && (
            <div className="flex items-center gap-2 mt-4">
              <span className="text-white/90">@{profileData.name.toLowerCase()} % </span>
              <span className={`w-2 h-4 bg-white ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
            </div>
          )}
        </div>
      </div>
    </Window>
  )
}
