<script setup>
import * as THREE from 'three'

const canvasRef = ref(null)
let renderer, scene, camera, raf, clock
let ribbons = [], stars, crystals = []
let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0
let running = true
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(p.x * 0.55 + uTime * 0.35 + uOffset) * 0.55
               + sin(p.x * 1.15 - uTime * 0.22 + uOffset * 2.0) * 0.28;
    p.y += wave * (0.35 + uv.y);
    p.z += cos(p.x * 0.4 + uTime * 0.18 + uOffset) * 0.6;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float bands = 0.5 + 0.5 * sin(vUv.x * 46.0 + sin(vUv.x * 9.0 + uTime * 0.4 + uOffset) * 3.0);
    float vertical = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.35, vUv.y);
    float shimmer = 0.75 + 0.25 * sin(uTime * 0.6 + vUv.x * 14.0 + uOffset);
    vec3 color = mix(uColorA, uColorB, vUv.y);
    color = mix(color, uColorC, pow(bands, 3.0) * 0.55);
    float alpha = vertical * (0.35 + 0.65 * bands) * shimmer * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`

function makeRibbon(colors, y, z, offset, opacity, tilt) {
  const geo = new THREE.PlaneGeometry(34, 7.5, 140, 24)
  const mat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uOffset: { value: offset },
      uColorA: { value: new THREE.Color(colors[0]) },
      uColorB: { value: new THREE.Color(colors[1]) },
      uColorC: { value: new THREE.Color(colors[2]) },
      uOpacity: { value: opacity },
    },
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(0, y, z)
  mesh.rotation.z = tilt
  scene.add(mesh)
  ribbons.push(mesh)
}

function makeStars(count) {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const palette = ['#ffffff', '#D8BFE8', '#A8E6C5', '#F2B8D0', '#9FD8E8'].map(c => new THREE.Color(c))
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 44
    pos[i * 3 + 1] = (Math.random() - 0.5) * 26
    pos[i * 3 + 2] = -6 - Math.random() * 10
    const c = palette[Math.floor(Math.random() * palette.length)]
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const mat = new THREE.PointsMaterial({
    size: 0.055, vertexColors: true, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending,
  })
  stars = new THREE.Points(geo, mat)
  scene.add(stars)
}

function makeCrystals() {
  const defs = [
    { x: 7.6, y: 2.4, z: -3, s: 0.85, color: '#C4A6F5' },
    { x: -8.2, y: -1.6, z: -4, s: 0.6, color: '#A8E6C5' },
    { x: 6.4, y: -3.4, z: -5, s: 0.45, color: '#F2B8D0' },
    { x: -6.8, y: 3.6, z: -5.5, s: 0.4, color: '#9FD8E8' },
  ]
  for (const d of defs) {
    const group = new THREE.Group()
    const solid = new THREE.Mesh(
      new THREE.IcosahedronGeometry(d.s, 0),
      new THREE.MeshPhysicalMaterial({
        color: d.color, transparent: true, opacity: 0.28, roughness: 0.15,
        metalness: 0.1, flatShading: true, emissive: d.color, emissiveIntensity: 0.25,
      }),
    )
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(d.s * 1.02, 0),
      new THREE.MeshBasicMaterial({ color: d.color, wireframe: true, transparent: true, opacity: 0.5 }),
    )
    group.add(solid, wire)
    group.position.set(d.x, d.y, d.z)
    group.userData = { baseY: d.y, phase: Math.random() * Math.PI * 2 }
    scene.add(group)
    crystals.push(group)
  }
}

function onResize() {
  if (!renderer || !camera) return
  const w = window.innerWidth, h = window.innerHeight
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
}

function onMouse(e) {
  targetX = (e.clientX / window.innerWidth - 0.5) * 2
  targetY = (e.clientY / window.innerHeight - 0.5) * 2
}

function onVisibility() {
  running = !document.hidden
  if (running && !reduced) loop()
}

function loop() {
  if (!running || reduced) return
  raf = requestAnimationFrame(loop)
  const t = clock.getElapsedTime()
  for (const r of ribbons) r.material.uniforms.uTime.value = t
  if (stars) {
    stars.material.opacity = 0.72 + Math.sin(t * 1.4) * 0.2
    stars.rotation.z = t * 0.004
  }
  for (const c of crystals) {
    c.rotation.y = t * 0.25 + c.userData.phase
    c.rotation.x = Math.sin(t * 0.3 + c.userData.phase) * 0.35
    c.position.y = c.userData.baseY + Math.sin(t * 0.7 + c.userData.phase) * 0.28
  }
  mouseX += (targetX - mouseX) * 0.04
  mouseY += (targetY - mouseY) * 0.04
  camera.position.x = mouseX * 1.1
  camera.position.y = -mouseY * 0.7
  camera.lookAt(0, 0.4, 0)
  renderer.render(scene, camera)
}

onMounted(() => {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvasRef.value, alpha: true, antialias: true })
  } catch {
    return // WebGL tidak tersedia: latar CSS tetap tampil
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 60)
  camera.position.set(0, 0, 13)

  scene.add(new THREE.AmbientLight(0xffffff, 0.7))
  const light = new THREE.PointLight(0xD8BFE8, 60)
  light.position.set(6, 5, 6)
  scene.add(light)
  const light2 = new THREE.PointLight(0xA8E6C5, 40)
  light2.position.set(-7, -3, 5)
  scene.add(light2)

  // Pita aurora lavender / pink / mint
  makeRibbon(['#7B5EA7', '#D8BFE8', '#F2B8D0'], 3.6, -7, 0.0, 0.5, -0.06)
  makeRibbon(['#2E7D6B', '#A8E6C5', '#9FD8E8'], 2.2, -8.5, 2.4, 0.42, 0.05)
  makeRibbon(['#8A5EA8', '#F2B8D0', '#D8BFE8'], 5.0, -10, 4.8, 0.34, -0.1)
  makeStars(window.innerWidth < 640 ? 450 : 900)
  makeCrystals()

  clock = new THREE.Clock()
  onResize()
  window.addEventListener('resize', onResize)
  window.addEventListener('pointermove', onMouse, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)

  if (reduced) {
    for (const r of ribbons) r.material.uniforms.uTime.value = 2
    renderer.render(scene, camera) // satu frame statis
  } else {
    loop()
  }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('pointermove', onMouse)
  document.removeEventListener('visibilitychange', onVisibility)
  scene?.traverse((o) => {
    o.geometry?.dispose()
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose())
  })
  renderer?.dispose()
})
</script>

<template>
  <canvas ref="canvasRef" class="aurora-3d" aria-hidden="true" />
</template>
