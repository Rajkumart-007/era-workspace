"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type LightingPreset = "daylight" | "presentation" | "evening";
export type CameraPreset = "overview" | "screen" | "table" | "ceiling";

interface MeetingHall360SceneProps {
  lightingPreset: LightingPreset;
  cameraPreset: CameraPreset;
  resetSignal: number;
  onReady: () => void;
}

const CAMERA_TARGETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [3.5, 1.85, 4.95], target: [-0.25, 1.15, -1.2] },
  screen: { pos: [0, 1.55, 1.8], target: [0, 1.85, -6.8] },
  table: { pos: [2.6, 1.45, 1.6], target: [0, 0.85, -0.4] },
  ceiling: { pos: [2.4, 1.2, 3.2], target: [0, 3.2, -1.0] },
};

function createPptScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FAF8F3";
    ctx.fillRect(0, 0, 1280, 720);

    // Top accent bar
    ctx.fillStyle = "#171717";
    ctx.fillRect(0, 0, 1280, 88);
    ctx.fillStyle = "#B99A5B";
    ctx.fillRect(0, 88, 1280, 5);

    ctx.fillStyle = "#FAF8F3";
    ctx.font = "600 28px sans-serif";
    ctx.fillText("ERA WORKSPACE  |  EXECUTIVE BOARDROOM", 56, 54);

    ctx.fillStyle = "#171717";
    ctx.font = "700 44px sans-serif";
    ctx.fillText("Q4 Strategic Growth & Workspace Operations", 56, 175);

    ctx.fillStyle = "#B99A5B";
    ctx.fillRect(56, 198, 120, 4);

    // Left bullet points
    ctx.fillStyle = "#333333";
    ctx.font = "500 24px sans-serif";
    const bullets = [
      "•  20-Seat Acoustic Boardroom & Hybrid AV Integration",
      "•  Dual-Redundant Fiber & Dedicated Wireless Casting",
      "•  Private Executive Reception & Concierge Support",
      "•  Flexible Hourly & Full-Day Corporate Reservations",
    ];
    bullets.forEach((b, i) => {
      ctx.fillText(b, 56, 275 + i * 58);
    });

    // Right architectural bar chart card
    ctx.fillStyle = "#EFE9DC";
    ctx.fillRect(740, 225, 480, 410);
    ctx.strokeStyle = "#D4CBB8";
    ctx.lineWidth = 2;
    ctx.strokeRect(740, 225, 480, 410);

    ctx.fillStyle = "#171717";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("Quarterly Team Utilization", 776, 274);

    const bars = [140, 195, 235, 285];
    const labels = ["Q1", "Q2", "Q3", "Q4"];
    bars.forEach((h, i) => {
      const bx = 790 + i * 96;
      const by = 560 - h;
      ctx.fillStyle = i === 3 ? "#B99A5B" : "#171717";
      ctx.fillRect(bx, by, 54, h);
      ctx.fillStyle = "#524F49";
      ctx.font = "600 18px sans-serif";
      ctx.fillText(labels[i], bx + 14, 594);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarbleFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#EDE6D8";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(185, 154, 91, 0.14)";
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createExecutiveChair(): THREE.Group {
  const chair = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x222222,
    roughness: 0.35,
    metalness: 0.7,
  });
  const upholstery = new THREE.MeshStandardMaterial({
    color: 0x1e1e1e,
    roughness: 0.72,
    metalness: 0.08,
  });

  // 5-star base
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.028, 0.28),
      darkMetal
    );
    leg.position.set(
      Math.sin(angle) * 0.14,
      0.04,
      Math.cos(angle) * 0.14
    );
    leg.rotation.y = angle;
    chair.add(leg);
  }

  // Stem
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.032, 0.36, 12),
    darkMetal
  );
  stem.position.y = 0.23;
  chair.add(stem);

  // Seat cushion
  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.07, 0.46),
    upholstery
  );
  seat.position.y = 0.44;
  seat.castShadow = true;
  chair.add(seat);

  // Backrest
  const back = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.56, 0.06),
    upholstery
  );
  back.position.set(0, 0.74, -0.21);
  back.rotation.x = -0.08;
  back.castShadow = true;
  chair.add(back);

  // Headrest
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.14, 0.055),
    upholstery
  );
  head.position.set(0, 1.09, -0.235);
  chair.add(head);

  // Armrests
  [-0.25, 0.25].forEach((ax) => {
    const armPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.18, 0.04),
      darkMetal
    );
    armPost.position.set(ax, 0.54, -0.02);
    chair.add(armPost);

    const armPad = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.025, 0.26),
      upholstery
    );
    armPad.position.set(ax, 0.63, 0.02);
    chair.add(armPad);
  });

  return chair;
}

function createMicrophone(): THREE.Group {
  const mic = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x171717,
    roughness: 0.4,
    metalness: 0.6,
  });
  const goldLedMat = new THREE.MeshStandardMaterial({
    color: 0xb99a5b,
    emissive: 0xb99a5b,
    emissiveIntensity: 0.85,
  });

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.065, 0.025, 16),
    baseMat
  );
  base.position.y = 0.012;
  mic.add(base);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.038, 0.004, 8, 16),
    goldLedMat
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.026;
  mic.add(ring);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.008, 0.24, 8),
    baseMat
  );
  stem.position.set(0, 0.14, 0.02);
  stem.rotation.x = 0.22;
  mic.add(stem);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 12, 12),
    baseMat
  );
  head.position.set(0, 0.26, 0.05);
  mic.add(head);

  return mic;
}

function createAcUnit(): THREE.Group {
  const ac = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf7f6f2,
    roughness: 0.3,
    metalness: 0.05,
  });
  const ventMat = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.6,
  });
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0xb99a5b,
    emissive: 0xb99a5b,
    emissiveIntensity: 0.9,
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.34, 0.26), bodyMat);
  ac.add(body);

  const vent = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.04), ventMat);
  vent.position.set(0, -0.1, 0.125);
  ac.add(vent);

  const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.015, 0.01), ledMat);
  led.position.set(0.55, 0.06, 0.132);
  ac.add(led);

  return ac;
}

export default function MeetingHall360Scene({
  lightingPreset,
  cameraPreset,
  resetSignal,
  onReady,
}: MeetingHall360SceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lightsRef = useRef<{
    ambient: THREE.AmbientLight;
    main1: THREE.PointLight;
    main2: THREE.PointLight;
    main3: THREE.PointLight;
    windowLight: THREE.DirectionalLight;
    ceilingEmissives: THREE.MeshStandardMaterial[];
  } | null>(null);
  const cameraCtrlRef = useRef<{
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2ece0);

    const camera = new THREE.PerspectiveCamera(
      58,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60
    );
    camera.position.set(...CAMERA_TARGETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_TARGETS.overview.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 0.8;
    controls.maxDistance = 6.4;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI - 0.2;
    controls.update();

    cameraCtrlRef.current = { camera, controls };

    // Room dimensions: 9.6m wide (X: -4.8..4.8), 14m long (Z: -7..7), 3.8m high (Y: 0..3.8)
    const floorTex = createMarbleFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.35,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 14), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Acoustic Rug under conference table
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.015, 10.8),
      new THREE.MeshStandardMaterial({ color: 0x2c2926, roughness: 0.92 })
    );
    rug.position.set(0, 0.008, 0);
    rug.receiveShadow = true;
    scene.add(rug);

    // Ceiling
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xfaf6ee,
      roughness: 0.7,
    });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 14), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 3.8;
    scene.add(ceiling);

    // Walls
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xf2ece0,
      roughness: 0.8,
    });
    const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 3.8), wallMat);
    frontWall.position.set(0, 1.9, -7);
    scene.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 3.8), wallMat);
    backWall.rotation.y = Math.PI;
    backWall.position.set(0, 1.9, 7);
    scene.add(backWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.8), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(4.8, 1.9, 0);
    scene.add(rightWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.8), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-4.8, 1.9, 0);
    scene.add(leftWall);

    // Architectural Walnut Wood Slats on Front & Right Walls
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x3b2d22,
      roughness: 0.55,
    });
    for (let x = -4.4; x <= -2.9; x += 0.18) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.6, 0.05), walnutMat);
      slat.position.set(x, 1.85, -6.96);
      scene.add(slat);
    }
    for (let x = 2.9; x <= 4.4; x += 0.18) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.6, 0.05), walnutMat);
      slat.position.set(x, 1.85, -6.96);
      scene.add(slat);
    }

    // Large Glass Windows along Left Wall (X = -4.76)
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfdf9f0,
      emissive: 0xfff5e4,
      emissiveIntensity: 0.55,
      roughness: 0.15,
    });
    const mullionMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d1d,
      roughness: 0.35,
      metalness: 0.6,
    });
    const windowGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(10.8, 2.75),
      windowGlowMat
    );
    windowGlass.rotation.y = Math.PI / 2;
    windowGlass.position.set(-4.77, 1.8, -0.4);
    scene.add(windowGlass);

    for (let z = -5.8; z <= 5.0; z += 1.8) {
      const mullion = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 2.8, 0.06),
        mullionMat
      );
      mullion.position.set(-4.74, 1.8, z);
      scene.add(mullion);
    }

    // Double Glass Entrance Doors on Right Wall (X = 4.76, Z = 4.2)
    const doorFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.55, 2.1),
      mullionMat
    );
    doorFrame.position.set(4.76, 1.275, 4.2);
    scene.add(doorFrame);

    const doorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 2.42, 1.96),
      new THREE.MeshStandardMaterial({
        color: 0xdce3e6,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.65,
      })
    );
    doorGlass.position.set(4.74, 1.25, 4.2);
    scene.add(doorGlass);

    // Door handles
    [3.95, 4.45].forEach((dz) => {
      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.55, 10),
        new THREE.MeshStandardMaterial({ color: 0xb99a5b, metalness: 0.8, roughness: 0.25 })
      );
      handle.position.set(4.68, 1.15, dz);
      scene.add(handle);
    });

    // Large PPT Presentation Screen on Front Wall (Z = -6.9)
    const screenFrame = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 2.55, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.4 })
    );
    screenFrame.position.set(0, 1.95, -6.92);
    scene.add(screenFrame);

    const pptTexture = createPptScreenTexture();
    const screenDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(4.32, 2.38),
      new THREE.MeshStandardMaterial({
        map: pptTexture,
        emissive: 0xffffff,
        emissiveMap: pptTexture,
        emissiveIntensity: 0.42,
        roughness: 0.25,
      })
    );
    screenDisplay.position.set(0, 1.95, -6.87);
    scene.add(screenDisplay);

    // ONE Large Executive Conference Table (8.8m x 2.4m)
    const tableTopMat = new THREE.MeshStandardMaterial({
      color: 0x4b382a,
      roughness: 0.38,
      metalness: 0.08,
    });
    const tableTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.08, 8.8),
      tableTopMat
    );
    tableTop.position.set(0, 0.76, 0);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    scene.add(tableTop);

    // Central cable/power spine on table
    const tableSpine = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.015, 7.6),
      new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: 0.5 })
    );
    tableSpine.position.set(0, 0.805, 0);
    scene.add(tableSpine);

    // Table Pedestals
    [-2.8, 0, 2.8].forEach((pz) => {
      const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.72, 0.42),
        new THREE.MeshStandardMaterial({ color: 0x201e1c, roughness: 0.6 })
      );
      pedestal.position.set(0, 0.36, pz);
      pedestal.castShadow = true;
      scene.add(pedestal);
    });

    // EXACTLY 20 Executive Chairs around the ONE conference table:
    // 9 left + 9 right + 1 head + 1 foot = 20 chairs
    for (let i = 0; i < 9; i++) {
      const zPos = -3.6 + i * 0.9;
      const leftChair = createExecutiveChair();
      leftChair.position.set(-1.55, 0, zPos);
      leftChair.rotation.y = Math.PI / 2;
      scene.add(leftChair);

      const rightChair = createExecutiveChair();
      rightChair.position.set(1.55, 0, zPos);
      rightChair.rotation.y = -Math.PI / 2;
      scene.add(rightChair);
    }

    const headChair = createExecutiveChair();
    headChair.position.set(0, 0, 4.85);
    headChair.rotation.y = Math.PI;
    scene.add(headChair);

    const footChair = createExecutiveChair();
    footChair.position.set(0, 0, -4.85);
    footChair.rotation.y = 0;
    scene.add(footChair);

    // 10 Table Microphones along central spine + presentation laptop
    [-3.2, -1.6, 0, 1.6, 3.2].forEach((mz) => {
      const micL = createMicrophone();
      micL.position.set(-0.22, 0.8, mz);
      micL.rotation.y = -Math.PI / 2;
      scene.add(micL);

      const micR = createMicrophone();
      micR.position.set(0.22, 0.8, mz);
      micR.rotation.y = Math.PI / 2;
      scene.add(micR);
    });

    // Presentation Laptop at head of table
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.015, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xc8c8c8, metalness: 0.7, roughness: 0.3 })
    );
    laptopBase.position.set(0, 0.81, 3.95);
    scene.add(laptopBase);

    const laptopScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.23, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.3 })
    );
    laptopScreen.position.set(0, 0.92, 3.83);
    laptopScreen.rotation.x = -0.25;
    scene.add(laptopScreen);

    // 2 Clearly Visible AC Units mounted high on Right & Back walls
    const ac1 = createAcUnit();
    ac1.position.set(4.65, 3.3, -2.5);
    ac1.rotation.y = -Math.PI / 2;
    scene.add(ac1);

    const ac2 = createAcUnit();
    ac2.position.set(-1.8, 3.3, 6.85);
    ac2.rotation.y = Math.PI;
    scene.add(ac2);

    // 6 Architectural Linear Ceiling Lights
    const ceilingEmissives: THREE.MeshStandardMaterial[] = [];
    [-3.5, 0, 3.5].forEach((lz) => {
      [-1.4, 1.4].forEach((lx) => {
        const fixtureMat = new THREE.MeshStandardMaterial({
          color: 0xfff8ea,
          emissive: 0xffe9c2,
          emissiveIntensity: 1.15,
        });
        ceilingEmissives.push(fixtureMat);
        const lightBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.06, 2.2),
          fixtureMat
        );
        lightBar.position.set(lx, 3.74, lz);
        scene.add(lightBar);
      });
    });

    // Lighting
    const ambient = new THREE.AmbientLight(0xfff7ea, 0.95);
    scene.add(ambient);

    const windowLight = new THREE.DirectionalLight(0xfffaf0, 1.25);
    windowLight.position.set(-6, 4.5, -1);
    windowLight.castShadow = true;
    windowLight.shadow.mapSize.set(1024, 1024);
    scene.add(windowLight);

    const main1 = new THREE.PointLight(0xfff1d6, 16, 14, 1.6);
    main1.position.set(0, 3.4, -3.2);
    scene.add(main1);

    const main2 = new THREE.PointLight(0xfff1d6, 16, 14, 1.6);
    main2.position.set(0, 3.4, 0.4);
    scene.add(main2);

    const main3 = new THREE.PointLight(0xfff1d6, 14, 14, 1.6);
    main3.position.set(0, 3.4, 3.8);
    scene.add(main3);

    lightsRef.current = {
      ambient,
      main1,
      main2,
      main3,
      windowLight,
      ceilingEmissives,
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    onReady();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      pptTexture.dispose();
      floorTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  // Lighting preset updates
  useEffect(() => {
    const lights = lightsRef.current;
    if (!lights) return;

    if (lightingPreset === "daylight") {
      lights.ambient.intensity = 0.95;
      lights.windowLight.intensity = 1.3;
      lights.main1.intensity = 15;
      lights.main2.intensity = 15;
      lights.main3.intensity = 14;
      lights.ceilingEmissives.forEach((m) => (m.emissiveIntensity = 1.1));
    } else if (lightingPreset === "presentation") {
      lights.ambient.intensity = 0.48;
      lights.windowLight.intensity = 0.45;
      lights.main1.intensity = 6;
      lights.main2.intensity = 9;
      lights.main3.intensity = 9;
      lights.ceilingEmissives.forEach((m) => (m.emissiveIntensity = 0.45));
    } else {
      lights.ambient.intensity = 0.72;
      lights.windowLight.intensity = 0.35;
      lights.main1.intensity = 18;
      lights.main2.intensity = 18;
      lights.main3.intensity = 16;
      lights.ceilingEmissives.forEach((m) => (m.emissiveIntensity = 1.35));
    }
  }, [lightingPreset]);

  // Camera preset / reset updates
  useEffect(() => {
    const ctrl = cameraCtrlRef.current;
    if (!ctrl) return;
    const preset = CAMERA_TARGETS[cameraPreset];
    ctrl.camera.position.set(...preset.pos);
    ctrl.controls.target.set(...preset.target);
    ctrl.controls.update();
  }, [cameraPreset, resetSignal]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
      aria-label="Interactive 3D Meeting Hall 360 degree view"
    />
  );
}
