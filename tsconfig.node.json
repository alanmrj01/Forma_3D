import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { ConceptSpec } from './types'
import { buildStatue, disposeObject } from './statueFactory'

interface Props {
  concept: ConceptSpec
  compact?: boolean
  sceneVariant?: 'studio' | 'shelf' | 'bookcase' | 'desk'
  interactive?: boolean
}

function addEnvironment(scene: THREE.Scene, variant: NonNullable<Props['sceneVariant']>) {
  if (variant === 'studio') return
  const wood = new THREE.MeshStandardMaterial({ color: variant === 'desk' ? '#8a6c4f' : '#6f5540', roughness: .86 })
  const wall = new THREE.MeshStandardMaterial({ color: variant === 'bookcase' ? '#ded8cb' : '#eee9df', roughness: 1 })
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(7, .18, 3.6), wood)
  shelf.position.set(0, -.02, 0)
  shelf.receiveShadow = true
  scene.add(shelf)
  const back = new THREE.Mesh(new THREE.BoxGeometry(7, 5.6, .12), wall)
  back.position.set(0, 2.7, -1.75)
  back.receiveShadow = true
  scene.add(back)
  if (variant === 'bookcase') {
    for (let i = 0; i < 5; i++) {
      const book = new THREE.Mesh(new THREE.BoxGeometry(.34 + (i % 2) * .08, 1.4 + (i % 3) * .2, .75), new THREE.MeshStandardMaterial({ color: ['#7b5960','#55666d','#a17a4c','#6b7556','#8d7161'][i], roughness: .9 }))
      book.position.set(-2.45 + i * .42, .8, -.85)
      scene.add(book)
    }
  }
  if (variant === 'desk') {
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,.12,24), new THREE.MeshStandardMaterial({ color: '#262626' }))
    lampBase.position.set(2.25,.16,-.35); scene.add(lampBase)
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.7,12), new THREE.MeshStandardMaterial({ color: '#333' }))
    stem.position.set(2.25,1.0,-.35); scene.add(stem)
  }
}

export function StatueViewer({ concept, compact = false, sceneVariant = 'studio', interactive = true }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [autoRotate, setAutoRotate] = useState(false)
  const controlsRef = useRef<OrbitControls | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(sceneVariant === 'studio' ? '#f0ede6' : '#e7e1d7')
    scene.fog = new THREE.Fog(scene.background, 11, 22)

    const camera = new THREE.PerspectiveCamera(compact ? 34 : 31, 1, .1, 100)
    camera.position.set(sceneVariant === 'studio' ? 6.2 : 7.4, 4.6, sceneVariant === 'studio' ? 7.2 : 8.4)
    camera.lookAt(0, 2, 0)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.75))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.HemisphereLight('#fff6e7', '#3d4741', 2.35))
    const key = new THREE.DirectionalLight('#fff4db', 4.2)
    key.position.set(4, 8, 6); key.castShadow = true; scene.add(key)
    const fill = new THREE.DirectionalLight('#a9c0cf', 1.55)
    fill.position.set(-6, 4, 3); scene.add(fill)
    const rim = new THREE.PointLight('#d1ae78', 1.8, 10)
    rim.position.set(-2, 5.5, -3); scene.add(rim)

    const floor = new THREE.Mesh(new THREE.CircleGeometry(5, 64), new THREE.MeshStandardMaterial({ color: sceneVariant === 'studio' ? '#dad5ca' : '#8b7056', roughness: .92 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -.02
    floor.receiveShadow = true
    scene.add(floor)
    addEnvironment(scene, sceneVariant)

    const statue = buildStatue(concept)
    const scale = sceneVariant === 'studio' ? 1 : .78
    statue.scale.setScalar(scale)
    if (sceneVariant !== 'studio') statue.position.set(.45, .08, -.05)
    scene.add(statue)

    const controls = new OrbitControls(camera, renderer.domElement)
    controlsRef.current = controls
    controls.enabled = interactive
    controls.enableDamping = true
    controls.dampingFactor = .07
    controls.enablePan = false
    controls.minDistance = 5
    controls.maxDistance = 13
    controls.minPolarAngle = 0.005
    controls.maxPolarAngle = Math.PI - 0.005
    controls.target.set(0, 1.45, 0)
    controls.autoRotate = autoRotate && interactive
    controls.autoRotateSpeed = 1.1
    controls.rotateSpeed = .82

    const resize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()

    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      controls.dispose()
      disposeObject(statue)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj !== statue) {
          obj.geometry?.dispose()
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
          mats.forEach(m => m.dispose())
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [concept, compact, interactive, sceneVariant])

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate && interactive
  }, [autoRotate, interactive])

  const view = (position: [number, number, number]) => {
    const camera = cameraRef.current
    const controls = controlsRef.current
    if (!camera || !controls) return
    camera.position.set(...position)
    controls.target.set(0, 1.45, 0)
    controls.update()
  }

  return (
    <div className={`viewer-shell${compact ? ' viewer-shell--compact' : ''}`}>
      <div ref={mountRef} className="viewer-canvas" aria-label={`Visualização 3D de ${concept.title}`} />
      {interactive && !compact && (
        <div className="viewer-toolbar" aria-label="Controles da visualização 3D">
          <button type="button" onClick={() => view([0, 3.8, 8.4])}>Frente</button>
          <button type="button" onClick={() => view([8.2, 3.8, .2])}>Lado</button>
          <button type="button" onClick={() => view([5.8, 7.7, 6.0])}>Superior</button>
          <button type="button" onClick={() => view([5.6, -2.4, 6.4])}>Inferior</button>
          <button type="button" className={autoRotate ? 'is-active' : ''} onClick={() => setAutoRotate(v => !v)}>{autoRotate ? 'Parar giro' : 'Giro automático'}</button>
        </div>
      )}
      {interactive && !compact && <p className="viewer-hint">Arraste para girar em 360° • role ou faça pinça para aproximar • ângulos superiores e inferiores liberados</p>}
    </div>
  )
}
