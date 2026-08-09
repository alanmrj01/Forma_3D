import * as THREE from 'three'
import type { ConceptSpec } from './types'

function mat(color: string, spec: ConceptSpec, roughness = .7) {
  const metalness = spec.surface === 'bronze' ? .45 : .04
  const finalRoughness = spec.surface === 'stone' ? .95 : spec.surface === 'bronze' ? .42 : roughness
  return new THREE.MeshStandardMaterial({ color, roughness: finalRoughness, metalness })
}

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, position: [number, number, number], scale?: [number, number, number]) {
  const m = new THREE.Mesh(geometry, material)
  m.position.set(...position)
  if (scale) m.scale.set(...scale)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function addBase(group: THREE.Group, spec: ConceptSpec) {
  const baseMaterial = mat(spec.baseColor, spec, .55)
  if (spec.baseShape === 'square') {
    group.add(mesh(new THREE.BoxGeometry(2.9, .34, 2.25), baseMaterial, [0, .17, 0]))
  } else {
    group.add(mesh(new THREE.CylinderGeometry(1.48, 1.6, .36, spec.baseShape === 'organic' ? 10 : 48), baseMaterial, [0, .18, 0]))
  }
}

function addAccessory(group: THREE.Group, spec: ConceptSpec) {
  const accent = mat(spec.accentColor, spec, .5)
  if (spec.accessory === 'staff') {
    const staff = mesh(new THREE.CylinderGeometry(.055, .055, 3.1, 16), accent, [1.05, 1.85, .1])
    staff.rotation.z = -.08
    group.add(staff)
    group.add(mesh(new THREE.SphereGeometry(.16, 20, 20), accent, [1.17, 3.36, .1]))
  }
  if (spec.accessory === 'book') {
    const book = mesh(new THREE.BoxGeometry(.72, .16, .52), accent, [.65, 1.75, .65])
    book.rotation.x = -.25
    book.rotation.z = .18
    group.add(book)
  }
  if (spec.accessory === 'flower') {
    group.add(mesh(new THREE.CylinderGeometry(.025, .025, .7, 10), accent, [.83, 1.55, .55]))
    group.add(mesh(new THREE.SphereGeometry(.15, 14, 14), accent, [.83, 1.95, .55], [1, .55, 1]))
  }
  if (spec.accessory === 'shield') {
    const shield = mesh(new THREE.CylinderGeometry(.55, .55, .12, 28), accent, [.82, 1.75, .3])
    shield.rotation.x = Math.PI / 2
    shield.rotation.z = .15
    group.add(shield)
  }
  if (spec.accessory === 'tool') {
    const handle = mesh(new THREE.CylinderGeometry(.04, .04, .9, 10), accent, [.88, 1.65, .32])
    handle.rotation.z = -.4
    group.add(handle)
    group.add(mesh(new THREE.BoxGeometry(.42, .12, .16), accent, [1.05, 2.0, .32]))
  }
}

function addHeadwear(group: THREE.Group, spec: ConceptSpec) {
  const accent = mat(spec.accentColor, spec, .5)
  if (spec.headwear === 'crown') {
    const crown = mesh(new THREE.CylinderGeometry(.32, .38, .35, 8, 1, true), accent, [0, 4.0, 0])
    group.add(crown)
  } else if (spec.headwear === 'hat') {
    group.add(mesh(new THREE.CylinderGeometry(.46, .5, .16, 28), accent, [0, 3.93, 0]))
    group.add(mesh(new THREE.CylinderGeometry(.32, .38, .28, 28), accent, [0, 4.1, 0]))
  } else if (spec.headwear === 'veil' || spec.headwear === 'hood') {
    group.add(mesh(new THREE.SphereGeometry(.5, 26, 20), mat(spec.secondaryColor, spec), [0, 3.62, -.08], [1.05, 1.16, 1.03]))
  }
}

function buildHuman(spec: ConceptSpec) {
  const g = new THREE.Group()
  addBase(g, spec)
  const primary = mat(spec.primaryColor, spec)
  const secondary = mat(spec.secondaryColor, spec)
  const skin = mat('#c99577', spec, .78)
  const broad = spec.silhouette === 'broad' ? 1.12 : spec.silhouette === 'slim' ? .88 : 1

  g.add(mesh(new THREE.CylinderGeometry(.56 * broad, 1.1 * broad, 2.35, 36), primary, [0, 1.55, 0]))
  g.add(mesh(new THREE.SphereGeometry(.52, 30, 24), secondary, [0, 2.72, 0], [broad, .9, .78]))
  g.add(mesh(new THREE.SphereGeometry(.38, 30, 24), skin, [0, 3.5, .03]))
  g.add(mesh(new THREE.SphereGeometry(.39, 30, 20), secondary, [0, 3.54, -.12], [1.04, .94, .82]))

  const armGeo = new THREE.CylinderGeometry(.12, .15, 1.45, 18)
  const armL = mesh(armGeo, primary, [-.62 * broad, 2.35, .02])
  const armR = mesh(armGeo, primary, [.62 * broad, 2.35, .02])
  if (spec.pose === 'open-arms') {
    armL.rotation.z = -1.05
    armR.rotation.z = 1.05
    armL.position.set(-1.12, 2.58, .02)
    armR.position.set(1.12, 2.58, .02)
  } else if (spec.pose === 'one-arm-raised') {
    armL.rotation.z = -.25
    armR.rotation.z = .75
    armR.position.y = 2.75
  } else {
    armL.rotation.z = -.28
    armR.rotation.z = .28
  }
  g.add(armL, armR)
  addHeadwear(g, spec)
  addAccessory(g, spec)
  return g
}

function buildAnimal(spec: ConceptSpec) {
  const g = new THREE.Group()
  addBase(g, spec)
  const primary = mat(spec.primaryColor, spec)
  const secondary = mat(spec.secondaryColor, spec)
  g.add(mesh(new THREE.SphereGeometry(.9, 32, 24), primary, [0, 1.45, 0], [1.25, .85, .8]))
  g.add(mesh(new THREE.SphereGeometry(.62, 32, 24), primary, [.8, 2.05, .08]))
  g.add(mesh(new THREE.SphereGeometry(.34, 26, 20), secondary, [1.28, 1.9, .1], [1.1, .7, .75]))
  const earGeo = new THREE.ConeGeometry(.22, .48, 20)
  const e1 = mesh(earGeo, primary, [.62, 2.65, -.02]); e1.rotation.z = -.18
  const e2 = mesh(earGeo, primary, [1.02, 2.62, -.02]); e2.rotation.z = .18
  g.add(e1, e2)
  const legGeo = new THREE.CylinderGeometry(.13, .17, .85, 16)
  ;[-.55, .25, .65, -.1].forEach((x, i) => g.add(mesh(legGeo, primary, [x, .75, i % 2 ? -.35 : .35])))
  const tail = mesh(new THREE.CylinderGeometry(.07, .1, 1.15, 14), primary, [-1.1, 1.55, 0])
  tail.rotation.z = -.9
  g.add(tail)
  return g
}

function buildVehicle(spec: ConceptSpec) {
  const g = new THREE.Group()
  addBase(g, spec)
  const primary = mat(spec.primaryColor, spec, .42)
  const secondary = mat(spec.secondaryColor, spec, .5)
  const accent = mat(spec.accentColor, spec, .42)
  g.add(mesh(new THREE.BoxGeometry(2.55, .68, 1.2), primary, [0, 1.0, 0]))
  g.add(mesh(new THREE.BoxGeometry(1.2, .62, 1.05), secondary, [.15, 1.62, 0]))
  const wheel = new THREE.CylinderGeometry(.35, .35, .22, 28)
  ;[[-.85,.63,.66], [.85,.63,.66], [-.85,.63,-.66], [.85,.63,-.66]].forEach(([x,y,z]) => {
    const w = mesh(wheel, mat('#222222', spec, .65), [x,y,z]); w.rotation.x = Math.PI / 2; g.add(w)
  })
  g.add(mesh(new THREE.BoxGeometry(.7, .12, 1.23), accent, [-.85, 1.17, 0]))
  return g
}

function buildArchitecture(spec: ConceptSpec) {
  const g = new THREE.Group()
  addBase(g, spec)
  const primary = mat(spec.primaryColor, spec)
  const secondary = mat(spec.secondaryColor, spec)
  const accent = mat(spec.accentColor, spec)
  g.add(mesh(new THREE.BoxGeometry(2.45, 1.75, 1.65), primary, [0, 1.2, 0]))
  const roof = mesh(new THREE.ConeGeometry(1.75, 1.05, 4), secondary, [0, 2.55, 0])
  roof.rotation.y = Math.PI / 4
  roof.scale.z = .78
  g.add(roof)
  g.add(mesh(new THREE.BoxGeometry(.5, .95, .08), accent, [0, .96, .87]))
  const winMat = mat('#8bb5c7', spec, .2)
  g.add(mesh(new THREE.BoxGeometry(.55, .52, .06), winMat, [-.72, 1.46, .88]))
  g.add(mesh(new THREE.BoxGeometry(.55, .52, .06), winMat, [.72, 1.46, .88]))
  return g
}

function buildSymbolic(spec: ConceptSpec) {
  const g = new THREE.Group()
  addBase(g, spec)
  const primary = mat(spec.primaryColor, spec)
  const accent = mat(spec.accentColor, spec, .45)
  const torus = mesh(new THREE.TorusKnotGeometry(.72, .22, 140, 18), primary, [0, 2.05, 0])
  torus.rotation.x = .3
  g.add(torus)
  g.add(mesh(new THREE.SphereGeometry(.36, 30, 24), accent, [0, 3.25, 0]))
  return g
}

export function buildStatue(spec: ConceptSpec) {
  let group: THREE.Group
  if (spec.archetype === 'animal') group = buildAnimal(spec)
  else if (spec.archetype === 'vehicle') group = buildVehicle(spec)
  else if (spec.archetype === 'architecture') group = buildArchitecture(spec)
  else if (spec.archetype === 'symbolic') group = buildSymbolic(spec)
  else group = buildHuman(spec)
  group.name = 'statue-model'
  return group
}

export function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry.dispose()
      const materials = Array.isArray(child.material) ? child.material : [child.material]
      materials.forEach(m => m.dispose())
    }
  })
}
