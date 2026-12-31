import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

// The viewer and the STEP assembly use the same component references.
// Three.js keeps the original group names, including spaces, in userData.
type View = {
  label: string
  visible: (group: string, ref: string) => boolean
  eye?: [number, number, number]
}

const views: Record<string, View> = {
  assembly: { label: 'Full assembly', visible: () => true, eye: [0.27, 1.25, 1] },
  source: {
    label: 'Source and instruments',
    visible: group => ['Laser', 'Fiber', 'Modulation', 'Booster', 'Instruments', 'RF chain'].includes(group),
    eye: [0.15, 1.6, 1],
  },
  reference: { label: 'Reference rail', visible: group => group === 'Spectroscopy' },
  cell: { label: 'Vapor cell holder', visible: (_, ref) => ref.startsWith('CELL-') },
  trap: {
    label: 'Trap and optics',
    visible: group => group === 'Chamber' || group === 'Optomechanical rig',
    eye: [0.75, 0.58, 1],
  },
  rig: { label: 'Optomechanical rig', visible: group => group === 'Optomechanical rig', eye: [-0.72, 0.41, -1] },
  frame: { label: 'Frame and bobbins', visible: (_, ref) => /^CH-(K\d{2}|C[12]A)$/.test(ref), eye: [0.8, 0.58, 1] },
  cradle: { label: 'Chamber holder', visible: (_, ref) => /^CH-(V0[67]|[BT][1-4])$/.test(ref) },
  fibers: { label: 'Fibers and guides', visible: group => ['Routes', 'Supports'].includes(group) },
  cables: { label: 'Cables', visible: group => group === 'Cables', eye: [0.27, 1.25, 1] },
  riser: { label: 'Isolator riser', visible: (_, ref) => ref === 'I-base' },
  tray: { label: 'Modulator tray', visible: (_, ref) => ref === 'E1-base', eye: [0.35, 1.4, 1] },
  foot: { label: 'Guide foot', visible: (_, ref) => ref === 'G1f' },
  saddle: { label: 'Fiber saddle', visible: (_, ref) => ref === 'G1s' },
}

export async function createScene(
  canvas: HTMLCanvasElement,
  initial: string,
  signal: AbortSignal,
  onSelect: (label: string) => void,
) {
  const response = await fetch('/docs-assets/qmot-85/assembly.glb', { signal })
  if (!response.ok) throw new Error('Model unavailable')
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene: model } = await loader.parseAsync(await response.arrayBuffer(), '')
  signal.throwIfAborted()

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 15)
  const controls = new OrbitControls(camera, canvas)
  controls.minZoom = 0.35
  controls.maxZoom = 50
  controls.zoomToCursor = true

  const key = new THREE.DirectionalLight(0xfffbf6, 2.6)
  key.position.set(-3, 5, 4)
  const rim = new THREE.DirectionalLight(0xd0eaff, 2.45)
  rim.position.set(3, 2, -4)
  scene.add(model, new THREE.HemisphereLight(0xf4f8ff, 0xb8c1ca, 2.05), key, rim)
  model.updateMatrixWorld()
  const parts = model.children.flatMap(group => group.children.map(node => {
    const mesh = node.children[0] as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>
    const name: string = node.userData.name
    mesh.userData.label = name
    return { mesh, group: group.userData.name as string, ref: name.split(' ')[0] }
  }))

  // No animation loop. A stationary drawing costs no further frames.
  let frame = 0
  const draw = () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      renderer.render(scene, camera)
    })
  }
  controls.addEventListener('change', draw)
  const ray = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  let active: THREE.Mesh[] = []
  let selected: THREE.Mesh | undefined
  const highlight = new THREE.MeshStandardMaterial({ color: 0xffac36, emissive: 0x613109 })
  let original: THREE.Material | THREE.Material[] | undefined

  function select(mesh?: THREE.Mesh) {
    if (selected && original) selected.material = original
    selected = mesh
    if (mesh) {
      original = mesh.material
      mesh.material = highlight
    }
    onSelect(mesh?.userData.label ?? '')
    draw()
  }

  canvas.addEventListener('pointerdown', e => pointer.set(e.clientX, e.clientY), { signal })
  canvas.addEventListener('click', e => {
    if (Math.hypot(pointer.x - e.clientX, pointer.y - e.clientY) > 4) return
    const rect = canvas.getBoundingClientRect()
    pointer.set(2 * (e.clientX - rect.left) / rect.width - 1, 1 - 2 * (e.clientY - rect.top) / rect.height)
    ray.setFromCamera(pointer, camera)
    const hit = ray.intersectObjects(active, false)[0]?.object
    select(hit instanceof THREE.Mesh && hit !== selected ? hit : undefined)
  }, { signal })

  // Fit the projected component boxes, including leads outside the board.
  const bounds = new THREE.Box3()
  let current = initial
  function fit() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    const size = bounds.getSize(new THREE.Vector3())
    const half = Math.max(size.y, size.x * h / w) * 0.56
    camera.top = half
    camera.bottom = -half
    camera.right = half * w / h
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    draw()
  }

  function show(id: string) {
    current = id
    const view = views[id]
    active = []
    for (const { mesh, group, ref } of parts) {
      mesh.visible = view.visible(group, ref)
      if (mesh.visible) active.push(mesh)
    }
    const direction = new THREE.Vector3(...(view.eye ?? [0.55, 0.72, 1])).normalize()
    camera.zoom = 1
    camera.position.copy(direction).multiplyScalar(5)
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()
    bounds.makeEmpty()
    const box = new THREE.Box3()
    for (const mesh of active) {
      bounds.union(box.setFromObject(mesh).applyMatrix4(camera.matrixWorldInverse))
    }
    controls.target.copy(bounds.getCenter(new THREE.Vector3()).applyMatrix4(camera.matrixWorld))
    camera.position.add(controls.target)
    controls.update()
    fit()
    select()
  }

  function zoom(factor: number) {
    camera.zoom = THREE.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom)
    camera.updateProjectionMatrix()
    draw()
  }

  canvas.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft': controls.rotateLeft(0.15); break
      case 'ArrowRight': controls.rotateLeft(-0.15); break
      case 'ArrowUp': controls.rotateUp(0.15); break
      case 'ArrowDown': controls.rotateUp(-0.15); break
      case '+': case '=': zoom(1.3); break
      case '-': zoom(1 / 1.3); break
      case 'Home': show(current); break
      default: return
    }
    event.preventDefault()
    controls.update()
  }, { signal })

  const observer = new ResizeObserver(fit)
  observer.observe(canvas)
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    controls.dispose()
    if (selected && original) selected.material = original
    highlight.dispose()
    for (const { mesh } of parts) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    renderer.dispose()
  }, { once: true })
  show(initial)
  return { views, show, zoom, reset: () => show(current) }
}
