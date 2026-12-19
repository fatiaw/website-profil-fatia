<script setup>
import * as THREE from 'three'

const canvas = ref(null)
let renderer, scene, camera, raf, skyMat, stars, orbit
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

// Tema rancangan: langit malam sangat gelap + kabut aurora sangat lembut
// di bagian atas (lavender / mint / blush), bukan tirai aurora besar.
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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(11.3, 7.1);
      a *= 0.55;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    uv.x *= uRes.x / uRes.y;
    uv += uMouse * 0.008;

    // Langit malam #0a0817, sedikit lebih terang ke atas
    vec3 col = mix(vec3(0.039, 0.031, 0.090), vec3(0.055, 0.045, 0.125), pow(vUv.y, 1.5));

    // Kabut aurora lembut: gumpalan fbm lambat, kuat di atas, hilang ke bawah
    float t = uTime * 0.016;
    float mist = fbm(vec2(uv.x * 1.15 + t, uv.y * 1.7 - t * 0.6));
    float mist2 = fbm(vec2(uv.x * 0.8 - t * 0.7 + 4.7, uv.y * 1.3 + 2.1));
    float topFade = smoothstep(0.28, 0.92, vUv.y);
    vec3 lav = vec3(0.55, 0.44, 0.82);
    vec3 mint = vec3(0.42, 0.80, 0.62);
    vec3 blush = vec3(0.85, 0.56, 0.72);
    col += lav * pow(mist, 2.2) * 0.34 * topFade;
    col += mint * pow(mist2, 2.6) * 0.20 * topFade;
    col += blush * pow(fbm(vec2(uv.x * 0.9 + 9.2, uv.y * 1.5 - t)), 3.0) * 0.16 * topFade;

    // Vignette sangat lembut
    float vig = smoothstep(1.3, 0.4, length(vUv - vec2(0.5, 0.6)));
    col *= 0.72 + 0.28 * vig;

    gl_FragColor = vec4(col, 1.0);
  }
`

function onMouse(e) {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2
}
function positionOrbit() {
  if (!orbit) return
  const wide = window.innerWidth > 900
  orbit.position.set(wide ? 3.35 : 1.9, wide ? 0.85 : 2.5, -0.5)
  orbit.scale.setScalar(wide ? 1 : 0.58)
}
function onResize() {
  if (!renderer) return
  const w = window.innerWidth, h = window.innerHeight
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  skyMat.uniforms.uRes.value.set(w, h)
  positionOrbit()
}

onMounted(() => {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: false })
  } catch {
    return // fallback: latar CSS tetap terbaca
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100)
  camera.position.set(0, 0, 9)

  // Langit + kabut aurora (shader, paling belakang)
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

  // Bintang-bintang kecil tersebar
  const isMobile = innerWidth < 768
  const count = isMobile ? 650 : 1500
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const palette = [new THREE.Color(0xffffff), new THREE.Color(0xe6dbf7), new THREE.Color(0xd3bdf0)]
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 42
    pos[i * 3 + 1] = (Math.random() - 0.5) * 25
    pos[i * 3 + 2] = -5 - Math.random() * 20
    const c = palette[(Math.random() * palette.length) | 0]
    const b = 0.3 + Math.random() * 0.7
    col[i * 3] = c.r * b; col[i * 3 + 1] = c.g * b; col[i * 3 + 2] = c.b * b
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    size: 0.045, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  }))
  scene.add(stars)

  // Objek orbit rancangan: 3 lingkaran konsentris tipis lavender
  // + elips orbit mint melintang, berputar sangat pelan.
  orbit = new THREE.Group()
  const ringMat = (color, opacity) => new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, depthWrite: false,
  })
  ;[1.55, 1.85, 2.18].forEach((r, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.008, 8, 240),
      ringMat(0xb894e6, 0.5 - i * 0.09),
    )
    orbit.add(ring)
  })
  const ellipse = new THREE.Mesh(
    new THREE.TorusGeometry(2.65, 0.007, 8, 260),
    ringMat(0x8fd8b4, 0.42),
  )
  ellipse.scale.set(1, 0.34, 1)
  ellipse.rotation.z = -0.06
  orbit.add(ellipse)
  scene.add(orbit)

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
    const t = clock.getElapsedTime()
    skyMat.uniforms.uTime.value = t
    camX += (mouseX * 0.4 - camX) * 0.03
    camY += (-mouseY * 0.26 - camY) * 0.03
    camera.position.x = camX
    camera.position.y = camY
    camera.lookAt(0, 0, 0)
    skyMat.uniforms.uMouse.value.set(camX, camY)
    orbit.rotation.z = Math.sin(t * 0.05) * 0.05
    orbit.rotation.y = Math.sin(t * 0.07) * 0.14
    ellipse.rotation.z = -0.06 + Math.sin(t * 0.09) * 0.03
    stars.rotation.y = t * 0.003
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
