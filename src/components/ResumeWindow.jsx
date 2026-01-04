import { resumeData, techStack, profileData } from '../data/portfolioData'
import Window from './Window'

export default function ResumeWindow() {
  return (
    <Window id="resume" title="Resume.pdf">
      <div className="h-full bg-white overflow-auto p-4">
        <div className="max-w-2xl mx-auto p-8 border-2 border-gray-300 m-4 rounded-md">
          {/* Header */}
          <div className="text-center border-b-2 border-gray-300 pb-6 mb-6">
            <h1 className="text-5xl font-bold text-gray-800">{profileData.name}</h1>
            <p className="text-lg text-blue-500 font-bold mt-1">{profileData.title}</p>
            <div className="flex justify-center gap-4 mt-3 text-sm text-gray-500">
              <span>{profileData.social.email}</span>
              <span>|</span>
              <span>github.com/manibharathi</span>
            </div>
          </div>

          {/* Summary */}
          <section className="mb-6">
            <h2 className="text-2xl font-bold text-center text-gray-800 border-b-2 border-gray-300 pb-6 mb-2">
              Professional Summary
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {profileData.bio} Experienced in building and deploying real-world web applications
              using modern technologies. Strong practical experience in full-stack development,
              REST APIs, database management, and production debugging.
            </p>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">
              Experience
            </h2>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{exp.role}</h3>
                    <p className="text-blue-700 text-sm">{exp.company}</p>
                  </div>
                  <span className="text-gray-500 text-sm">{exp.period}</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">{exp.description}</p>
              </div>
            ))}
          </section>

          {/* Education */}
          <section className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">
              Education
            </h2>
            {resumeData.education.map((edu, i) => (
              <div key={i}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                    <p className="text-blue-600 text-sm">{edu.school}</p>
                  </div>
                  <span className="text-gray-500 text-sm">{edu.period}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">
              Technical Skills
            </h2>
            <div className="space-y-2">
              {Object.entries(techStack).map(([category, skills]) => (
                <div key={category} className="flex">
                  <span className="font-medium text-gray-700 w-24 text-sm">{category}:</span>
                  <span className="text-gray-600 text-sm">{skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Window>
  )
}
