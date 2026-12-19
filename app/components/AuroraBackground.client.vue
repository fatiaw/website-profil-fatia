<script setup>
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const canvas = ref(null)
let renderer, scene, camera, raf, skyMat, stars, knot, ringObj
let meteors = [], nextMeteorAt = 1.4
let mouseX = 0, mouseY = 0, camX = 0, camY = 0
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`

// Aurora profesional: tirai cahaya berlapis dengan fbm noise,
// gradasi mint -> lavender -> blush, memudar halus ke langit malam.
const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(11.3, 7.1);
      a *= 0.55;
    }
    return v;
  }

  vec3 auroraLayer(vec2 uv, float seed, float speed, float height, vec3 colA, vec3 colB) {
    float t = uTime * speed;
    // Lengkungan tirai: garis dasar bergelombang oleh noise lambat
    float wave = fbm(vec2(uv.x * 2.2 + seed, t * 0.35)) * 0.34;
    float base = height + wave;
    float d = uv.y - base;
    // Serat vertikal halus khas aurora
    float fibers = fbm(vec2(uv.x * 42.0 + seed * 7.0, uv.y * 2.4 - t * 1.4));
    fibers = 0.55 + 0.65 * fibers;
    // Intensitas: terang di tepi bawah tirai, memudar ke atas
    float body = smoothstep(0.42, 0.0, d) * smoothstep(-0.16, 0.02, d);
    float glow = exp(-abs(d) * 7.5) * 0.55;
    vec3 col = mix(colA, colB, clamp(d * 2.6 + 0.25, 0.0, 1.0));
    return col * (body * fibers + glow) ;
  }

  void main() {
    vec2 uv = vUv;
    uv.x *= uRes.x / uRes.y;
    uv += uMouse * 0.012;

    // Langit malam bergradasi
    vec3 sky = mix(vec3(0.035, 0.03, 0.09), vec3(0.09, 0.065, 0.19), pow(vUv.y, 1.4));

    vec3 col = sky;
    col += auroraLayer(uv, 0.0, 0.055, 0.46, vec3(0.36, 0.95, 0.62), vec3(0.55, 0.42, 0.95)) * 0.50;
    col += auroraLayer(uv, 3.7, 0.04, 0.58, vec3(0.45, 0.85, 0.92), vec3(0.85, 0.52, 0.82)) * 0.36;
    col += auroraLayer(uv, 7.9, 0.07, 0.36, vec3(0.62, 0.98, 0.76), vec3(0.95, 0.66, 0.82)) * 0.28;

    // Vignette lembut + gelapkan bagian bawah agar teks terbaca
    float vig = smoothstep(1.25, 0.35, length(vUv - vec2(0.5, 0.55)));
    col *= 0.55 + 0.45 * vig;
    col *= mix(0.45, 1.0, smoothstep(0.0, 0.55, vUv.y));

    gl_FragColor = vec4(col, 1.0);
  }
`


// Komet/meteor: kepala bercahaya + ekor gradasi memudar warna aurora,
// melesat diagonal sesekali (acak), halus dan tidak terus-menerus.
const meteorPalette = [0xa8e6c5, 0xd3bdf0, 0xf2b8d0, 0xffffff, 0x9fd8e8]
function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.75)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.18)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}
function createMeteor(glowTex) {
  const group = new THREE.Group()
  const tailMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(0xa8e6c5) },
      uOpacity: { value: 0 },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: [
      'varying vec2 vUv;',
      'uniform vec3 uColor;',
      'uniform float uOpacity;',
      'void main(){',
      '  float along = pow(vUv.x, 2.4);',
      '  float across = sin(vUv.y * 3.14159);',
      '  float a = along * pow(across, 1.6) * uOpacity;',
      '  vec3 col = mix(uColor, vec3(1.0), pow(vUv.x, 6.0) * 0.7);',
      '  gl_FragColor = vec4(col, a);',
      '}',
    ].join('\n'),
  })
  const tailGeo = new THREE.PlaneGeometry(1, 1)
  tailGeo.translate(-0.5, 0, 0) // kepala di titik asal, ekor memanjang ke -x
  const tail = new THREE.Mesh(tailGeo, tailMat)
  group.add(tail)
  const headMat = new THREE.SpriteMaterial({
    map: glowTex, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  })
  const head = new THREE.Sprite(headMat)
  group.add(head)
  group.visible = false
  return {
    group, tail, tailMat, head, headMat,
    active: false, life: 0, maxLife: 1,
    vx: 0, vy: 0,
  }
}
function spawnMeteor(m) {
  const dir = Math.random() < 0.72 ? -1 : 1 // kebanyakan melesat ke kiri-bawah
  const speed = 7.5 + Math.random() * 5.5
  const angle = (0.32 + Math.random() * 0.3) // kemiringan turun
  m.vx = dir * speed * Math.cos(angle)
  m.vy = -speed * Math.sin(angle)
  m.group.position.set(
    dir < 0 ? 4 + Math.random() * 9 : -4 - Math.random() * 9,
    2.6 + Math.random() * 3.8,
    -3.5 - Math.random() * 6,
  )
  m.group.rotation.z = Math.atan2(m.vy, m.vx)
  const len = 2.6 + Math.random() * 2.4
  const wid = 0.1 + Math.random() * 0.09
  m.tail.scale.set(len, wid, 1)
  const headSize = 0.42 + Math.random() * 0.3
  m.head.scale.set(headSize, headSize, 1)
  const color = new THREE.Color(meteorPalette[(Math.random() * meteorPalette.length) | 0])
  m.tailMat.uniforms.uColor.value.copy(color)
  m.headMat.color.copy(color).lerp(new THREE.Color(0xffffff), 0.45)
  m.life = 0
  m.maxLife = 0.95 + Math.random() * 0.55
  m.active = true
  m.group.visible = true
}
function updateMeteors(t, dt) {
  if (t >= nextMeteorAt) {
    const idle = meteors.filter(m => !m.active)
    if (idle.length) {
      spawnMeteor(idle[0])
      if (idle.length > 1 && Math.random() < 0.22) {
        // sesekali dua meteor berurutan
        setTimeout(() => { if (!idle[1].active && !document.hidden) spawnMeteor(idle[1]) }, 260)
      }
    }
    nextMeteorAt = t + 2.8 + Math.random() * 4.7
  }
  for (const m of meteors) {
    if (!m.active) continue
    m.life += dt
    const k = m.life / m.maxLife
    if (k >= 1) {
      m.active = false
      m.group.visible = false
      m.tailMat.uniforms.uOpacity.value = 0
      m.headMat.opacity = 0
      continue
    }
    m.group.position.x += m.vx * dt
    m.group.position.y += m.vy * dt
    const fadeIn = Math.min(k / 0.14, 1)
    const fadeOut = 1 - Math.max(0, (k - 0.62) / 0.38)
    const env = fadeIn * fadeOut
    m.tailMat.uniforms.uOpacity.value = env * 0.85
    m.headMat.opacity = env
  }
}

function onMouse(e) {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2
}
function onResize() {
  if (!renderer) return
  const w = window.innerWidth, h = window.innerHeight
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  skyMat.uniforms.uRes.value.set(w, h)
  positionHero()
}
function positionHero() {
  if (!knot) return
  const wide = window.innerWidth > 900
  knot.position.set(wide ? 3.1 : 0, wide ? 0.55 : 2.3, 0)
  const s = wide ? 1 : 0.62
  knot.scale.setScalar(s)
  ringObj.position.copy(knot.position)
  ringObj.scale.setScalar(s)
}

onMounted(() => {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: false })
  } catch {
    return // fallback: latar CSS tetap terbaca
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x0a0817, 0.028)
  camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100)
  camera.position.set(0, 0, 9)

  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  // Langit aurora (shader, digambar paling belakang)
  skyMat = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, depthWrite: false, depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    },
  })
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat)
  sky.frustumCulled = false
  sky.renderOrder = -10
  scene.add(sky)

  // Bintang dengan kedalaman
  const isMobile = innerWidth < 768
  const count = isMobile ? 700 : 1600
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const palette = [new THREE.Color(0xffffff), new THREE.Color(0xd3bdf0), new THREE.Color(0xa8e6c5), new THREE.Color(0xf2b8d0)]
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 44
    pos[i * 3 + 1] = (Math.random() - 0.5) * 26
    pos[i * 3 + 2] = -6 - Math.random() * 22
    const c = palette[(Math.random() * palette.length) | 0]
    const b = 0.35 + Math.random() * 0.65
    col[i * 3] = c.r * b; col[i * 3 + 1] = c.g * b; col[i * 3 + 2] = c.b * b
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    size: 0.055, vertexColors: true, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  }))
  scene.add(stars)

  // Pool meteor (tidak tampil pada reduced-motion karena tick tidak jalan)
  const glowTex = makeGlowTexture()
  meteors = Array.from({ length: 5 }, () => createMeteor(glowTex))
  meteors.forEach(m => scene.add(m.group))

  // Objek hero: torus knot kaca iridescent + cincin orbit tipis
  knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.05, 0.34, 260, 40),
    new THREE.MeshPhysicalMaterial({
      color: 0xcbb7f2, metalness: 0.15, roughness: 0.12,
      transmission: 0.55, thickness: 1.6, ior: 1.45,
      iridescence: 0.9, iridescenceIOR: 1.3,
      clearcoat: 1, clearcoatRoughness: 0.12,
      envMapIntensity: 1.4,
    }),
  )
  scene.add(knot)
  ringObj = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.012, 12, 220),
    new THREE.MeshBasicMaterial({ color: 0xd3bdf0, transparent: true, opacity: 0.5 }),
  )
  ringObj.rotation.x = Math.PI / 2.35
  scene.add(ringObj)

  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(4, 6, 6)
  scene.add(key)
  const mint = new THREE.PointLight(0x7fe6b0, 60, 30)
  mint.position.set(-5, 3, 4)
  scene.add(mint)
  const blush = new THREE.PointLight(0xf2a8c8, 50, 30)
  blush.position.set(6, -3, 4)
  scene.add(blush)

  onResize()
  window.addEventListener('resize', onResize)
  window.addEventListener('mousemove', onMouse, { passive: true })

  const clock = new THREE.Clock()
  let hidden = false
  const onVis = () => { hidden = document.hidden }
  document.addEventListener('visibilitychange', onVis)
  canvas.value._cleanupVis = () => document.removeEventListener('visibilitychange', onVis)

  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (hidden) return
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime
    skyMat.uniforms.uTime.value = t
    // Parallax kamera ter-easing lembut
    camX += (mouseX * 0.55 - camX) * 0.035
    camY += (-mouseY * 0.35 - camY) * 0.035
    camera.position.x = camX
    camera.position.y = camY
    camera.lookAt(0, 0, 0)
    skyMat.uniforms.uMouse.value.set(camX, camY)
    knot.rotation.x = t * 0.16
    knot.rotation.y = t * 0.22
    knot.position.y += Math.sin(t * 0.8) * 0.0016
    ringObj.rotation.z = t * 0.12
    stars.rotation.y = t * 0.004
    updateMeteors(t, dt)
    renderer.render(scene, camera)
  }
  if (reduced) {
    skyMat.uniforms.uTime.value = 12
    renderer.render(scene, camera)
  } else {
    tick()
  }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('mousemove', onMouse)
  canvas.value?._cleanupVis?.()
  scene?.traverse((o) => {
    o.geometry?.dispose()
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map?.dispose(); m.dispose() })
  })
  renderer?.dispose()
})
</script>

<template>
  <canvas
    ref="canvas"
    class="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    aria-hidden="true"
  />
</template>
