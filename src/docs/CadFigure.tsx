import { type ComponentProps, useEffect, useRef, useState } from 'react'
import { Box, Maximize, Minimize, Minus, Plus, RotateCcw, X } from 'lucide-react'
import type { ExtraProps } from 'react-markdown'
import type { createScene } from './cadScene'
import './cad.css'

type Viewer = Awaited<ReturnType<typeof createScene>>

export default function CadFigure({ node, ...props }: ComponentProps<'figure'> & ExtraProps) {
  const view = node?.properties.dataCad
  if (typeof view !== 'string') return <figure {...props} />
  return <CadPreview key={view} initial={view}>{props.children}</CadPreview>
}

function CadPreview({ initial, children }: { initial: string, children: React.ReactNode }) {
  const frame = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const [viewer, setViewer] = useState<Viewer>()
  const [label, setLabel] = useState('')
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const element = canvas.current
    if (!open || !element) return
    const controller = new AbortController()
    const { signal } = controller
    document.addEventListener('fullscreenchange', () => {
      setExpanded(document.fullscreenElement === frame.current)
    }, { signal })

    import('./cadScene')
      .then(({ createScene }) => createScene(element, initial, signal, setLabel))
      .then(scene => {
        if (!signal.aborted) {
          setViewer(scene)
          element.focus({ preventScroll: true })
        }
      })
      .catch(() => {
        if (!signal.aborted) {
          setError(true)
          setOpen(false)
        }
      })
    return () => controller.abort()
  }, [open, initial])

  function close() {
    if (expanded) void document.exitFullscreen()
    setExpanded(false)
    setOpen(false)
    setViewer(undefined)
    setLabel('')
  }

  return (
    <figure className="cad-preview" data-view={initial} ref={frame}>
      <div className="cad-stage">
        {!viewer && children}
        {open && (
          <canvas
            ref={canvas}
            tabIndex={0}
            aria-label="3D CAD model. Drag or use the arrow keys to rotate. Zoom with plus and minus. Home resets the view."
          />
        )}
      </div>
      {!viewer && (
        <button
          className="cad-start"
          type="button"
          onClick={() => { setError(false); setOpen(!open) }}
        >
          {open ? <X size={17} /> : <Box size={17} />}
          {open ? 'Loading 3D… Cancel' : 'Explore in 3D'}
        </button>
      )}
      {error && <figcaption role="status">The 3D view couldn’t load. You can still download the STEP file from Full System CAD.</figcaption>}
      {viewer && (
        <>
          <div className="cad-toolbar">
            <select
              aria-label="Assembly view"
              defaultValue={initial}
              onChange={e => viewer.show(e.target.value)}
            >
              {Object.entries(viewer.views).map(([id, view]) => (
                <option key={id} value={id}>{view.label}</option>
              ))}
            </select>
            <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => viewer.zoom(0.8)}><Minus /></button>
            <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => viewer.zoom(1.25)}><Plus /></button>
            <button type="button" aria-label="Reset view" title="Reset view" onClick={viewer.reset}><RotateCcw /></button>
            {document.fullscreenEnabled && (
              <button
                type="button"
                aria-label={expanded ? 'Exit fullscreen' : 'Fullscreen'}
                title={expanded ? 'Exit fullscreen' : 'Fullscreen'}
                onClick={() => expanded ? document.exitFullscreen() : frame.current?.requestFullscreen()}
              >
                {expanded ? <Minimize /> : <Maximize />}
              </button>
            )}
            <button type="button" aria-label="Close 3D view" title="Close 3D view" onClick={close}><X /></button>
          </div>
          <figcaption aria-live="polite">{label || 'Drag to rotate · Scroll or pinch to zoom · Select a part to identify it'}</figcaption>
        </>
      )}
    </figure>
  )
}
