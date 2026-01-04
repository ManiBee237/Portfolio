import { useState } from 'react'
import { useDesktop } from '../context/DesktopContext'

export default function DesktopIcon({ id, name, color, onDoubleClick }) {
  const [isSelected, setIsSelected] = useState(false)

  const handleDoubleClick = () => {
    if (onDoubleClick) {
      onDoubleClick()
    }
  }

  return (
    <div
      className={`flex flex-col items-center gap-2 p-2 rounded-lg cursor-pointer select-none transition-all w-24 ${
        isSelected ? 'bg-white/20' : 'hover:bg-white/10'
      }`}
      onClick={() => setIsSelected(true)}
      onDoubleClick={handleDoubleClick}
      onBlur={() => setIsSelected(false)}
      tabIndex={0}
    >
      {/* Folder icon */}
      <div className="relative">
        <svg
          className="w-16 h-16 drop-shadow-lg"
          viewBox="0 0 80 80"
          fill="none"
        >
          {/* Back of folder */}
          <path
            d="M8 22C8 19.7909 9.79086 18 12 18H30L36 24H68C70.2091 24 72 25.7909 72 28V62C72 64.2091 70.2091 66 68 66H12C9.79086 66 8 64.2091 8 62V22Z"
            fill={color || '#3b82f6'}
            fillOpacity="0.8"
          />
          {/* Front of folder */}
          <path
            d="M8 32C8 29.7909 9.79086 28 12 28H68C70.2091 28 72 29.7909 72 32V62C72 64.2091 70.2091 66 68 66H12C9.79086 66 8 64.2091 8 62V32Z"
            fill={color || '#3b82f6'}
          />
          {/* Highlight */}
          <path
            d="M8 32C8 29.7909 9.79086 28 12 28H68C70.2091 28 72 29.7909 72 32V36H8V32Z"
            fill="white"
            fillOpacity="0.3"
          />
        </svg>
      </div>

      {/* Label */}
      <span
        className={`text-xs text-center text-white font-medium leading-tight px-1 py-0.5 rounded max-w-full ${
          isSelected ? 'bg-macos-blue' : ''
        }`}
        style={{
          textShadow: '0 1px 2px rgba(0,0,0,0.5)',
          wordBreak: 'break-word'
        }}
      >
        {name}
      </span>
    </div>
  )
}
