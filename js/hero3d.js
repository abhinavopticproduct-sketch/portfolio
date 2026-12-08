// Lazy-loaded Three.js 3D hero sculpture with studio reflections,
// adaptive quality, offscreen pausing, and reduced-motion support.

export async function initHero3D() {
  const wrap = document.getElementById("hero-canvas-wrap");
  const canvas = document.getElementById("hero-3d-canvas");
  if (!wrap || !canvas) return;

  // Respect user reduced-motion preference: keep clean static fallback
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  // Check WebGL availability cleanly before importing Three.js
  const testCtx =
    canvas.getContext("webgl2", { antialias: true, alpha: true }) ||
    canvas.getContext("webgl", { antialias: true, alpha: true });
  if (!testCtx) return;

  let THREE;
  let RoomEnvironment;
  try {
    [THREE, { RoomEnvironment }] = await Promise.all([
      import("../assets/vendor/three.module.min.js"),
      import("../assets/vendor/RoomEnvironment.js"),
    ]);
  } catch (err) {
    // Graceful static fallback stays visible if module import fails
    return;
  }

  const isMobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
  const maxDpr = isMobile ? 1.5 : 2;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf5f5fa, 0.065);

  const camera = new THREE.PerspectiveCamera(42, wrap.clientWidth / Math.max(1, wrap.clientHeight), 0.1, 60);
  camera.position.set(0, 0, isMobile ? 8.2 : 6.8);

  // Procedural Studio Environment for crisp glass & titanium reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xc4b5fd, 0.45);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(5, 6, 6);
  scene.add(keyLight);

  const violetRim = new THREE.PointLight(0x8b5cf6, 18, 22, 1.8);
  violetRim.position.set(-4.5, -2.5, 3.2);
  scene.add(violetRim);

  const cyanRim = new THREE.PointLight(0x22d3ee, 16, 22, 1.8);
  cyanRim.position.set(4.5, 3.2, 2.5);
  scene.add(cyanRim);

  // Master sculpture rig positioned subtly right on desktop, elevated on mobile
  const rig = new THREE.Group();
  const updateRigLayout = () => {
    const mobileView = window.innerWidth < 900;
    rig.position.set(mobileView ? 0.35 : 2.15, mobileView ? 1.1 : 0.05, 0);
    rig.scale.setScalar(mobileView ? 0.72 : 0.92);
  };
  updateRigLayout();
  scene.add(rig);

  // 1. Central Refractive Glass Polyhedron + Crisp Faceted Edge Lattice
  const coreGeo = new THREE.IcosahedronGeometry(1.16, isMobile ? 0 : 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0xdddff8,
    metalness: 0.15,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    reflectivity: 1,
    iridescence: 0.85,
    iridescenceIOR: 1.4,
    transparent: true,
    opacity: isMobile ? 0.68 : 0.56,
    envMapIntensity: 1.85,
  });

  const crystalCore = new THREE.Mesh(coreGeo, coreMat);
  const edgeGeo = new THREE.EdgesGeometry(coreGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.36,
  });
  crystalCore.add(new THREE.LineSegments(edgeGeo, edgeMat));
  rig.add(crystalCore);

  // 2. Inner Illuminated Geometric Nucleus (wireframe + solid core)
  const innerGeo = new THREE.OctahedronGeometry(0.62, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x7c3aed,
    emissiveIntensity: 1.35,
    metalness: 0.8,
    roughness: 0.2,
    wireframe: true,
  });
  const innerNucleus = new THREE.Mesh(innerGeo, innerMat);
  rig.add(innerNucleus);

  // 3. Precision Brushed-Titanium & Obsidian Orbital Rings
  const ringMatOuter = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.94,
    roughness: 0.18,
    envMapIntensity: 1.4,
  });

  const ringMatAccent = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    emissive: 0x4c1d95,
    emissiveIntensity: 0.55,
    metalness: 0.88,
    roughness: 0.22,
  });

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.022, 16, isMobile ? 64 : 110), ringMatOuter);
  ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
  rig.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.016, 16, isMobile ? 64 : 110), ringMatAccent);
  ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, Math.PI * 0.1);
  rig.add(ring2);

  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.48, 0.011, 12, isMobile ? 56 : 96), ringMatOuter);
  ring3.rotation.set(Math.PI * 0.48, -Math.PI * 0.22, 0);
  rig.add(ring3);

  // 4. Orbiting Luminous Satellite Nodes
  const satGroup = new THREE.Group();
  const satGeo = new THREE.SphereGeometry(0.055, 16, 16);
  const satCyan = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x22d3ee,
    emissiveIntensity: 2,
  });
  const satViolet = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x8b5cf6,
    emissiveIntensity: 2,
  });

  const sat1 = new THREE.Mesh(satGeo, satCyan);
  sat1.position.set(1.75, 0, 0);
  const sat2 = new THREE.Mesh(satGeo, satViolet);
  sat2.position.set(-2.12, 0, 0);
  ring1.add(sat1);
  ring2.add(sat2);
  rig.add(satGroup);

  // 5. Delicate Starlight Particle Field
  const particleCount = isMobile ? 140 : 420;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const cViolet = new THREE.Color(0x8b5cf6);
  const cCyan = new THREE.Color(0x22d3ee);
  const cPearl = new THREE.Color(0xe2e8f0);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = 3.2 + Math.random() * 8.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i3 + 2] = (Math.random() - 0.5) * 8;

    const palettePick = i % 5 === 0 ? cCyan : i % 3 === 0 ? cViolet : cPearl;
    colors[i3] = palettePick.r;
    colors[i3 + 1] = palettePick.g;
    colors[i3 + 2] = palettePick.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: isMobile ? 0.032 : 0.028,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Pointer reactivity (subtle, damped)
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointerMove = (e) => {
    pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  if (!isMobile) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  // Resize handler
  const onResize = () => {
    const w = wrap.clientWidth;
    const h = Math.max(1, wrap.clientHeight);
    camera.aspect = w / h;
    camera.position.z = window.innerWidth < 768 ? 8.2 : 6.8;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    updateRigLayout();
  };
  window.addEventListener("resize", onResize, { passive: true });

  // Pause rendering when hero is scrolled out of view or tab hidden
  let isInView = true;
  let rafId = 0;

  const observer = new IntersectionObserver(
    (entries) => {
      isInView = entries[0]?.isIntersecting ?? true;
      if (isInView && !document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(wrap);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isInView && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  });

  // Mark canvas ready so static fallback fades smoothly
  wrap.classList.add("is-webgl-ready");

  let elapsed = 0;
  let lastTime = performance.now();

  function animate(now) {
    if (!isInView || document.hidden) {
      rafId = 0;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    // Smooth pointer damping
    pointer.x += (pointer.targetX - pointer.x) * 0.045;
    pointer.y += (pointer.targetY - pointer.y) * 0.045;

    // Sculpture motion
    crystalCore.rotation.y = elapsed * 0.22 + pointer.x * 0.35;
    crystalCore.rotation.x = Math.sin(elapsed * 0.35) * 0.18 + pointer.y * 0.22;

    innerNucleus.rotation.y = -elapsed * 0.42;
    innerNucleus.rotation.z = elapsed * 0.25;

    ring1.rotation.z = elapsed * 0.34;
    ring2.rotation.z = -elapsed * 0.24;
    ring3.rotation.x = Math.PI * 0.48 + Math.sin(elapsed * 0.4) * 0.14;
    ring3.rotation.z = elapsed * 0.16;

    rig.position.y = (window.innerWidth < 900 ? 1.15 : 0.05) + Math.sin(elapsed * 0.9) * 0.12;
    rig.rotation.y = pointer.x * 0.24;
    rig.rotation.x = pointer.y * 0.14;

    particles.rotation.y = elapsed * 0.025 + pointer.x * 0.05;
    particles.rotation.x = pointer.y * 0.03;

    // Subtle camera breathing
    camera.position.x = pointer.x * 0.22;
    camera.position.y = pointer.y * 0.14;
    camera.lookAt(window.innerWidth < 900 ? 0 : 0.65, 0, 0);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);
}
