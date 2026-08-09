import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { ConceptSpec } from './types'

interface Props {
  concept: ConceptSpec
  compact?: boolean
  sceneVariant?: 'studio' | 'shelf' | 'bookcase' | 'desk'
  interactive?: boolean
}

const MODEL_BASE64_URL = new URL('./iemanja-model.b64.txt', import.meta.url).href
const PREVIEW_URL = new URL('./iemanja-preview.svg', import.meta.url).href

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64.trim())
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes.buffer
}

function addEnvironment(scene: THREE.Scene, variant: NonNullable<Props['sceneVariant']>) {
  if (variant === 'studio') return

  const wood = new THREE.MeshStandardMaterial({
    color: variant === 'desk' ? '#785a3c' : '#5f4937',
    roughness: .9,
  })
  const wall = new THREE.MeshStandardMaterial({
    color: variant === 'bookcase' ? '#e2dacd' : '#efe7da',
    roughness: 1,
  })

  const shelf = new THREE.Mesh(new THREE.BoxGeometry(7.2, .18, 3.8), wood)
  shelf.position.set(0, -2.45, 0)
  shelf.receiveShadow = true
  scene.add(shelf)

  const back = new THREE.Mesh(new THREE.BoxGeometry(7.2, 6.2, .12), wall)
  back.position.set(0, .55, -1.85)
  back.receiveShadow = true
  scene.add(back)

  if (variant === 'bookcase') {
    const colors = ['#6b4a51', '#4e6069', '#9a723e', '#56664d', '#7d665a']
    for (let i = 0; i < 5; i += 1) {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(.34 + (i % 2) * .08, 1.25 + (i % 3) * .16, .72),
        new THREE.MeshStandardMaterial({ color: colors[i], roughness: .95 }),
      )
      book.position.set(-2.45 + i * .42, -1.72, -.82)
      scene.add(book)
    }
  }

  if (variant === 'desk') {
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(.32, .42, .12, 24),
      new THREE.MeshStandardMaterial({ color: '#272727', roughness: .78 }),
    )
    lampBase.position.set(2.25, -2.28, -.3)
    scene.add(lampBase)

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(.04, .04, 1.65, 12),
      new THREE.MeshStandardMaterial({ color: '#343434', roughness: .72 }),
    )
    stem.position.set(2.25, -1.45, -.3)
    scene.add(stem)
  }
}

function disposeSceneObject(root: THREE.Object3D | null) {
  if (!root) return
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return
    obj.geometry?.dispose()
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
    materials.forEach((material) => material.dispose())
  })
}

export function StatueViewer({ concept, compact = false, sceneVariant = 'studio', interactive = true }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [autoRotate, setAutoRotate] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const controlsRef = useRef<OrbitControls | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const modelMaterialsRef = useRef<THREE.MeshPhysicalMaterial[]>([])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let cancelled = false
    let loadedModel: THREE.Object3D | null = null
    setLoading(true)
    setLoadError(false)
    modelMaterialsRef.current = []

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(sceneVariant === 'studio' ? '#f2ede4' : '#e9e0d3')

    const camera = new THREE.PerspectiveCamera(compact ? 34 : 31, 1, .1, 100)
    camera.position.set(compact ? 6.2 : 6.7, compact ? 2.7 : 2.9, compact ? 6.8 : 7.5)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.2 : 1.65))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.04
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.HemisphereLight('#fff6e4', '#354338', 2.35))

    const key = new THREE.DirectionalLight('#fff1d5', 4.8)
    key.position.set(5.5, 8.5, 6.5)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    scene.add(key)

    const fill = new THREE.DirectionalLight('#a7bed0', 1.55)
    fill.position.set(-5.5, 3.5, 4.5)
    scene.add(fill)

    const rim = new THREE.PointLight('#c99443', 2.0, 12)
    rim.position.set(-3.5, 4.2, -4.5)
    scene.add(rim)

    addEnvironment(scene, sceneVariant)

    const controls = new OrbitControls(camera, renderer.domElement)
    controlsRef.current = controls
    controls.enabled = interactive
    controls.enableDamping = true
    controls.dampingFactor = .07
    controls.enablePan = interactive
    controls.panSpeed = .55
    controls.minDistance = compact ? 5.2 : 4.2
    controls.maxDistance = compact ? 11 : 14
    controls.minPolarAngle = .005
    controls.maxPolarAngle = Math.PI - .005
    controls.target.set(0, 0, 0)
    controls.autoRotate = autoRotate && interactive
    controls.autoRotateSpeed = .92
    controls.rotateSpeed = .82

    const applyLoadedModel = (model: THREE.Object3D) => {
      if (cancelled) {
        disposeSceneObject(model)
        return
      }

      loadedModel = model
      model.rotation.x = -Math.PI / 2
      model.updateMatrixWorld(true)

      let box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      model.position.sub(center)

      const targetHeight = compact ? 3.45 : 4.85
      const sourceHeight = Math.max(size.y, .001)
      const fitScale = targetHeight / sourceHeight
      model.scale.setScalar(fitScale)
      model.updateMatrixWorld(true)

      box = new THREE.Box3().setFromObject(model)
      const afterCenter = box.getCenter(new THREE.Vector3())
      model.position.sub(afterCenter)
      if (sceneVariant !== 'studio') model.position.y += .18

      const material = new THREE.MeshPhysicalMaterial({
        color: concept.primaryColor,
        roughness: .42,
        metalness: .035,
        clearcoat: .13,
        clearcoatRoughness: .7,
      })

      model.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return
        const previous = Array.isArray(obj.material) ? obj.material : [obj.material]
        previous.forEach((mat) => mat.dispose())
        const clone = material.clone()
        obj.material = clone
        modelMaterialsRef.current.push(clone)
        obj.castShadow = true
        obj.receiveShadow = true
      })
      material.dispose()

      scene.add(model)
      setLoading(false)
    }

    const failModelLoad = () => {
      if (cancelled) return
      setLoading(false)
      setLoadError(true)
    }

    const loader = new GLTFLoader()
    void fetch(MODEL_BASE64_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`Falha ao carregar modelo (${response.status})`)
        return response.text()
      })
      .then((base64) => {
        if (cancelled) return
        const buffer = base64ToArrayBuffer(base64)
        loader.parse(buffer, '', (gltf) => applyLoadedModel(gltf.scene), failModelLoad)
      })
      .catch(failModelLoad)

    const resize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)
    resize()

    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      controls.dispose()
      disposeSceneObject(loadedModel)
      modelMaterialsRef.current = []
      scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return
        if (loadedModel && loadedModel.getObjectById(obj.id)) return
        obj.geometry?.dispose()
        const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
        materials.forEach((material) => material.dispose())
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [compact, interactive, sceneVariant])

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate && interactive
  }, [autoRotate, interactive])

  useEffect(() => {
    modelMaterialsRef.current.forEach((material) => {
      material.color.set(concept.primaryColor)
      material.needsUpdate = true
    })
  }, [concept.primaryColor])

  const view = (position: [number, number, number]) => {
    const camera = cameraRef.current
    const controls = controlsRef.current
    if (!camera || !controls) return
    camera.position.set(...position)
    controls.target.set(0, 0, 0)
    controls.update()
  }

  return (
    <div className={`viewer-shell${compact ? ' viewer-shell--compact' : ''}`}>
      <div ref={mountRef} className="viewer-canvas" aria-label={`Visualização 3D de ${concept.title}`} />

      {(loading || loadError) && (
        <div className="viewer-loader" aria-live="polite">
          <img src={PREVIEW_URL} alt="Prévia da estatueta 3D de Iemanjá" />
          <div>
            <strong>{loadError ? 'Prévia de segurança' : 'Carregando modelo 3D detalhado…'}</strong>
            <span>{loadError ? 'O arquivo 3D não carregou. A imagem de prévia continua disponível.' : 'O modelo foi otimizado para web a partir do arquivo 3MF enviado e incorporado ao projeto de forma segura.'}</span>
          </div>
        </div>
      )}

      {interactive && !compact && (
        <div className="viewer-toolbar" aria-label="Controles da visualização 3D">
          <button type="button" onClick={() => view([0, 1.2, 8.5])}>Frente</button>
          <button type="button" onClick={() => view([8.2, 1.1, .1])}>Lado</button>
          <button type="button" onClick={() => view([5.4, 7.6, 5.6])}>Superior</button>
          <button type="button" onClick={() => view([5.5, -6.2, 5.8])}>Inferior</button>
          <button type="button" onClick={() => view([0, 0, -8.5])}>Traseira</button>
          <button type="button" className={autoRotate ? 'is-active' : ''} onClick={() => setAutoRotate((value) => !value)}>
            {autoRotate ? 'Parar giro' : 'Giro automático'}
          </button>
        </div>
      )}

      {interactive && !compact && (
        <p className="viewer-hint">Arraste para girar em 360° • use o scroll/pinça para zoom • arraste com o botão direito para reposicionar • ângulos inferiores totalmente liberados</p>
      )}
    </div>
  )
}
