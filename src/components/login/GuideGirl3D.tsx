import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { createCharacterTextures } from './characterTextures';
import { buildGuideGirl } from './buildGuideGirl';

const FALLBACK_IMAGE = '/src/assets/images/login_guide_girl_1796890326051.jpg';

interface GuideGirl3DProps {
  onWaveChange?: (isWaving: boolean) => void;
  className?: string;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const GuideGirl3D: React.FC<GuideGirl3DProps> = ({ onWaveChange, className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onWaveChangeRef = useRef(onWaveChange);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    onWaveChangeRef.current = onWaveChange;
  }, [onWaveChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initWidth = Math.max(container.clientWidth, 260);
    const initHeight = Math.max(container.clientHeight, 320);
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    // --- Scene & Seamless Dark Portrait Studio ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f0f);
    scene.fog = new THREE.FogExp2(0x0f0f0f, 0.08);

    // Flattering portrait telephoto FOV (30°) eliminates wide-angle distortion
    const camera = new THREE.PerspectiveCamera(30, initWidth / initHeight, 0.1, 30);
    const updateCameraFraming = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      const zDist = aspect < 0.85 ? 3.95 + (0.85 - aspect) * 1.1 : 3.72;
      camera.position.set(0, 1.02, zDist);
      camera.lookAt(0, 0.86, 0);
      camera.updateProjectionMatrix();
    };
    updateCameraFraming(initWidth, initHeight);

    // --- Procedural Studio IBL Environment ---
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // --- Cinema Portrait Studio Lighting Rig ---
    const hemiLight = new THREE.HemisphereLight(0xd0e2ff, 0x241616, 0.85);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    // Warm Portrait Key Light (45° front-right) casting soft grounded shadows
    const keyLight = new THREE.DirectionalLight(0xfff0df, 2.05);
    keyLight.position.set(2.2, 3.8, 3.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    const d = 2.0;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Soft Warm Hair/Shoulder Rim Backlight (sculpts realistic silhouette separation)
    const rimLight = new THREE.DirectionalLight(0xff6b5e, 1.45);
    rimLight.position.set(-2.3, 2.9, -2.7);
    scene.add(rimLight);

    // Cool Side Fill Light on viewer-left for natural skin modeling & waving hand clarity
    const fillLight = new THREE.PointLight(0xdde8ff, 1.25, 7, 2);
    fillLight.position.set(-1.9, 1.55, 2.1);
    scene.add(fillLight);

    // Soft Studio Softbox Key Reflection on GPU (skipped on software WebGL per perf directive)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff5ec, 1.9, 1.6, 2.2);
      softbox.position.set(1.6, 1.85, 2.5);
      softbox.lookAt(0, 1.25, 0);
      scene.add(softbox);
    }

    // --- Procedural Textures & Anatomically Realistic Human Rig ---
    const textures = createCharacterTextures(renderer.capabilities.getMaxAnisotropy());
    const rig = buildGuideGirl(textures);
    scene.add(rig.root);

    // --- Subtle Glowing Studio Floor Pad + Contact Shadow Grounding ---
    const floorGroup = new THREE.Group();
    scene.add(floorGroup);

    const stageGeo = new THREE.CircleGeometry(2.6, 48);
    stageGeo.rotateX(-Math.PI / 2);
    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.62,
      metalness: 0.18,
    });
    const stageDisc = new THREE.Mesh(stageGeo, stageMat);
    stageDisc.position.y = -0.002;
    stageDisc.receiveShadow = true;
    floorGroup.add(stageDisc);

    const contactGeo = new THREE.PlaneGeometry(0.86, 0.68);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(contactGeo, contactMat);
    contactShadow.position.set(0, 0.002, 0.03);
    floorGroup.add(contactShadow);

    const glowRingGeo = new THREE.PlaneGeometry(2.15, 2.15);
    glowRingGeo.rotateX(-Math.PI / 2);
    const glowRingMat = new THREE.MeshBasicMaterial({
      map: textures.floorGlowMap,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const glowRing = new THREE.Mesh(glowRingGeo, glowRingMat);
    glowRing.position.set(0, 0.005, 0);
    floorGroup.add(glowRing);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- Mutable Human Kinematics State (Zero per-frame GC allocations) ---
    const WAVE_DURATION = 2.75;
    let waveActive = false;
    let waveElapsed = 0;
    let waveNotified = false;
    const autoWaveDelay = 0.35;
    let autoWaveTriggered = false;

    // Gaze tracking (eyes lead head naturally like a real human!)
    let targetLookX = 0;
    let targetLookY = 0;
    let eyeLookX = 0;
    let eyeLookY = 0;
    let headLookX = 0;
    let headLookY = 0;

    // Gentle drag-to-turn with second-order spring return to 0
    const MAX_YAW = 0.96; // ~55 degrees
    let pointerDown = false;
    let isDragging = false;
    let activePointerId: number | null = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let dragStartYaw = 0;
    let dragTargetYaw = 0;
    let currentYaw = 0;
    let yawVelocity = 0;

    // Natural human blinking cadence
    let blinkCooldown = 2.8;
    let blinkProgress = 0;
    let isBlinking = false;
    let doubleBlinkQueued = false;

    const basePelvisY = rig.pelvisGroup.position.y;

    const triggerWave = () => {
      waveActive = true;
      waveElapsed = 0;
      if (!waveNotified) {
        waveNotified = true;
        onWaveChangeRef.current?.(true);
      }
    };

    // --- Pointer & Touch Event Handlers ---
    const canvas = renderer.domElement;

    const handleWindowPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.24; // Natural human eye level in full-body frame
      const nx = THREE.MathUtils.clamp((e.clientX - cx) / Math.max(window.innerWidth * 0.45, 200), -1, 1);
      const ny = THREE.MathUtils.clamp(-(e.clientY - cy) / Math.max(window.innerHeight * 0.45, 200), -1, 1);
      targetLookX = nx;
      targetLookY = ny;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointerDown = true;
      isDragging = false;
      activePointerId = e.pointerId;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      dragStartYaw = currentYaw;
      dragTargetYaw = currentYaw;
      yawVelocity = 0;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic pointers
      }
      canvas.style.cursor = 'grabbing';
    };

    const handleCanvasPointerMove = (e: PointerEvent) => {
      if (!pointerDown || e.pointerId !== activePointerId) return;
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      if (!isDragging && Math.hypot(dx, dy) >= 6) {
        isDragging = true;
      }
      if (isDragging) {
        dragTargetYaw = THREE.MathUtils.clamp(dragStartYaw + dx * 0.009, -MAX_YAW, MAX_YAW);
      }
    };

    const handlePointerUpOrCancel = (e: PointerEvent) => {
      if (!pointerDown || e.pointerId !== activePointerId) return;
      const wasTap = !isDragging;
      pointerDown = false;
      isDragging = false;
      activePointerId = null;
      canvas.style.cursor = 'grab';
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
      if (wasTap) {
        triggerWave();
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handleCanvasPointerMove);
    canvas.addEventListener('pointerup', handlePointerUpOrCancel);
    canvas.addEventListener('pointercancel', handlePointerUpOrCancel);

    // --- WebGL Context Loss Resilience ---
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      contextLost = false;
      setWebglUnavailable(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    // --- Responsive ResizeObserver ---
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 160);
      const h = Math.max(Math.floor(entry.contentRect.height), 220);
      renderer.setSize(w, h);
      updateCameraFraming(w, h);
    });
    resizeObserver.observe(container);

    // --- Lifelike Animation Loop with Software-WebGL Fence-Sync Pacing ---
    const clock = new THREE.Clock();
    let totalElapsed = 0;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const tick = () => {
      if (disposed || contextLost) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      totalElapsed += dt;

      // 1. Trigger realistic greeting wave shortly after screen opens
      if (!autoWaveTriggered && totalElapsed >= autoWaveDelay) {
        autoWaveTriggered = true;
        triggerWave();
      }

      // 2. Smooth realistic human hand-wave envelope (graceful lift -> 3 natural swings -> relaxed lower)
      let waveLift = 0;
      let waveSwing = 0;
      let wristFollow = 0;

      if (waveActive) {
        waveElapsed += dt;
        if (waveElapsed >= WAVE_DURATION) {
          waveActive = false;
          waveElapsed = 0;
          if (waveNotified) {
            waveNotified = false;
            onWaveChangeRef.current?.(false);
          }
        } else {
          const raiseEnv = smoothstep(0.0, 0.52, waveElapsed);
          const lowerEnv = 1.0 - smoothstep(WAVE_DURATION - 0.60, WAVE_DURATION, waveElapsed);
          waveLift = raiseEnv * lowerEnv;

          const swingEnv =
            smoothstep(0.36, 0.68, waveElapsed) *
            (1.0 - smoothstep(WAVE_DURATION - 0.72, WAVE_DURATION - 0.34, waveElapsed));
          // Natural human waving rhythm (~8.4 rad/s — relaxed and real, not frantic cartoon speed)
          const wavePhase = (waveElapsed - 0.36) * 8.4;
          waveSwing = Math.sin(wavePhase) * swingEnv;
          wristFollow = Math.sin(wavePhase - 0.48) * swingEnv;
        }
      }

      // 3. Organic Human Breathing & Subtle Contrapposto Posture Sway
      const motionScale = prefersReducedMotion ? 0.25 : 1.0;
      const breath = Math.sin(totalElapsed * 1.65) * motionScale;
      const microBreath = Math.sin(totalElapsed * 3.3 + 0.5) * 0.2 * motionScale;
      const weightSway = Math.sin(totalElapsed * 0.72) * motionScale;

      rig.pelvisGroup.position.y = basePelvisY + (breath + microBreath) * 0.0055;
      rig.pelvisGroup.position.x = 0.008 + weightSway * 0.009;

      // Natural ribcage breathing expansion (subtle & authentic)
      rig.torsoGroup.scale.set(
        1 + breath * 0.007,
        1 + breath * 0.009,
        1 + breath * 0.011
      );
      rig.torsoGroup.rotation.z = -0.018 + weightSway * 0.016 + waveLift * 0.038;
      rig.torsoGroup.rotation.y = weightSway * 0.025 + waveLift * 0.055;
      rig.torsoGroup.rotation.x = Math.sin(totalElapsed * 1.1) * 0.010 * motionScale - waveLift * 0.018;

      // Subtle flowing hair inertia lagging gently behind torso & head
      rig.hairSwayGroup.rotation.z = -rig.torsoGroup.rotation.z * 0.55 + Math.sin(totalElapsed * 1.4 - 0.6) * 0.016 * motionScale;
      rig.hairSwayGroup.rotation.x = Math.sin(totalElapsed * 1.65 - 0.4) * 0.012 * motionScale;

      // 4. Right Arm (-X): Realistic Multi-Joint Human Greeting Wave
      const idleRightShoulderZ = -0.10 - breath * 0.018;
      const idleRightShoulderX = 0.03 + weightSway * 0.015;
      const idleRightElbowZ = 0.08;
      const idleRightElbowX = -0.14;

      // Natural shoulder elevation + comfortable elbow bend so hand waves smoothly beside cheek
      const waveShoulderZ = -1.90 + waveSwing * 0.055;
      const waveShoulderX = -0.26;
      const waveElbowZ = -0.88 + waveSwing * 0.28;
      const waveElbowX = -0.12;

      rig.rightShoulderPivot.rotation.z = THREE.MathUtils.lerp(idleRightShoulderZ, waveShoulderZ, waveLift);
      rig.rightShoulderPivot.rotation.x = THREE.MathUtils.lerp(idleRightShoulderX, waveShoulderX, waveLift);
      rig.rightShoulderPivot.rotation.y = waveLift * 0.14;

      rig.rightElbowPivot.rotation.z = THREE.MathUtils.lerp(idleRightElbowZ, waveElbowZ, waveLift);
      rig.rightElbowPivot.rotation.x = THREE.MathUtils.lerp(idleRightElbowX, waveElbowX, waveLift);

      rig.rightWristPivot.rotation.z = wristFollow * 0.24;
      rig.rightWristPivot.rotation.y = waveLift * 0.08;
      rig.rightWristPivot.rotation.x = THREE.MathUtils.lerp(-0.08, -0.02, waveLift);

      // Fingers gently uncurl open for the wave and relax softly at rest
      rig.rightFingersPivot.rotation.x = THREE.MathUtils.lerp(-0.32, -0.04, waveLift);

      // 5. Left Arm (+X): Natural relaxed human stance with soft subtle sway
      rig.leftShoulderPivot.rotation.z = 0.11 + breath * 0.018 + waveLift * 0.06;
      rig.leftShoulderPivot.rotation.x = 0.04 - weightSway * 0.02 - waveLift * 0.04;
      rig.leftElbowPivot.rotation.z = -0.09 - waveLift * 0.06;
      rig.leftElbowPivot.rotation.x = -0.18 - breath * 0.015;
      rig.leftWristPivot.rotation.z = -weightSway * 0.025;

      // 6. Natural Human Eye-Leads-Head Cursor Tracking
      eyeLookX = THREE.MathUtils.damp(eyeLookX, targetLookX, 14, dt);
      eyeLookY = THREE.MathUtils.damp(eyeLookY, targetLookY, 14, dt);
      headLookX = THREE.MathUtils.damp(headLookX, targetLookX, 6.2, dt);
      headLookY = THREE.MathUtils.damp(headLookY, targetLookY, 6.2, dt);

      // Neck takes ~35% of turn, head takes ~65% for organic anatomical motion
      rig.neckGroup.rotation.y = headLookX * 0.12;
      rig.neckGroup.rotation.x = -headLookY * 0.06 + breath * 0.012;

      rig.headGroup.rotation.y = headLookX * 0.22 - waveLift * 0.04;
      rig.headGroup.rotation.x = -headLookY * 0.12 + Math.sin(totalElapsed * 0.9) * 0.012 * motionScale;
      rig.headGroup.rotation.z = -headLookX * 0.04 - waveLift * 0.075 - rig.torsoGroup.rotation.z * 0.45;

      // Subtle glossy eye convergence tracking slightly ahead of head turn
      const eyeYaw = eyeLookX * 0.20 - headLookX * 0.06;
      const eyePitch = -eyeLookY * 0.12 + headLookY * 0.03;
      rig.leftEyeBall.rotation.y = eyeYaw;
      rig.rightEyeBall.rotation.y = eyeYaw;
      rig.leftEyeBall.rotation.x = eyePitch;
      rig.rightEyeBall.rotation.x = eyePitch;

      // 7. Natural Realistic Eye Blinking
      if (!isBlinking) {
        blinkCooldown -= dt;
        if (blinkCooldown <= 0) {
          isBlinking = true;
          blinkProgress = 0;
        }
      } else {
        blinkProgress += dt / 0.14;
        if (blinkProgress >= 1) {
          isBlinking = false;
          blinkProgress = 0;
          if (!doubleBlinkQueued && Math.random() < 0.20) {
            doubleBlinkQueued = true;
            blinkCooldown = 0.14;
          } else {
            doubleBlinkQueued = false;
            blinkCooldown = 2.8 + Math.random() * 2.8;
          }
        }
      }
      const blinkAmount = isBlinking ? Math.sin(blinkProgress * Math.PI) : 0;
      const lidCloseAngle = blinkAmount * 0.72;
      rig.leftEyelidPivot.rotation.x = lidCloseAngle;
      rig.rightEyelidPivot.rotation.x = lidCloseAngle;

      // 8. Gentle Drag-to-Turn + Second-Order Spring Physics Return to Front (0 rad)
      if (isDragging) {
        currentYaw = THREE.MathUtils.damp(currentYaw, dragTargetYaw, 18, dt);
        yawVelocity = 0;
      } else {
        const stiffness = 74;
        const damping = 12.2;
        const springForce = -stiffness * currentYaw;
        const dampingForce = -damping * yawVelocity;
        yawVelocity += (springForce + dampingForce) * dt;
        currentYaw += yawVelocity * dt;
        if (Math.abs(currentYaw) < 0.0005 && Math.abs(yawVelocity) < 0.0005) {
          currentYaw = 0;
          yawVelocity = 0;
        }
      }
      rig.root.rotation.y = currentYaw;

      glowRingMat.opacity = 0.82 + Math.sin(totalElapsed * 1.6) * 0.06 + waveLift * 0.07;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handleWindowPointerMove);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handleCanvasPointerMove);
      canvas.removeEventListener('pointerup', handlePointerUpOrCancel);
      canvas.removeEventListener('pointercancel', handlePointerUpOrCancel);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      rig.dispose();
      textures.dispose();
      stageGeo.dispose();
      stageMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      glowRingGeo.dispose();
      glowRingMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src={FALLBACK_IMAGE}
          alt="3D guide character in a red hoodie waving hi"
          referrerPolicy="no-referrer"
          className="w-64 h-64 sm:w-72 sm:h-72 object-contain select-none pointer-events-none"
          style={{
            maskImage: 'radial-gradient(circle at 50% 48%, black 60%, transparent 98%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 48%, black 60%, transparent 98%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive realistic 3D guide character in a red hoodie waving hi. Tap to wave again or drag gently to turn."
      className={`relative w-full select-none ${className}`}
    />
  );
};
