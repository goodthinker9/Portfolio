import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import MenuBar from './components/MenuBar'
import Dock from './components/Dock'
import DesktopFolder from './components/DesktopFolder'
import Window from './components/Window'
import AboutWindow from './components/windows/AboutWindow'
import ProjectsWindow from './components/windows/ProjectsWindow'
import ProjectWindow from './components/windows/ProjectWindow'
import SkillsWindow from './components/windows/SkillsWindow'
import ContactWindow from './components/windows/ContactWindow'
import ResumeWindow from './components/windows/ResumeWindow'
import { projects, folderPositions } from './data/projects'
import './styles/desktop.css'

const windowMeta = {
  about: { title: 'About Me', subtitle: 'about — read me.txt', width: 780 },
  projects: { title: 'Projects', subtitle: 'case studies', width: 940 },
  skills: { title: 'Skills', subtitle: 'skills.md', width: 760 },
  contact: { title: 'Contact', subtitle: 'new message', width: 700 },
  resume: { title: 'Résumé', subtitle: 'Résumé.pdf', width: 740 },
}

const projectWidth = 900

export default function App() {
  const [windows, setWindows] = useState([])
  const zRef = useRef(10)
  const topIdRef = useRef(null)

  const focusWindow = useCallback((id) => {
    if (topIdRef.current === id) return
    topIdRef.current = id
    zRef.current += 1
    const nextZ = zRef.current
    setWindows((prev) => prev.map((win) => (win.id === id ? { ...win, z: nextZ } : win)))
  }, [])

  const openWindow = useCallback((type, project = null) => {
    const id = project ? `project:${project.slug}` : type
    topIdRef.current = id
    zRef.current += 1
    const nextZ = zRef.current

    setWindows((prev) => {
      const existing = prev.find((win) => win.id === id)
      if (existing) {
        return prev.map((win) =>
          win.id === id ? { ...win, minimized: false, z: nextZ } : win
        )
      }
      return [
        ...prev,
        {
          id,
          type,
          project,
          z: nextZ,
          minimized: false,
          maximized: false,
          offset: (prev.length % 5) * 16,
        },
      ]
    })
  }, [])

  const closeWindow = useCallback((id) => {
    setWindows((prev) => prev.filter((win) => win.id !== id))
    if (topIdRef.current === id) topIdRef.current = null
  }, [])

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: true } : win))
    )
    if (topIdRef.current === id) topIdRef.current = null
  }, [])

  const toggleMaximize = useCallback((id) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, maximized: !win.maximized } : win))
    )
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      const visible = windows.filter((win) => !win.minimized)
      if (!visible.length) return
      const top = visible.reduce((a, b) => (a.z > b.z ? a : b))
      closeWindow(top.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [windows, closeWindow])

  const visibleWindows = windows.filter((win) => !win.minimized)
  const openApps = [...new Set(windows.map((win) => win.type))]

  return (
    <div className="os">
      <div className="wallpaper" aria-hidden="true">
        <div className="wallpaper-photo" />
        <div className="wallpaper-vignette" />
      </div>

      <MenuBar onOpenAbout={() => openWindow('about')} />

      <main className="desktop" aria-label="Desktop">
        <div className="desktop-icons">
          {projects.map((project, index) => (
            <DesktopFolder
              key={project.slug}
              project={project}
              position={folderPositions[index]}
              index={index}
              onOpen={(item) => openWindow('project', item)}
            />
          ))}
        </div>

        <div className="desktop-hint">
          <span>Click a folder to open a project</span>
          <span className="hint-dot" />
          <span>Drag a window to move it</span>
        </div>
      </main>

      <div className="window-layer">
        <AnimatePresence>
          {visibleWindows.map((win) => {
            const meta = windowMeta[win.type]
            const title = win.project ? win.project.title : meta?.title
            const subtitle = win.project
              ? `case study — ${win.project.category}`
              : meta?.subtitle

            return (
              <Window
                key={win.id}
                win={win}
                title={title}
                subtitle={subtitle}
                width={win.project ? projectWidth : meta.width}
                onClose={() => closeWindow(win.id)}
                onMinimize={() => minimizeWindow(win.id)}
                onToggleMax={() => toggleMaximize(win.id)}
                onFocus={() => focusWindow(win.id)}
              >
                {win.type === 'about' && (
                  <AboutWindow
                    onOpenProjects={() => openWindow('projects')}
                    onOpenContact={() => openWindow('contact')}
                  />
                )}
                {win.type === 'projects' && (
                  <ProjectsWindow onOpenProject={(project) => openWindow('project', project)} />
                )}
                {win.type === 'project' && (
                  <ProjectWindow
                    project={win.project}
                    onOpenAll={() => openWindow('projects')}
                  />
                )}
                {win.type === 'skills' && <SkillsWindow />}
                {win.type === 'contact' && <ContactWindow />}
                {win.type === 'resume' && <ResumeWindow />}
              </Window>
            )
          })}
        </AnimatePresence>
      </div>

      <Dock onOpen={(type) => openWindow(type)} openApps={openApps} />
    </div>
  )
}
