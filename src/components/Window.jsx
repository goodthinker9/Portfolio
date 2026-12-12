import { useEffect, useState } from 'react'
import { motion, useDragControls } from 'framer-motion'

export default function Window({
  win,
  title,
  subtitle,
  width = 800,
  onClose,
  onMinimize,
  onToggleMax,
  onFocus,
  children,
}) {
  const controls = useDragControls()
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 809px)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 809px)')
    const onChange = (event) => setNarrow(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div
      className={`win-anchor ${win.maximized ? 'is-max' : ''}`}
      style={{
        zIndex: win.z,
        left: `calc(50% + ${win.offset}px)`,
        top: `calc(50% + ${win.offset}px)`,
      }}
    >
      <motion.section
        className={`win ${win.maximized ? 'win--max' : ''}`}
        style={{ width: `min(${width}px, 92vw)` }}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16 } }}
        transition={{ type: 'spring', bounce: 0.14, duration: 0.42 }}
        drag={!narrow && !win.maximized}
        dragListener={false}
        dragControls={controls}
        dragMomentum={false}
        dragElastic={0}
        onPointerDownCapture={onFocus}
        role="dialog"
        aria-label={title}
      >
        <header
          className="win-bar"
          onPointerDown={(event) => {
            if (!narrow && !win.maximized) controls.start(event)
          }}
          onDoubleClick={onToggleMax}
        >
          <div className="win-dots">
            <button
              type="button"
              className="dot dot--close"
              aria-label="Close window"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onClose}
            />
            <button
              type="button"
              className="dot dot--min"
              aria-label="Minimize window"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onMinimize}
            />
            <button
              type="button"
              className="dot dot--max"
              aria-label={win.maximized ? 'Restore window' : 'Maximize window'}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onToggleMax}
            />
          </div>
          <div className="win-titles">
            <span>{title}</span>
            {subtitle && <small>{subtitle}</small>}
          </div>
          <div className="win-bar-spacer" aria-hidden="true" />
        </header>

        <div className="win-body">{children}</div>
      </motion.section>
    </div>
  )
}
