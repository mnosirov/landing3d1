import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PreloaderState } from "../types";

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

interface ThreeCanvasProps {
  progressState: PreloaderState;
  setProgressState: React.Dispatch<React.SetStateAction<PreloaderState>>;
  activeCategory: string | null;
  activeProjectHover: string | null;
  mouseX: number;
  mouseY: number;
}

export default function ThreeCanvas({
  progressState,
  setProgressState,
  activeCategory,
  activeProjectHover,
  mouseX,
  mouseY,
}: ThreeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  // References to WebGL interactive entities for animation
  const preloaderParticlesRef = useRef<THREE.Points | null>(null);
  const bookGroupRef = useRef<THREE.Group | null>(null);
  const cubeGroupRef = useRef<THREE.Group | null>(null);
  const portalsGroupRef = useRef<THREE.Group | null>(null);
  const gravityParticlesRef = useRef<THREE.Points | null>(null);
  const mainLightRef = useRef<THREE.PointLight | null>(null);

  // Individual sheets in the book for leaf flipping
  const bookPagesRef = useRef<THREE.Mesh[]>([]);
  // Individual cube pieces for modular Rubik action
  const cubeletsRef = useRef<THREE.Mesh[]>([]);
  // Uniform ref for liquid metal displacement shaders
  const portalUniformsRef = useRef<{ uTime: { value: number }; uHover: { value: number }[] }>({
    uTime: { value: 0 },
    uHover: [ { value: 0 }, { value: 0 }, { value: 0 } ]
  });

  // Track scroll position to update transitions
  const scrollObj = useRef({ progress: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    // --- 1. SETUP THREE.JS SCENE, CAMERA, & RENDERER ---
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.05);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // --- 2. LIGHTING CONFIG ---
    const ambientLight = new THREE.AmbientLight(0x11111d, 1.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xec4899, 3, 30);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    mainLightRef.current = pointLight1;

    const pointLight2 = new THREE.PointLight(0x3b82f6, 3, 30);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x8b5cf6, 4, 15);
    pointLight3.position.set(0, 0, 2);
    scene.add(pointLight3);

    // --- 3. ENTITY CREATION ---

    // ==========================================
    // MODULE 0: PRELOADER (HOLOGRAPHIC PARTICLES)
    // ==========================================
    const particleCount = 2500;
    const positions = new Float32Array(particleCount * 3);
    const targetPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const sphereRadius = 2.5;
    for (let i = 0; i < particleCount; i++) {
      // Form a spherical shell of noise
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      positions[i * 3] = sphereRadius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = sphereRadius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = sphereRadius * Math.cos(phi);

      // Final aggregated book target geometry (closed book shape)
      // Represent a closed book sitting vertically
      // width in [-1, 1], height in [-1.5, 1.5], depth in [-0.2, 0.2]
      const side = Math.random() < 0.5 ? -1 : 1;
      const pageType = Math.random();
      
      if (pageType < 0.25) {
        // Book Cover
        targetPositions[i * 3] = side * 1.05;
        targetPositions[i * 3 + 1] = (Math.random() * 2 - 1) * 1.55;
        targetPositions[i * 3 + 2] = (Math.random() * 2 - 1) * 0.15;
      } else {
        // Inner pages block
        targetPositions[i * 3] = (Math.random() * 2 - 1) * 1.0;
        targetPositions[i * 3 + 1] = (Math.random() * 2 - 1) * 1.5;
        targetPositions[i * 3 + 2] = (Math.random() * 2 - 1) * 0.1;
      }

      // Glowing pink-cyan futuristic hologram colors
      const r = 0.5 + Math.random() * 0.5;
      const g = 0.1 + Math.random() * 0.3;
      const b = 0.8 + Math.random() * 0.2;
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    const preloaderGeometry = new THREE.BufferGeometry();
    preloaderGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    preloaderGeometry.setAttribute("targetPosition", new THREE.BufferAttribute(targetPositions, 3));
    preloaderGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom glowing particle material with soft texture
    const pTexture = createCircleTexture();
    const preloaderMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      map: pTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const preloaderParticles = new THREE.Points(preloaderGeometry, preloaderMaterial);
    scene.add(preloaderParticles);
    preloaderParticlesRef.current = preloaderParticles;

    // Simulate Fake WebGL asset loading progression
    const loadTimeline = gsap.timeline({
      onUpdate: () => {
        const progress = Math.round(loadTimeline.progress() * 100);
        setProgressState((prev) => ({ ...prev, progress }));
      },
      onComplete: () => {
        setProgressState((prev) => ({ ...prev, loaded: true }));
      },
    });
    // Build procedural delay that aggregates particles
    loadTimeline.to({}, { duration: 2.2 });


    // ==========================================
    // MODULE 1: HERO SECTION (3D OPEN BOOK)
    // ==========================================
    const bookGroup = new THREE.Group();
    scene.add(bookGroup);
    bookGroupRef.current = bookGroup;
    bookGroup.position.set(0, 0, -10); // Start hidden far behind or forward

    // Create covers (left and right)
    const coverMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c0c16,
      roughness: 0.4,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.2,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      color: 0xf3f4f6,
      roughness: 0.8,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });

    // Right and Left covers angled like an open book
    const spineWidth = 0.08;
    const coverWidth = 2.4;
    const coverHeight = 3.2;

    const leftCover = new THREE.Mesh(new THREE.BoxGeometry(coverWidth, coverHeight, 0.06), coverMat);
    // Align pivot to book spine
    leftCover.position.set(-coverWidth / 2 - spineWidth / 2, 0, -0.05);
    leftCover.rotation.y = 0.12; // tilted slightly up towards camera
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(new THREE.BoxGeometry(coverWidth, coverHeight, 0.06), coverMat);
    rightCover.position.set(coverWidth / 2 + spineWidth / 2, 0, -0.05);
    rightCover.rotation.y = -0.12;
    bookGroup.add(rightCover);

    // Spine
    const spine = new THREE.Mesh(new THREE.BoxGeometry(spineWidth, coverHeight, 0.08), coverMat);
    spine.position.set(0, 0, -0.08);
    bookGroup.add(spine);

    // Add depth maps and avatars inside the left page using canvas texture
    const leftPageCanvas = document.createElement("canvas");
    leftPageCanvas.width = 512;
    leftPageCanvas.height = 512;
    const leftCtx = leftPageCanvas.getContext("2d");
    if (leftCtx) {
      // Draw procedural futuristic digital blueprint/portrait grid representing "Avatar"
      leftCtx.fillStyle = "#0c0c14";
      leftCtx.fillRect(0, 0, 512, 512);
      
      // Draw grids
      leftCtx.strokeStyle = "rgba(236, 72, 153, 0.3)";
      leftCtx.lineWidth = 1;
      for (let i = 0; i < 512; i += 32) {
        leftCtx.beginPath(); leftCtx.moveTo(i, 0); leftCtx.lineTo(i, 512); leftCtx.stroke();
        leftCtx.beginPath(); leftCtx.moveTo(0, i); leftCtx.lineTo(512, i); leftCtx.stroke();
      }
      
      // Draw glowing central orb
      const grad = leftCtx.createRadialGradient(256, 256, 20, 256, 256, 180);
      grad.addColorStop(0, "rgba(0, 240, 255, 0.8)");
      grad.addColorStop(0.5, "rgba(236, 72, 153, 0.5)");
      grad.addColorStop(1, "rgba(12, 12, 20, 0)");
      leftCtx.fillStyle = grad;
      leftCtx.beginPath(); leftCtx.arc(256, 256, 220, 0, Math.PI * 2); leftCtx.fill();

      // Draw vector lines resembling 3D avatar scan
      leftCtx.strokeStyle = "#ffffff";
      leftCtx.lineWidth = 3;
      leftCtx.shadowColor = "#ff007f";
      leftCtx.shadowBlur = 10;
      leftCtx.beginPath();
      leftCtx.arc(256, 240, 80, 0, Math.PI * 2); // Head scan circle
      leftCtx.stroke();

      leftCtx.beginPath();
      leftCtx.moveTo(256, 140);
      leftCtx.lineTo(256, 340);
      leftCtx.moveTo(156, 240);
      leftCtx.lineTo(356, 240);
      leftCtx.stroke();
    }
    const avatarTexture = new THREE.CanvasTexture(leftPageCanvas);
    const leftPageImgMat = new THREE.MeshPhysicalMaterial({
      map: avatarTexture,
      roughness: 0.5,
      metalness: 0.2,
      side: THREE.DoubleSide
    });

    // Create 4 sheets (pages) inside the book for dynamic mechanical flipping
    const pageW = 2.3;
    const pageH = 3.1;
    const pageSeg = 15; // Enable smooth bending deformation
    
    // Static base left and right pages
    const baseLeftPage = new THREE.Mesh(new THREE.PlaneGeometry(pageW, pageH, pageSeg, pageSeg), leftPageImgMat);
    baseLeftPage.position.set(-pageW / 2, 0, 0.01);
    baseLeftPage.rotation.y = 0.08;
    bookGroup.add(baseLeftPage);

    // Static right base page
    const rightPageCanvas = document.createElement("canvas");
    rightPageCanvas.width = 512;
    rightPageCanvas.height = 512;
    const rightCtx = rightPageCanvas.getContext("2d");
    if (rightCtx) {
      rightCtx.fillStyle = "#fcfdfd";
      rightCtx.fillRect(0, 0, 512, 512);
      // Gilded margins/typography grids
      rightCtx.strokeStyle = "rgba(40, 40, 50, 0.08)";
      rightCtx.lineWidth = 2;
      rightCtx.strokeRect(40, 40, 432, 432);
      // Elegant minimal tech code lines
      rightCtx.fillStyle = "rgba(30, 30, 40, 0.8)";
      rightCtx.font = "bold 26px Courier";
      rightCtx.fillText(">> R.T.H.T. ENGINE", 60, 100);
      rightCtx.fillStyle = "rgba(30, 30, 40, 0.5)";
      rightCtx.font = "italic 16px sans-serif";
      rightCtx.fillText("Digital Story & Transformation", 60, 130);
    }
    const rightTexture = new THREE.CanvasTexture(rightPageCanvas);
    const baseRightPageMat = new THREE.MeshStandardMaterial({
      map: rightTexture,
      roughness: 0.8,
      metalness: 0.1,
      side: THREE.DoubleSide
    });
    const baseRightPage = new THREE.Mesh(new THREE.PlaneGeometry(pageW, pageH, 2, 2), baseRightPageMat);
    baseRightPage.position.set(pageW / 2, 0, 0.01);
    baseRightPage.rotation.y = -0.08;
    bookGroup.add(baseRightPage);

    // Dynamic flipping sheets (2 active pages in between)
    for (let u = 0; u < 2; u++) {
      const g = new THREE.PlaneGeometry(pageW, pageH, pageSeg, pageSeg);
      // Pivot wrapping: to rotate a plane around its left vertical edge instead of center,
      // offsets vertices to the right by half-width.
      g.translate(pageW / 2, 0, 0);

      const pageMesh = new THREE.Mesh(g, pageMat);
      // Place sheet at center spine
      pageMesh.position.set(0, 0, 0.02 + u * 0.01);
      pageMesh.rotation.y = 0; // Starts lying closed on the right side
      bookGroup.add(pageMesh);
      bookPagesRef.current.push(pageMesh);
    }


    // ==========================================
    // MODULE 2: ABOUT / SKILLS (GLASSMORPHIC CUBE)
    // ==========================================
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);
    cubeGroupRef.current = cubeGroup;
    cubeGroup.position.set(0, 0, -20); // starts hidden

    // Build Rubik-style modular pieces 3x3x3
    const cubeletSize = 0.85;
    const spacing = 0.95;

    // Class physical glass material
    const glassMatColors = [
      0xec4899, // Pink
      0x3b82f6, // Blue
      0x8b5cf6, // Violet
      0x10b981, // Teal
      0xf59e0b, // Gold
    ];

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          // Skip inner core cube for real hollow look
          if (x === 0 && y === 0 && z === 0) continue;

          // Select physical glass tint according to modular coordinates
          const colIndex = Math.abs(x + y + z + 3) % glassMatColors.length;
          const blockColor = glassMatColors[colIndex];

          const innerMat = new THREE.MeshPhysicalMaterial({
            color: blockColor,
            roughness: 0.1,
            metalness: 0.1,
            transparent: true,
            transmission: 0.82,
            opacity: 0.9,
            thickness: 0.5,
            clearcoat: 1.0,
            ior: 1.5,
            side: THREE.DoubleSide
          });

          const geom = new THREE.BoxGeometry(cubeletSize, cubeletSize, cubeletSize);
          const mesh = new THREE.Mesh(geom, innerMat);
          mesh.position.set(x * spacing, y * spacing, z * spacing);
          
          // Attach physical coordinate tags to trigger selective rotations
          mesh.userData = { gridX: x, gridY: y, gridZ: z, initialPos: mesh.position.clone() };

          // Add glowing outline edge for sleek space-hologram look
          const edgeGeo = new THREE.EdgesGeometry(geom);
          const edgeMat = new THREE.LineBasicMaterial({
            color: blockColor,
            linewidth: 2,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
          });
          const wireframe = new THREE.LineSegments(edgeGeo, edgeMat);
          mesh.add(wireframe);

          cubeGroup.add(mesh);
          cubeletsRef.current.push(mesh);
        }
      }
    }


    // ==========================================
    // MODULE 3: PORTFOLIO (LIQUID METAL PORTALS)
    // ==========================================
    const portalsGroup = new THREE.Group();
    scene.add(portalsGroup);
    portalsGroupRef.current = portalsGroup;
    portalsGroup.position.set(0, 0, -30); // Hidden deeply

    // Oval-Displacement Liquid Portal Shader setup
    const fluidVertexShader = `
      varying vec2 vUv;
      varying vec3 vNormal;
      uniform float uTime;
      uniform float uHoverIndex; // 1.0 if this specific portal hovered
      
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        
        // Procedural vertex displacement mimicking rippling molten metal
        vec3 pos = position;
        float wave = sin(pos.y * 3.0 + uTime * 2.0) * 0.15;
        wave += cos(pos.x * 3.0 - uTime * 1.5) * 0.15;
        
        // Increase wave turbulence slightly when not hovered (molten activity), settle when active
        float intensity = mix(0.12, 0.03, uHoverIndex);
        pos.z += wave * intensity;
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const createLiquidShader = (meshIdx: number) => {
      return new THREE.ShaderMaterial({
        vertexShader: fluidVertexShader,
        fragmentShader: `
          varying vec2 vUv;
          varying vec3 vNormal;
          uniform float uTime;
          uniform float uHoverIndex;
          
          // Classic 2D sinoid displacement noise helper
          float pattern(vec2 p) {
            return sin(p.x * 8.0 + uTime * 1.8) * cos(p.y * 8.0 - uTime * 1.2);
          }
          
          void main() {
            vec2 uv = vUv;
            float pulse = pattern(uv * 1.5);
            
            // Fresnel edge outline
            float edge = 1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0));
            float ring = smoothstep(0.49, 0.38, distance(uv, vec2(0.5)));
            
            // Gleaming silver mercury tones flowing internally
            vec3 baseChrome = vec3(0.85, 0.88, 0.94);
            vec3 darkRefractions = vec3(0.04, 0.06, 0.12);
            vec3 magentaHighlight = vec3(0.93, 0.16, 0.58) * uHoverIndex; // Glows pink when hovered!
            vec3 cyanHighlight = vec3(0.06, 0.82, 0.98) * (1.0 - uHoverIndex); // Glows cyan naturally!
            
            vec3 liquidColor = mix(baseChrome, darkRefractions, pulse * 0.4 + 0.4);
            liquidColor += (magentaHighlight + cyanHighlight) * 0.45;
            
            // Draw stunning glassy fresnel borders
            liquidColor += vec3(0.8, 0.9, 1.0) * pow(edge, 4.0) * 0.6;
            
            gl_FragColor = vec4(liquidColor, ring);
          }
        `,
        uniforms: {
          uTime: portalUniformsRef.current.uTime,
          uHoverIndex: portalUniformsRef.current.uHover[meshIdx]
        },
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
    };

    // Create 3 vertical portals
    const portalWidth = 2.0;
    const portalHeight = 4.0;
    const portalSpacing = 3.2;

    for (let p = 0; p < 3; p++) {
      const geo = new THREE.PlaneGeometry(portalWidth, portalHeight, 32, 64);
      const mat = createLiquidShader(p);
      const mesh = new THREE.Mesh(geo, mat);

      // Positioning side by side across columns
      mesh.position.set((p - 1) * portalSpacing, 0, 0);
      mesh.userData = { index: p, basePosition: mesh.position.clone() };

      // Outer neon structural frames
      const frameGeo = new THREE.RingGeometry(portalWidth * 0.48, portalWidth * 0.51, 64);
      const frameMat = new THREE.MeshBasicMaterial({
        color: p === 0 ? 0xff007f : p === 1 ? 0x8b5cf6 : 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.scale.set(1.05, 2.02, 1);
      frameMesh.position.set(0, 0, 0.02);
      mesh.add(frameMesh);

      portalsGroup.add(mesh);
    }


    // ==========================================
    // MODULE 4: CONTACT (KINETIC GRAVITY FIELD)
    // ==========================================
    const gravityCount = 1800;
    const gravPos = new Float32Array(gravityCount * 3);
    const gravVel = new Float32Array(gravityCount * 3);
    const gravCol = new Float32Array(gravityCount * 3);

    // Scatter particles initially in a grid layout
    const cols = 45;
    const rows = 40;
    const gridSpacingX = 0.5;
    const gridSpacingY = 0.4;
    
    let k = 0;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (k >= gravityCount) break;
        // Position centering
        const xPos = (c - cols / 2) * gridSpacingX + (Math.random() - 0.5) * 0.15;
        const yPos = (r - rows / 2) * gridSpacingY + (Math.random() - 0.5) * 0.15;
        
        gravPos[k * 3] = xPos;
        gravPos[k * 3 + 1] = yPos;
        gravPos[k * 3 + 2] = -5.0 + (Math.random() - 0.5); // Placed slightly behind form

        // Velocities
        gravVel[k * 3] = 0;
        gravVel[k * 3 + 1] = 0;
        gravVel[k * 3 + 2] = 0;

        // Modern cosmic color scheme (violet/magenta dots)
        const isCenter = Math.sin(c * 0.08) * Math.sin(r * 0.08) > 0.4;
        gravCol[k * 3] = isCenter ? 1.0 : 0.3;
        gravCol[k * 3 + 1] = isCenter ? 0.35 : 0.4;
        gravCol[k * 3 + 2] = isCenter ? 0.94 : 0.75;
        k++;
      }
    }

    const gravityGeometry = new THREE.BufferGeometry();
    gravityGeometry.setAttribute("position", new THREE.BufferAttribute(gravPos, 3));
    gravityGeometry.setAttribute("velocity", new THREE.BufferAttribute(gravVel, 3));
    gravityGeometry.setAttribute("color", new THREE.BufferAttribute(gravCol, 3));

    const gravityMaterial = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      map: pTexture,
      transparent: true,
      opacity: 0.0, // starts invisible, fades in during Contact scroll
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const gravityParticles = new THREE.Points(gravityGeometry, gravityMaterial);
    scene.add(gravityParticles);
    gravityParticlesRef.current = gravityParticles;




    // --- 4. CINEMATIC GSAP SCROLL SCENARIOS ---
    
    // Manage section transitions via a single clean timeline that drives ScrollTrigger
    // The timeline orchestrates position offset variables which are applied dynamically in rendering loop
    const masterScrollTL = gsap.timeline({
      scrollTrigger: {
        trigger: "#app-scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2, // buttery smooth scroll dampening
        onUpdate: (self) => {
          scrollObj.current.progress = self.progress;
        },
      }
    });

    // Let's configure the scroll transitions sequence (0 to 1 scaling overall page)
    
    // STEP 1: Aggregated closed Book enters from void, lands, pivots open
    masterScrollTL
      // 1. Enter book
      .to(bookGroup.position, { z: 4.8, x: 0, duration: 1.5, ease: "sine.inOut" })
      // rotate book cover to lay flat in front of camera
      .to(bookGroup.rotation, { x: 0.2, y: 0.0, z: -0.05, duration: 1.5, ease: "sine.inOut" }, "<")
      
      // Page Flipping motion (Middle page flips from 0 rotation to plane angles)
      // Section 1 scroll progress range handles the leaf curl animation
      .to(bookPagesRef.current[0].rotation, { y: -3.02, duration: 2.0, ease: "power2.inOut" })
      .to(bookPagesRef.current[1].rotation, { y: -2.96, duration: 2.0, ease: "power2.inOut" }, "<0.4")
      
      // STEP 2: Scroll into ABOUT section -> Book dissolves, Rubik glass Cube appears
      .to(bookGroup.position, { z: -10, y: 4, opacity: 0, duration: 1.5, ease: "power1.in" })
      .to(preloaderMaterial, { size: 0.15, opacity: 0.9, duration: 1.5 }, "<") // burst swirling particles
      
      // Glass cube rises in center stage
      .to(cubeGroup.position, { z: 3.5, y: -0.2, duration: 2.0, ease: "back.out(1.2)" }, ">-0.5")
      .to(cubeGroup.rotation, { x: 0.6, y: -0.8, z: 0.3, duration: 3.0 }, "<")
      
      // STEP 3: Scroll to PROJECTS section -> Cube flies out, Portals materialize
      .to(cubeGroup.position, { z: -12, y: -5, duration: 1.8, ease: "power2.in" })
      
      // Transition portals forward
      .to(portalsGroup.position, { z: 1.8, y: 0, duration: 2.0, ease: "circ.out" }, ">-0.4")
      
      // STEP 4: Scroll into CONTACT section -> Portals descend, Gravity particles grid activates
      .to(portalsGroup.position, { z: -8, y: -8, duration: 1.8, ease: "power1.in" }, ">")
      .to(gravityMaterial, { opacity: 0.75, duration: 1.5 }, "<0.2")
      .to(gravityParticles.position, { z: 5.5, duration: 2.0, ease: "sine.inOut" }, "<");




    // --- 5. REAL-TIME RENDER WATCHER LOOP (60FPS) ---
    let frameTime = 0;
    let isMounted = true;

    const tick = () => {
      if (!isMounted) return;

      frameTime += 0.015;

      // Update liquid shaders time uniform
      portalUniformsRef.current.uTime.value = frameTime;

      // Handle hover reactive logic for liquid portals
      for (let p = 0; p < 3; p++) {
        const targetVal = activeProjectHover === `proj_${p}` ? 1.0 : 0.0;
        portalUniformsRef.current.uHover[p].value += (targetVal - portalUniformsRef.current.uHover[p].value) * 0.15;
      }

      // Parallax mouse follow for the glass cubelets & active section entities
      const mouseParallaxX = mouseX * 0.5;
      const mouseParallaxY = mouseY * 0.5;
      
      if (cubeGroupRef.current) {
        // Continuous gentle rotation + mouse tilt
        cubeGroupRef.current.rotation.y += 0.008;
        cubeGroupRef.current.rotation.x += 0.003;
        cubeGroupRef.current.position.x += (mouseParallaxX - cubeGroupRef.current.position.x) * 0.1;
        cubeGroupRef.current.position.y += (mouseParallaxY - 0.2 - cubeGroupRef.current.position.y) * 0.1;
      }

      // Reactive rotation highlight for About Categories
      if (activeCategory === "3d") {
        cubeletsRef.current.forEach((mesh) => {
          if (mesh.userData.gridX === 1) {
            mesh.position.x += (mesh.userData.initialPos.x + 0.55 - mesh.position.x) * 0.15;
          }
        });
      } else if (activeCategory === "fe") {
        cubeletsRef.current.forEach((mesh) => {
          if (mesh.userData.gridY === 1) {
            mesh.position.y += (mesh.userData.initialPos.y + 0.55 - mesh.position.y) * 0.15;
          }
        });
      } else if (activeCategory === "design") {
        cubeletsRef.current.forEach((mesh) => {
          if (mesh.userData.gridZ === 1) {
            mesh.position.z += (mesh.userData.initialPos.z + 0.55 - mesh.position.z) * 0.15;
          }
        });
      } else {
        // Return mesh pieces back smoothly to base locations
        cubeletsRef.current.forEach((mesh) => {
          mesh.position.x += (mesh.userData.initialPos.x - mesh.position.x) * 0.1;
          mesh.position.y += (mesh.userData.initialPos.y - mesh.position.y) * 0.1;
          mesh.position.z += (mesh.userData.initialPos.z - mesh.position.z) * 0.1;
        });
      }

      // Apply dynamic curves to bending pages as they turn
      // Vertices are elevated inside Z plane based on sine of rotation progress to simulate page curl
      bookPagesRef.current.forEach((pageMesh, index) => {
        const rotY = pageMesh.rotation.y;
        // Rotation is between 0 (right) and -Math.PI (left)
        const scaleVal = -rotY / Math.PI; // 0 to 1
        if (scaleVal > 0.01 && scaleVal < 0.99) {
          const bend = Math.sin(scaleVal * Math.PI) * 0.65; // curve amount
          const posAttr = pageMesh.geometry.attributes.position as THREE.BufferAttribute;
          
          for (let i = 0; i < posAttr.count; i++) {
            const vx = posAttr.getX(i);
            // Height deformation
            const factor = vx / pageW; // 0 to 1 along page length
            const curveZ = bend * Math.sin(factor * Math.PI);
            posAttr.setZ(i, curveZ);
          }
          posAttr.needsUpdate = true;
        } else {
          // Flatten page on complete flip
          const posAttr = pageMesh.geometry.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < posAttr.count; i++) {
            posAttr.setZ(i, 0.0);
          }
          posAttr.needsUpdate = true;
        }
      });

      // ===================================
      // PRELOADER PARTICLES FLOW PHYSICS
      // ===================================
      if (preloaderParticlesRef.current && progressState.active) {
        const geom = preloaderParticlesRef.current.geometry;
        const posAttr = geom.attributes.position as THREE.BufferAttribute;
        const targetAttr = geom.attributes.targetPosition as THREE.BufferAttribute;
        
        const progRatio = progressState.progress / 100; // 0.0 to 1.0

        for (let i = 0; i < posAttr.count; i++) {
          let px = posAttr.getX(i);
          let py = posAttr.getY(i);
          let pz = posAttr.getZ(i);

          const tx = targetAttr.getX(i);
          const ty = targetAttr.getY(i);
          const tz = targetAttr.getZ(i);

          if (!progressState.loaded) {
            // Noise orbit around sphere shell
            const speed = 0.5 + (i % 10) * 0.2;
            const displacement = Math.sin(frameTime * speed + i) * 0.02 * (1.0 - progRatio);
            
            px += displacement + (tx - px) * (progRatio * 0.04);
            py += displacement + (ty - py) * (progRatio * 0.04);
            pz += displacement + (tz - pz) * (progRatio * 0.04);
          } else {
            // Once loaded, snap particles neatly to targets
            px += (tx - px) * 0.15;
            py += (ty - py) * 0.15;
            pz += (tz - pz) * 0.15;
          }

          posAttr.setXYZ(i, px, py, pz);
        }
        posAttr.needsUpdate = true;

        // Spiral rotating orbit
        preloaderParticlesRef.current.rotation.y += 0.005 * (1.0 - progRatio);
      }

      // ===================================
      // KINETIC GRAVITY WELL PARTICLES PHYSICS
      // ===================================
      // Calculate pulling towards user mouse coordinates
      if (gravityParticlesRef.current && scrollObj.current.progress > 0.72) {
        const geom = gravityParticlesRef.current.geometry;
        const posAttr = geom.attributes.position as THREE.BufferAttribute;
        const velAttr = geom.attributes.velocity as THREE.BufferAttribute;

        // Target coordinates translated from mouse projection in 3D Space
        // Centered behind our contact card (at z = -3.0 approx)
        const targetX = mouseX * 7.5;
        const targetY = mouseY * 5.0;
        const targetZ = 3.5;

        for (let i = 0; i < posAttr.count; i++) {
          let px = posAttr.getX(i);
          let py = posAttr.getY(i);
          let pz = posAttr.getZ(i);

          let vx = velAttr.getX(i);
          let vy = velAttr.getY(i);
          let vz = velAttr.getZ(i);

          // Newtonian Gravity Core Calculation: force = G / r^2
          const dx = targetX - px;
          const dy = targetY - py;
          const dz = targetZ - pz;
          const distanceSq = dx * dx + dy * dy + dz * dz;
          const distance = Math.sqrt(distanceSq);

          // Attractor core
          if (distance > 0.1) {
            const pullStrength = 0.015 / (distanceSq + 0.8);
            vx += dx * pullStrength;
            vy += dy * pullStrength;
            vz += dz * pullStrength;
          }

          // Return force to hold elements around original grid coordinates
          // Calculate grid column original row coordinate layout
          const originalCol = Math.floor(i / rows);
          const originalRow = i % rows;
          const originalX = (originalCol - cols / 2) * gridSpacingX;
          const originalY = (originalRow - rows / 2) * gridSpacingY;
          const originalZ = 5.5;

          const hx = originalX - px;
          const hy = originalY - py;
          const hz = originalZ - pz;

          // Elastic return string to keep layout structural
          vx += hx * 0.0015;
          vy += hy * 0.0015;
          vz += hz * 0.0015;

          // Drag coefficient
          vx *= 0.94;
          vy *= 0.94;
          vz *= 0.94;

          // Bound velocity limits
          const speed = Math.sqrt(vx*vx + vy*vy + vz*vz);
          if (speed > 0.25) {
            vx = (vx / speed) * 0.25;
            vy = (vy / speed) * 0.25;
            vz = (vz / speed) * 0.25;
          }

          // Apply displacement
          px += vx;
          py += vy;
          pz += vz;

          posAttr.setXYZ(i, px, py, pz);
          velAttr.setXYZ(i, vx, vy, vz);
        }
        posAttr.needsUpdate = true;
      }

      // Slowly pulse page backlighting for extra cinematic glowing
      if (mainLightRef.current) {
        mainLightRef.current.position.x = 4 + Math.sin(frameTime) * 3;
        mainLightRef.current.position.y = 4 + Math.cos(frameTime * 1.5) * 3;
      }

      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };

    tick();

    // --- 6. RESIZE OBSERVER ON THE CANVAS CONTAINER ---
    const handleResize = () => {
      if (!isMounted || !mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }
      rendererRef.current?.dispose();
    };
  }, [progressState.loaded, progressState.active]);

  // Handle sudden preloader hide click triggers
  useEffect(() => {
    if (!progressState.active && preloaderParticlesRef.current && sceneRef.current) {
      // Fade out and remove preloader particles smoothly
      gsap.to(preloaderParticlesRef.current.scale, {
        x: 0.01,
        y: 0.01,
        z: 0.01,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          if (preloaderParticlesRef.current && sceneRef.current) {
            sceneRef.current.remove(preloaderParticlesRef.current);
          }
        },
      });
    }
  }, [progressState.active]);

  return <div ref={mountRef} className="w-full h-full" id="three-webgl-canvas" />;
}

// Generate procedurally a soft alpha circular particle texture
function createCircleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
    grad.addColorStop(0.6, "rgba(255, 255, 255, 0.15)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
