import { useState } from 'react'
import { useDesktop } from '../context/DesktopContext'
import { projects, profileData, resumeData, desktopIcons } from '../data/portfolioData'
import Window from './Window'

// Desktop files data
const desktopFiles = [
  { id: 'macintosh', name: 'Macintosh HD', type: 'folder', action: 'finder' },
  { id: 'projects', name: 'Projects', type: 'folder', action: 'projects' },
  { id: 'about', name: 'About Me', type: 'folder', action: 'about' },
  { id: 'resume', name: 'Resume.pdf', type: 'pdf', action: 'resume' },
  { id: 'contact', name: 'Contact.vcf', type: 'document', action: 'contact' }
]

// Documents (non-folder files)
const documentFiles = [
  { id: 'resume', name: 'Resume.pdf', type: 'pdf' },
  { id: 'cover-letter', name: 'Cover Letter.txt', type: 'text' },
  { id: 'portfolio-info', name: 'Portfolio Info.txt', type: 'text' },
  { id: 'contact-card', name: 'Contact.vcf', type: 'document' }
]

// Authentic macOS Finder sidebar items
const sidebarItems = [
  { id: 'favorites', label: 'Favorites', isHeader: true },
  { id: 'recents', label: 'Recents', icon: 'clock' },
  { id: 'desktop', label: 'Desktop', icon: 'desktop' },
  { id: 'documents', label: 'Documents', icon: 'documents' },
  { id: 'icloud', label: 'iCloud Drive', isHeader: true },
  { id: 'work', label: 'Work', icon: 'folder' },
  { id: 'tags', label: 'Tags', isHeader: true },
  ...projects.map(p => ({ id: p.id, label: p.name, icon: 'tag', color: p.color, isProject: true }))
]

// Authentic macOS SF Symbol style icons
const SidebarIcons = {
  airdrop: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M8 2C4.5 2 2 5.5 2 8c0 2.5 2.5 6 6 6s6-3.5 6-6c0-2.5-2.5-6-6-6z" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
      <path d="M8 5c-1.5 0-3 1.5-3 3s1.5 3 3 3 3-1.5 3-3-1.5-3-3-3z" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
      <circle cx="8" cy="8" r="1.5" fill="#007AFF"/>
    </svg>
  ),
  clock: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
      <path d="M8 4.5V8l2.5 2.5" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  applications: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="2" width="5" height="5" rx="1" fill="#007AFF"/>
      <rect x="9" y="2" width="5" height="5" rx="1" fill="#007AFF"/>
      <rect x="2" y="9" width="5" height="5" rx="1" fill="#007AFF"/>
      <rect x="9" y="9" width="5" height="5" rx="1" fill="#007AFF"/>
    </svg>
  ),
  desktop: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="2" width="14" height="10" rx="1.5" stroke="#007AFF" strokeWidth="1." fill="none"/>
      <path d="M5 14h6M8 12v2" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  documents: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M4 2h5l4 4v8a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="#007AFF" strokeWidth="1.5" fill="none"/>
      <path d="M9 2v4h4" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  downloads: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M8 2v8M5 7l3 3 3-3" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 12v1a1 1 0 001 1h8a1 1 0 001-1v-1" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  folder: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16">
      <path d="M2 4.5A1.5 1.5 0 013.5 3H6l1.5 1.5h5A1.5 1.5 0 0114 6v6.5a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 012 12.5v-8z" fill="#64B5F6"/>
    </svg>
  ),
  drive: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16">
      <rect x="2" y="5" width="12" height="8" rx="1.5" fill="#8E8E93"/>
      <rect x="3" y="9" width="10" height="2" rx="0.5" fill="#636366"/>
      <circle cx="11" cy="10" r="0.75" fill="#34C759"/>
    </svg>
  ),
  tag: (color) => (
    <svg className="w-4 h-4" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="5" fill={color || '#FF9500'}/>
    </svg>
  ),
  trash: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M4 5h8l-.5 9H4.5L4 5z" stroke="#8E8E93" strokeWidth="1.5" fill="none"/>
      <path d="M3 5h10M6 5V3h4v2" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// File type icons for main content
const FileIcons = {
  folder: () => (
    <div className="relative">
      <img src="/images/folder.png" alt="folder" className="w-16 h-16 object-contain" />
    </div>
  ),
  document: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="doc-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="100%" stopColor="#E8E8ED"/>
          </linearGradient>
        </defs>
        <path d="M18 8H48L62 22V72H18V8Z" fill="url(#doc-bg)"/>
        <path d="M18 8H48L62 22V72H18V8Z" stroke="#D1D1D6" strokeWidth="1" fill="none"/>
        <path d="M48 8V22H62" fill="#D1D1D6"/>
        <rect x="24" y="32" width="32" height="3" rx="1" fill="#C7C7CC"/>
        <rect x="24" y="40" width="28" height="3" rx="1" fill="#C7C7CC"/>
        <rect x="24" y="48" width="30" height="3" rx="1" fill="#C7C7CC"/>
        <rect x="24" y="56" width="24" height="3" rx="1" fill="#C7C7CC"/>
      </svg>
    </div>
  ),
  image: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <rect x="8" y="12" width="64" height="52" rx="4" fill="#3A3A3C"/>
        <circle cx="24" cy="28" r="6" fill="#FFCC00"/>
        <path d="M8 48L28 32L44 44L56 36L72 48V60C72 62.2 70.2 64 68 64H12C9.8 64 8 62.2 8 60V48Z" fill="#34C759"/>
        <circle cx="56" cy="36" r="4" fill="#5AC8FA"/>
      </svg>
    </div>
  ),
  link: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <rect x="8" y="8" width="64" height="64" rx="14" fill="#007AFF"/>
        <path d="M32 40h16M40 24v32" stroke="white" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="40" cy="40" r="12" stroke="white" strokeWidth="3" fill="none"/>
      </svg>
    </div>
  ),
  figma: () => (
    <div className="relative">
      <img src="/images/figma.png" alt="Figma" className="w-16 h-16 object-contain" onError={(e) => {
        e.target.style.display = 'none'
      }}/>
    </div>
  ),
  code: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <rect x="8" y="8" width="64" height="64" rx="14" fill="#1E1E1E"/>
        <path d="M28 28L18 40L28 52" stroke="#007AFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M52 28L62 40L52 52" stroke="#34C759" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M44 22L36 58" stroke="#FF9500" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
  ),
  pdf: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="pdf-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="100%" stopColor="#E8E8ED"/>
          </linearGradient>
        </defs>
        <path d="M18 8H48L62 22V72H18V8Z" fill="url(#pdf-bg)"/>
        <path d="M18 8H48L62 22V72H18V8Z" stroke="#D1D1D6" strokeWidth="1" fill="none"/>
        <path d="M48 8V22H62" fill="#D1D1D6"/>
        <rect x="24" y="42" width="32" height="20" rx="3" fill="#FF3B30"/>
        <text x="40" y="56" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">PDF</text>
      </svg>
    </div>
  ),
  text: () => (
    <div className="relative">
      <svg className="w-16 h-16" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="txt-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF"/>
            <stop offset="100%" stopColor="#E8E8ED"/>
          </linearGradient>
        </defs>
        <path d="M18 8H48L62 22V72H18V8Z" fill="url(#txt-bg)"/>
        <path d="M18 8H48L62 22V72H18V8Z" stroke="#D1D1D6" strokeWidth="1" fill="none"/>
        <path d="M48 8V22H62" fill="#D1D1D6"/>
        <rect x="24" y="32" width="32" height="2" rx="1" fill="#8E8E93"/>
        <rect x="24" y="38" width="28" height="2" rx="1" fill="#8E8E93"/>
        <rect x="24" y="44" width="30" height="2" rx="1" fill="#8E8E93"/>
        <rect x="24" y="50" width="24" height="2" rx="1" fill="#8E8E93"/>
      </svg>
    </div>
  )
}

// Toolbar icons
const ToolbarIcons = {
  back: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  forward: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  grid: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
      <rect x="2" y="2" width="5" height="5" rx="1"/>
      <rect x="9" y="2" width="5" height="5" rx="1"/>
      <rect x="2" y="9" width="5" height="5" rx="1"/>
      <rect x="9" y="9" width="5" height="5" rx="1"/>
    </svg>
  ),
  list: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
      <rect x="2" y="3" width="12" height="2" rx="0.5"/>
      <rect x="2" y="7" width="12" height="2" rx="0.5"/>
      <rect x="2" y="11" width="12" height="2" rx="0.5"/>
    </svg>
  ),
  columns: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
      <rect x="2" y="2" width="3" height="12" rx="0.5"/>
      <rect x="6.5" y="2" width="3" height="12" rx="0.5"/>
      <rect x="11" y="2" width="3" height="12" rx="0.5"/>
    </svg>
  ),
  search: () => (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function FileItem({ file, isSelected, onClick, onDoubleClick }) {
  const IconComponent = FileIcons[file.type] || FileIcons.document

  return (
    <div
      className={`flex flex-col items-center gap-1 p-3 rounded-lg cursor-pointer transition-all ${
        isSelected ? 'bg-[#026cff33]' : 'hover:bg-white/5'
      }`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <IconComponent />
      <span className={`text-[11px] text-center max-w-[80px] leading-tight ${
        isSelected ? 'text-white bg-[#0058D0] px-1 rounded' : 'text-white/90'
      }`}>
        {file.name}
      </span>
    </div>
  )
}

function ProjectDetails({ project }) {
  return (
    <div className="p-6 h-full overflow-auto">
      <div className="bg-[#2D2D2D] rounded-xl p-5 mb-4">
        <h2 className="text-lg font-semibold text-white mb-2 font-['SF_Pro_Display',-apple-system,BlinkMacSystemFont,sans-serif]">
          {project.name}
        </h2>
        <p className="text-white/70 text-[13px] leading-relaxed whitespace-pre-line font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
          {project.longDescription}
        </p>
      </div>

      <div className="mb-4">
        <h3 className="text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-2">Technologies</h3>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span key={i} className="px-2.5 py-1 text-[11px] rounded-full bg-[#0A84FF]/20 text-[#64D2FF] font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#0A84FF] text-white text-[13px] rounded-lg hover:bg-[#0A84FF]/80 transition-colors font-medium"
          >
            Visit Site
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-white/10 text-white text-[13px] rounded-lg hover:bg-white/20 transition-colors font-medium"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  )
}

export default function FinderWindow() {
  const { openWindow } = useDesktop()
  const [selectedItem, setSelectedItem] = useState('work')
  const [selectedFile, setSelectedFile] = useState(null)
  const [viewingFile, setViewingFile] = useState(null)
  const [viewMode, setViewMode] = useState('grid')
  const [recentItems, setRecentItems] = useState([
    { id: 'resume', name: 'Resume.pdf', type: 'pdf', viewedAt: new Date() },
    { id: 'nike-project', name: 'Nike Ecommerce Website Application', type: 'folder', viewedAt: new Date(Date.now() - 3600000) },
    { id: 'about', name: 'About Me', type: 'folder', viewedAt: new Date(Date.now() - 7200000) }
  ])

  const addToRecents = (item) => {
    setRecentItems(prev => {
      const filtered = prev.filter(r => r.id !== item.id)
      return [{ ...item, viewedAt: new Date() }, ...filtered].slice(0, 10)
    })
  }

  const handleFileDoubleClick = (file, action) => {
    addToRecents({ id: file.id || file.name, name: file.name, type: file.type })

    if (action === 'about') {
      openWindow({
        id: 'about',
        title: `${profileData.name} - Portfolio`,
        type: 'about',
        position: { x: 200, y: 60 },
        size: { width: 1000, height: 600 }
      })
    } else if (action === 'resume') {
      openWindow({
        id: 'resume',
        title: 'Resume.pdf',
        type: 'resume',
        position: { x: 250, y: 80 },
        size: { width: 700, height: 550 }
      })
    } else if (action === 'contact') {
      openWindow({
        id: 'contact',
        title: 'Contact',
        type: 'contact',
        position: { x: 300, y: 100 },
        size: { width: 400, height: 500 }
      })
    } else if (file.link) {
      window.open(file.link, '_blank')
    }
  }

  const getContent = () => {
    const project = projects.find(p => p.id === selectedItem)

    // Recents view
    if (selectedItem === 'recents') {
      return (
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-4 px-2 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            <span className="text-white">Recents</span>
          </div>
          {recentItems.length > 0 ? (
            <div className={viewMode === 'grid' ? 'grid grid-cols-3 md:grid-cols-5 gap-2' : 'flex flex-col gap-1'}>
              {recentItems.map((item, index) => {
                const IconComponent = FileIcons[item.type] || FileIcons.document
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer transition-all ${
                      selectedFile === index ? 'bg-[#0058D0]' : 'hover:bg-white/5'
                    }`}
                    onClick={() => setSelectedFile(index)}
                    onDoubleClick={() => handleFileDoubleClick(item, item.id)}
                  >
                    <IconComponent />
                    <span className={`text-[11px] text-center max-w-[80px] leading-tight ${
                      selectedFile === index ? 'text-white' : 'text-white/90'
                    }`}>
                      {item.name}
                    </span>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-white/40">
              <SidebarIcons.clock />
              <p className="mt-4 text-[13px]">No recent items</p>
            </div>
          )}
        </div>
      )
    }

    // Desktop view
    if (selectedItem === 'desktop') {
      return (
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-4 px-2 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            <span className="hover:text-white/70 cursor-pointer">Macintosh HD</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">Users</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">{profileData.name.toLowerCase().replace(' ', '')}</span>
            <span className="text-white/30">›</span>
            <span className="text-white">Desktop</span>
          </div>
          <div className={viewMode === 'grid' ? 'grid grid-cols-3 md:grid-cols-5 gap-2' : 'flex flex-col gap-1'}>
            {desktopFiles.map((file, index) => {
              const IconComponent = FileIcons[file.type] || FileIcons.document
              return (
                <div
                  key={file.id}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer transition-all ${
                    selectedFile === index ? 'bg-[#0058D0]' : 'hover:bg-white/5'
                  }`}
                  onClick={() => setSelectedFile(index)}
                  onDoubleClick={() => handleFileDoubleClick(file, file.action)}
                >
                  <IconComponent />
                  <span className={`text-[11px] text-center max-w-[80px] leading-tight ${
                    selectedFile === index ? 'text-white' : 'text-white/90'
                  }`}>
                    {file.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    // Documents view
    if (selectedItem === 'documents') {
      return (
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-4 px-2 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            <span className="hover:text-white/70 cursor-pointer">Macintosh HD</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">Users</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">{profileData.name.toLowerCase().replace(' ', '')}</span>
            <span className="text-white/30">›</span>
            <span className="text-white">Documents</span>
          </div>
          <div className={viewMode === 'grid' ? 'grid grid-cols-3 md:grid-cols-5 gap-2' : 'flex flex-col gap-1'}>
            {documentFiles.map((file, index) => {
              const IconComponent = FileIcons[file.type] || FileIcons.document
              return (
                <div
                  key={file.id}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer transition-all ${
                    selectedFile === index ? 'bg-[#0058D0]' : 'hover:bg-white/5'
                  }`}
                  onClick={() => setSelectedFile(index)}
                  onDoubleClick={() => handleFileDoubleClick(file, file.id)}
                >
                  <IconComponent />
                  <span className={`text-[11px] text-center max-w-[80px] leading-tight ${
                    selectedFile === index ? 'text-white' : 'text-white/90'
                  }`}>
                    {file.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    // Project view
    if (project) {
      return (
        <div className="p-4">
          {/* Path bar */}
          <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-4 px-2 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            <span className="hover:text-white/70 cursor-pointer">Macintosh HD</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">Users</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">{profileData.name.toLowerCase().replace(' ', '')}</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer" onClick={() => setSelectedItem('work')}>Work</span>
            <span className="text-white/30">›</span>
            <span className="text-white">{project.name}</span>
          </div>

          {/* Files grid */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-3 md:grid-cols-5 gap-2' : 'flex flex-col gap-1'}>
            {project.files.map((file, index) => (
              <FileItem
                key={index}
                file={file}
                isSelected={selectedFile === index}
                onClick={() => setSelectedFile(index)}
                onDoubleClick={() => {
                  addToRecents({ id: file.name, name: file.name, type: file.type })
                  if (file.link) {
                    window.open(file.link, '_blank')
                  }
                }}
              />
            ))}
          </div>
        </div>
      )
    }

    // Work folder view
    if (selectedItem === 'work') {
      return (
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-4 px-2 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            <span className="hover:text-white/70 cursor-pointer">Macintosh HD</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">Users</span>
            <span className="text-white/30">›</span>
            <span className="hover:text-white/70 cursor-pointer">{profileData.name.toLowerCase().replace(' ', '')}</span>
            <span className="text-white/30">›</span>
            <span className="text-white">Work</span>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-3 md:grid-cols-5 gap-2' : 'flex flex-col gap-1'}>
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer hover:bg-white/5 transition-all"
                onClick={() => {
                  setSelectedItem(project.id)
                  addToRecents({ id: project.id, name: project.name, type: 'folder' })
                }}
              >
                {FileIcons.folder()}
                <span className="text-[11px] text-white/90 text-center leading-tight">{project.name}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className="flex items-center justify-center h-full text-white/50 text-[13px] font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
        Select an item from the sidebar
      </div>
    )
  }

  return (
    <Window id="finder" title="Finder">
      <div className="flex flex-col h-full">
        {/* Toolbar */}
        <div className="h-10 bg-[#3D3D3D] border-b border-white/10 flex items-center px-3 gap-4 flex-shrink-0">
          {/* Navigation */}
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 rounded flex items-center justify-center text-white/40 hover:bg-white/10 transition-colors">
              <ToolbarIcons.back />
            </button>
            <button className="w-7 h-7 rounded flex items-center justify-center text-white/40 hover:bg-white/10 transition-colors">
              <ToolbarIcons.forward />
            </button>
          </div>

          {/* Folder name */}
          <div className="flex-1 flex items-center justify-center">
            <span className="text-[13px] text-white/90 font-medium font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif] capitalize">
              {selectedItem === 'work' ? 'Work' :
               selectedItem === 'recents' ? 'Recents' :
               selectedItem === 'desktop' ? 'Desktop' :
               selectedItem === 'documents' ? 'Documents' :
               projects.find(p => p.id === selectedItem)?.name || selectedItem}
            </span>
          </div>

          {/* View options */}
          <div className="flex items-center gap-1 bg-white/10 rounded-md p-0.5">
            <button
              className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${viewMode === 'grid' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white/80'}`}
              onClick={() => setViewMode('grid')}
            >
              <ToolbarIcons.grid />
            </button>
            <button
              className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${viewMode === 'list' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white/80'}`}
              onClick={() => setViewMode('list')}
            >
              <ToolbarIcons.list />
            </button>
            <button
              className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${viewMode === 'columns' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white/80'}`}
              onClick={() => setViewMode('columns')}
            >
              <ToolbarIcons.columns />
            </button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 bg-white/10 rounded-md px-2 py-1">
            <ToolbarIcons.search />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent text-[12px] text-white/90 placeholder-white/40 outline-none w-24 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]"
            />
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar - hidden on mobile */}
          <div className="w-52 bg-[#2D2D2F]/95 border-r border-white/10 py-2 flex-shrink-0 overflow-y-auto hidden md:block">
            {sidebarItems.map((item) => {
              if (item.isHeader) {
                return (
                  <div key={item.id} className="px-4 pt-4 pb-1 text-[11px] font-semibold text-white/40 uppercase tracking-wider font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
                    {item.label}
                  </div>
                )
              }

              const IconComponent = SidebarIcons[item.icon]
              const isSelected = selectedItem === item.id

              return (
                <button
                  key={item.id}
                  className={`w-full flex items-center gap-2.5 px-4 py-1 text-[13px] transition-colors font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif] ${
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'text-white/80 hover:bg-white/5'
                  }`}
                  onClick={() => {
                    setSelectedItem(item.id)
                    setSelectedFile(null)
                    setViewingFile(null)
                  }}
                >
                  {IconComponent && <span className="flex-shrink-0">{item.icon === 'tag' ? IconComponent(item.color) : IconComponent()}</span>}
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Main content */}
          <div className="flex-1 overflow-auto bg-[#1E1E1E]">
            {getContent()}
          </div>
        </div>

        {/* Status bar */}
        <div className="h-6 bg-[#2D2D2D] border-t border-white/10 flex items-center px-4 flex-shrink-0">
          <span className="text-[11px] text-white/50 font-['SF_Pro_Text',-apple-system,BlinkMacSystemFont,sans-serif]">
            {selectedItem === 'work' ? `${projects.length} items` :
             selectedItem === 'recents' ? `${recentItems.length} items` :
             selectedItem === 'desktop' ? `${desktopFiles.length} items` :
             selectedItem === 'documents' ? `${documentFiles.length} items` :
             projects.find(p => p.id === selectedItem)?.files?.length + ' items' || '0 items'}
          </span>
        </div>
      </div>
    </Window>
  )
}
