import { useState } from 'react'
import { profileData, techStack, projects, resumeData } from '../data/portfolioData'
import Window from './Window'

const sidebarItems = [
  { id: 'about', label: 'About Me', icon: 'person' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'resume', label: 'Resume', icon: 'doc' },
  { id: 'contact', label: 'Contact', icon: 'mail' }
]

const icons = {
  person: () => (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
    </svg>
  ),
  folder: () => (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
    </svg>
  ),
  doc: () => (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
    </svg>
  ),
  mail: () => (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
    </svg>
  ),
  icloud: () => (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
      <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z"/>
    </svg>
  )
}

function ProfileCard() {
  return (
    <div className="window-glass rounded-xl p-4 w-64">
      <div className="flex flex-col items-center gap-3">
        <img
          src="/images/mani.jpg"
          alt={profileData.name}
          className="w-20 h-20 rounded-full bg-white/10 ring-2 ring-white/20"
        />
        <div className="text-center">
          <h3 className="font-semibold text-white">{profileData.name}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-macos-blue text-white">
            {profileData.title}
          </span>
        </div>
        <p className="text-white/60 text-sm text-center">
          {profileData.bio}
        </p>
        <div className="flex gap-2 mt-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-macos-blue text-white text-sm rounded-lg hover:bg-macos-blue/80 transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
            </svg>
            Follow
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            Message
          </button>
        </div>
      </div>
    </div>
  )
}

function AboutContent() {
  return (
    <div className="p-8 flex gap-8">
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-6 ">
          <div className='w-[120%] h-[190%]'>
            <img
            src="/images/mani.jpg"
            alt={profileData.name}
            className="w-24 h-24 rounded-full bg-white/10"
          />
          </div>
          
        </div>

        <h1 className="text-4xl font-bold text-white mb-2">
          Hi, I'm {profileData.name}.
        </h1>
        <h2 className="text-4xl font-bold text-macos-blue mb-6">
          {profileData.title}.
        </h2>

        <p className="text-white/70 text-lg leading-relaxed whitespace-pre-line">
          {profileData.longBio}
        </p>
      </div>

      <div className="flex-shrink-0">
        <ProfileCard />
      </div>
    </div>
  )
}

function ProjectsContent() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Projects</h2>
      <div className="grid grid-cols-1 gap-6">
        {projects.map(project => (
          <div key={project.id} className="window-glass rounded-xl p-6 flex gap-6">
            <img
              src={project.image}
              alt={project.name}
              className="w-48 h-32 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">{project.name}</h3>
              <p className="text-white/70 text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded-full bg-macos-blue/20 text-macos-teal">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-macos-blue text-white text-sm rounded-lg hover:bg-macos-blue/80 transition-colors"
                >
                  Visit Site
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResumeContent() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Experience</h2>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="mb-4 window-glass rounded-xl p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-white">{exp.role}</h3>
                <p className="text-macos-blue text-sm">{exp.company}</p>
              </div>
              <span className="text-white/50 text-sm">{exp.period}</span>
            </div>
            <p className="text-white/70 text-sm mt-2">{exp.description}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Education</h2>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="window-glass rounded-xl p-4">
            <h3 className="font-semibold text-white">{edu.degree}</h3>
            <p className="text-macos-blue text-sm">{edu.school}</p>
            <p className="text-white/50 text-sm">{edu.period}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill, i) => (
            <span key={i} className="px-3 py-1.5 text-sm rounded-full bg-white/10 text-white">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactContent() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>

      <div className="space-y-4 max-w-md">
        <a
          href={`mailto:${profileData.social.email}`}
          className="flex items-center gap-4 p-4 window-glass rounded-xl hover:bg-white/5 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-macos-blue/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-macos-blue" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-medium text-white">Email</h3>
            <p className="text-white/60 text-sm">{profileData.social.email}</p>
          </div>
        </a>

        <a
          href={profileData.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 window-glass rounded-xl hover:bg-white/5 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0077b5]/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-[#0077b5]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-medium text-white">LinkedIn</h3>
            <p className="text-white/60 text-sm">Connect with me</p>
          </div>
        </a>

        <a
          href={profileData.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 window-glass rounded-xl hover:bg-white/5 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-medium text-white">GitHub</h3>
            <p className="text-white/60 text-sm">Check out my code</p>
          </div>
        </a>
      </div>
    </div>
  )
}

export default function AboutWindow() {
  const [selectedItem, setSelectedItem] = useState('about')

  const getContent = () => {
    switch (selectedItem) {
      case 'about':
        return <AboutContent />
      case 'projects':
        return <ProjectsContent />
      case 'resume':
        return <ResumeContent />
      case 'contact':
        return <ContactContent />
      default:
        return <AboutContent />
    }
  }

  return (
    <Window id="about" title={`${profileData.name} - Portfolio`}>
      <div className="flex h-full">
        {/* Sidebar - hidden on mobile */}
        <div className="w-48 p-2 border-r border-white/10 py-2 flex-shrink-0 hidden md:block">
          <div className="px-4 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
            Favorites
          </div>

          {sidebarItems.map((item) => {
            const IconComponent = icons[item.icon]
            const isSelected = selectedItem === item.id

            return (
              <button
                key={item.id}
                className={`w-full flex items-center gap-4 px-4 py-1.5 mb-1 cursor-pointer text-sm transition-colors ${
                  isSelected
                    ? 'bg-white/10 text-white rounded-md'
                    : 'text-white/80 hover:bg-white/5 hover:rounded-md'
                }`}
                onClick={() => setSelectedItem(item.id)}
              >
                <span className="text-macos-blue">
                  {IconComponent && <IconComponent />}
                </span>
                <span>{item.label}</span>
              </button>
            )
          })}

          <div className="px-4 py-2 mt-4 text-xs font-semibold text-white/40 uppercase tracking-wider">
            iCloud
          </div>

          <button className="w-full flex items-center gap-2 px-4 py-1.5 text-sm text-white/80 hover:bg-white/5 transition-colors rounded-md cursor-pointer">
            <span className="text-macos-blue">{icons.icloud()}</span>
            <span>iCloud Drive</span>
          </button>

          {/* Storage indicator */}
          
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-auto bg-macos-gray-800/50">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/50 px-6 py-3 border-b border-white/10">
            <span>Macintosh HD</span>
            <span>&rsaquo;</span>
            <span>Users</span>
            <span>&rsaquo;</span>
            <span>{profileData.name.toLowerCase()}</span>
            <span>&rsaquo;</span>
            <span className="text-white capitalize">{selectedItem === 'about' ? 'About Me' : selectedItem}</span>
          </div>

          {getContent()}
        </div>
      </div>
    </Window>
  )
}
