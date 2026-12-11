import * as THREE from 'three';

export interface CharacterTextureSet {
  faceMap: THREE.CanvasTexture;
  skinBumpMap: THREE.CanvasTexture;
  eyeMap: THREE.CanvasTexture;
  hairMap: THREE.CanvasTexture;
  hairBumpMap: THREE.CanvasTexture;
  hoodieMap: THREE.CanvasTexture;
  hoodieBumpMap: THREE.CanvasTexture;
  pantsMap: THREE.CanvasTexture;
  badgeMap: THREE.CanvasTexture;
  floorGlowMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates high-resolution procedural PBR CanvasTextures for realistic human skin,
 * natural facial features, detailed iris, brushed hair strands, knitted fleece hoodie,
 * dark denim joggers, and studio floor lighting — zero external URL dependencies.
 */
export function createCharacterTextures(maxAnisotropy: number): CharacterTextureSet {
  const anisotropy = Math.min(Math.max(maxAnisotropy, 1), 8);

  // 1. High-Res Realistic Face Skin Texture (1024x512 equirectangular mapped to sculpted head)
  // Front of face (+Z) aligns to u = 0.5 (x = 512) after geometry.rotateY(-Math.PI / 2)
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 1024;
  faceCanvas.height = 512;
  const fctx = faceCanvas.getContext('2d')!;

  // Base realistic warm natural human skin tone (medium-fair warm undertone)
  const skinBase = fctx.createLinearGradient(0, 0, 0, 512);
  skinBase.addColorStop(0.0, '#d9a487');
  skinBase.addColorStop(0.38, '#e6b496');
  skinBase.addColorStop(0.62, '#e2ad8f');
  skinBase.addColorStop(1.0, '#cfa085');
  fctx.fillStyle = skinBase;
  fctx.fillRect(0, 0, 1024, 512);

  // Subtle organic skin micro-variation (prevents plastic/wax look)
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const r = 0.8 + Math.random() * 2.2;
    fctx.fillStyle =
      i % 3 === 0
        ? 'rgba(255, 224, 202, 0.055)'
        : i % 3 === 1
        ? 'rgba(170, 106, 82, 0.045)'
        : 'rgba(195, 132, 104, 0.04)';
    fctx.beginPath();
    fctx.arc(x, y, r, 0, Math.PI * 2);
    fctx.fill();
  }

  // Subtle forehead warmth & T-zone natural luminosity
  const tZone = fctx.createRadialGradient(512, 210, 12, 512, 230, 130);
  tZone.addColorStop(0, 'rgba(255, 232, 214, 0.22)');
  tZone.addColorStop(1, 'rgba(255, 232, 214, 0)');
  fctx.fillStyle = tZone;
  fctx.fillRect(360, 90, 304, 260);

  // Subtle natural subsurface blush across cheekbones & nose bridge
  const drawSubtleBlush = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
    fctx.save();
    fctx.translate(cx, cy);
    fctx.scale(1, ry / rx);
    const g = fctx.createRadialGradient(0, 0, 4, 0, 0, rx);
    g.addColorStop(0, `rgba(216, 118, 108, ${alpha})`);
    g.addColorStop(0.6, `rgba(216, 125, 112, ${alpha * 0.4})`);
    g.addColorStop(1, 'rgba(216, 125, 112, 0)');
    fctx.fillStyle = g;
    fctx.beginPath();
    fctx.arc(0, 0, rx, 0, Math.PI * 2);
    fctx.fill();
    fctx.restore();
  };
  drawSubtleBlush(446, 286, 42, 26, 0.24);
  drawSubtleBlush(578, 286, 42, 26, 0.24);
  drawSubtleBlush(512, 276, 20, 14, 0.14);

  // Subtle orbital eye-socket ambient occlusion (gives realistic depth around eyes)
  ([-1, 1] as const).forEach((side) => {
    const ex = 512 + side * 46;
    const ey = 248;
    const ao = fctx.createRadialGradient(ex, ey, 8, ex, ey, 34);
    ao.addColorStop(0, 'rgba(110, 66, 52, 0.34)');
    ao.addColorStop(0.55, 'rgba(135, 84, 66, 0.14)');
    ao.addColorStop(1, 'rgba(135, 84, 66, 0)');
    fctx.fillStyle = ao;
    fctx.beginPath();
    fctx.arc(ex, ey, 34, 0, Math.PI * 2);
    fctx.fill();

    // Soft eyelid crease above eye
    fctx.strokeStyle = 'rgba(128, 78, 60, 0.32)';
    fctx.lineWidth = 2.2;
    fctx.beginPath();
    fctx.moveTo(ex - side * 22, ey - 10);
    fctx.quadraticCurveTo(ex, ey - 22, ex + side * 24, ey - 8);
    fctx.stroke();

    // Natural feathered individual eyebrow hairs
    fctx.save();
    for (let h = 0; h < 28; h++) {
      const t = h / 27;
      const bx = ex - side * 22 + side * (t * 48);
      const arch = Math.sin(t * Math.PI) * 7.5 - t * 2.5;
      const by = ey - 28 - arch;
      const hairLen = 6 + Math.sin(t * Math.PI) * 5;
      fctx.strokeStyle = `rgba(38, 24, 18, ${0.42 + Math.sin(t * Math.PI) * 0.45})`;
      fctx.lineWidth = 1.4;
      fctx.beginPath();
      fctx.moveTo(bx, by + 2);
      fctx.lineTo(bx + side * 4.5, by - hairLen * 0.55);
      fctx.stroke();
    }
    fctx.restore();
  });

  // Subtle nose-wing & under-nose soft shadow
  const noseShadow = fctx.createRadialGradient(512, 294, 3, 512, 294, 22);
  noseShadow.addColorStop(0, 'rgba(128, 76, 58, 0.28)');
  noseShadow.addColorStop(1, 'rgba(128, 76, 58, 0)');
  fctx.fillStyle = noseShadow;
  fctx.beginPath();
  fctx.arc(512, 294, 22, 0, Math.PI * 2);
  fctx.fill();

  // Natural rose-nude sculpted lips (painted seamlessly over sculpted lip geometry)
  fctx.save();
  // Upper lip with cupid's bow
  fctx.beginPath();
  fctx.moveTo(484, 326);
  fctx.quadraticCurveTo(498, 316, 506, 319);
  fctx.quadraticCurveTo(512, 322, 518, 319);
  fctx.quadraticCurveTo(526, 316, 540, 326);
  fctx.quadraticCurveTo(512, 332, 484, 326);
  fctx.closePath();
  const upperLipGrad = fctx.createLinearGradient(512, 316, 512, 331);
  upperLipGrad.addColorStop(0, 'rgba(182, 92, 92, 0.72)');
  upperLipGrad.addColorStop(1, 'rgba(155, 68, 70, 0.85)');
  fctx.fillStyle = upperLipGrad;
  fctx.fill();

  // Lower lip fuller warm sheen
  fctx.beginPath();
  fctx.moveTo(486, 327);
  fctx.quadraticCurveTo(512, 344, 538, 327);
  fctx.quadraticCurveTo(512, 332, 486, 327);
  fctx.closePath();
  const lowerLipGrad = fctx.createLinearGradient(512, 327, 512, 342);
  lowerLipGrad.addColorStop(0, 'rgba(198, 108, 106, 0.84)');
  lowerLipGrad.addColorStop(0.65, 'rgba(186, 98, 96, 0.76)');
  lowerLipGrad.addColorStop(1, 'rgba(165, 88, 84, 0.22)');
  fctx.fillStyle = lowerLipGrad;
  fctx.fill();

  // Soft natural lip parting line (gentle friendly smile)
  fctx.strokeStyle = 'rgba(110, 46, 48, 0.72)';
  fctx.lineWidth = 1.8;
  fctx.beginPath();
  fctx.moveTo(482, 324);
  fctx.quadraticCurveTo(512, 334, 542, 324);
  fctx.stroke();

  // Subtle under-lip chin shadow
  const chinShade = fctx.createRadialGradient(512, 349, 2, 512, 349, 18);
  chinShade.addColorStop(0, 'rgba(130, 82, 65, 0.24)');
  chinShade.addColorStop(1, 'rgba(130, 82, 65, 0)');
  fctx.fillStyle = chinShade;
  fctx.beginPath();
  fctx.arc(512, 349, 18, 0, Math.PI * 2);
  fctx.fill();
  fctx.restore();

  const faceMap = new THREE.CanvasTexture(faceCanvas);
  faceMap.colorSpace = THREE.SRGBColorSpace;
  faceMap.anisotropy = anisotropy;

  // 2. Micro-Pore Skin Bump Map (linear space)
  const skinBumpCanvas = document.createElement('canvas');
  skinBumpCanvas.width = 256;
  skinBumpCanvas.height = 256;
  const sbctx = skinBumpCanvas.getContext('2d')!;
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 114 + Math.floor(Math.random() * 28);
    sbctx.fillStyle = `rgb(${v},${v},${v})`;
    sbctx.fillRect(x, y, 1.5, 1.5);
  }
  const skinBumpMap = new THREE.CanvasTexture(skinBumpCanvas);
  skinBumpMap.wrapS = THREE.RepeatWrapping;
  skinBumpMap.wrapT = THREE.RepeatWrapping;
  skinBumpMap.repeat.set(5, 5);

  // 3. Photorealistic Human Eye Iris Texture (512x256, realistic proportion & stroma detail)
  const eyeCanvas = document.createElement('canvas');
  eyeCanvas.width = 512;
  eyeCanvas.height = 256;
  const ectx = eyeCanvas.getContext('2d')!;

  // Natural warm sclera with soft peripheral shading (not stark cartoon white)
  const scleraGrad = ectx.createRadialGradient(256, 128, 22, 256, 128, 160);
  scleraGrad.addColorStop(0, '#faf8f6');
  scleraGrad.addColorStop(0.55, '#f2ece8');
  scleraGrad.addColorStop(1, '#d9c5be');
  ectx.fillStyle = scleraGrad;
  ectx.fillRect(0, 0, 512, 256);

  const ecx = 256;
  const ecy = 128;
  const irisR = 38; // Realistic natural human iris-to-eyeball ratio!

  // Soft dark limbal ring
  ectx.beginPath();
  ectx.arc(ecx, ecy, irisR + 2.5, 0, Math.PI * 2);
  ectx.fillStyle = '#1b110c';
  ectx.fill();

  // Natural dark hazel-brown iris base
  const irisGrad = ectx.createRadialGradient(ecx, ecy, 6, ecx, ecy, irisR);
  irisGrad.addColorStop(0, '#140b07');
  irisGrad.addColorStop(0.45, '#462617');
  irisGrad.addColorStop(0.78, '#6e3f25');
  irisGrad.addColorStop(0.94, '#32190e');
  irisGrad.addColorStop(1, '#180c07');
  ectx.beginPath();
  ectx.arc(ecx, ecy, irisR, 0, Math.PI * 2);
  ectx.fillStyle = irisGrad;
  ectx.fill();

  // Fine organic iris stroma fibers
  ectx.save();
  ectx.translate(ecx, ecy);
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    ectx.rotate(a);
    ectx.strokeStyle = i % 3 === 0 ? 'rgba(185, 130, 82, 0.28)' : 'rgba(22, 10, 5, 0.30)';
    ectx.lineWidth = 1.0;
    ectx.beginPath();
    ectx.moveTo(14, 0);
    ectx.lineTo(irisR - 2, 0);
    ectx.stroke();
    ectx.rotate(-a);
  }
  ectx.restore();

  // Upper eyelid cast shadow over top of iris
  const lidCast = ectx.createLinearGradient(ecx, ecy - irisR, ecx, ecy + 4);
  lidCast.addColorStop(0, 'rgba(10, 5, 4, 0.65)');
  lidCast.addColorStop(1, 'rgba(10, 5, 4, 0)');
  ectx.beginPath();
  ectx.arc(ecx, ecy, irisR + 2, 0, Math.PI * 2);
  ectx.fillStyle = lidCast;
  ectx.fill();

  // Realistic human pupil
  ectx.beginPath();
  ectx.arc(ecx, ecy, 15, 0, Math.PI * 2);
  ectx.fillStyle = '#080606';
  ectx.fill();

  // Crisp studio softbox specular reflection (realistic photography catchlight)
  ectx.save();
  ectx.translate(ecx - 10, ecy - 10);
  ectx.rotate(-0.25);
  ectx.fillStyle = 'rgba(255, 250, 245, 0.92)';
  ectx.fillRect(-5, -3.5, 10, 7);
  ectx.restore();

  ectx.beginPath();
  ectx.arc(ecx + 10, ecy + 10, 2.8, 0, Math.PI * 2);
  ectx.fillStyle = 'rgba(255, 242, 232, 0.55)';
  ectx.fill();

  const eyeMap = new THREE.CanvasTexture(eyeCanvas);
  eyeMap.colorSpace = THREE.SRGBColorSpace;
  eyeMap.anisotropy = anisotropy;

  // 4. Brushed Realistic Hair Strand Texture (Albedo + Bump)
  const hairCanvas = document.createElement('canvas');
  hairCanvas.width = 256;
  hairCanvas.height = 512;
  const hairCtx = hairCanvas.getContext('2d')!;
  hairCtx.fillStyle = '#1d130f';
  hairCtx.fillRect(0, 0, 256, 512);

  const hairBumpCanvas = document.createElement('canvas');
  hairBumpCanvas.width = 256;
  hairBumpCanvas.height = 512;
  const hbCtx = hairBumpCanvas.getContext('2d')!;
  hbCtx.fillStyle = '#808080';
  hbCtx.fillRect(0, 0, 256, 512);

  for (let x = 0; x < 256; x += 2) {
    const tone = Math.random();
    hairCtx.strokeStyle =
      tone > 0.72
        ? 'rgba(82, 52, 36, 0.45)'
        : tone > 0.35
        ? 'rgba(42, 26, 19, 0.55)'
        : 'rgba(14, 8, 6, 0.65)';
    hairCtx.lineWidth = 1 + Math.random() * 1.4;
    hairCtx.beginPath();
    hairCtx.moveTo(x, 0);
    hairCtx.lineTo(x + (Math.random() - 0.5) * 3, 512);
    hairCtx.stroke();

    const bv = 95 + Math.floor(tone * 65);
    hbCtx.strokeStyle = `rgb(${bv},${bv},${bv})`;
    hbCtx.lineWidth = 1.2;
    hbCtx.beginPath();
    hbCtx.moveTo(x, 0);
    hbCtx.lineTo(x, 512);
    hbCtx.stroke();
  }

  const hairMap = new THREE.CanvasTexture(hairCanvas);
  hairMap.colorSpace = THREE.SRGBColorSpace;
  hairMap.wrapS = THREE.RepeatWrapping;
  hairMap.wrapT = THREE.RepeatWrapping;
  hairMap.repeat.set(2, 2);
  hairMap.anisotropy = anisotropy;

  const hairBumpMap = new THREE.CanvasTexture(hairBumpCanvas);
  hairBumpMap.wrapS = THREE.RepeatWrapping;
  hairBumpMap.wrapT = THREE.RepeatWrapping;
  hairBumpMap.repeat.set(3, 2);

  // 5. Heavyweight Cotton Fleece Red Hoodie Fabric Texture (rich realistic crimson, not neon toy red)
  const hoodieCanvas = document.createElement('canvas');
  hoodieCanvas.width = 512;
  hoodieCanvas.height = 512;
  const hctx = hoodieCanvas.getContext('2d')!;
  hctx.fillStyle = '#b91c1c';
  hctx.fillRect(0, 0, 512, 512);

  const hBumpCanvas = document.createElement('canvas');
  hBumpCanvas.width = 512;
  hBumpCanvas.height = 512;
  const hbc = hBumpCanvas.getContext('2d')!;
  hbc.fillStyle = '#808080';
  hbc.fillRect(0, 0, 512, 512);

  // Fine cotton knit heathering & micro-weave
  for (let y = 0; y < 512; y += 3) {
    for (let x = 0; x < 512; x += 3) {
      const n = ((x * 13 + y * 7) % 19) / 19;
      hctx.fillStyle = n > 0.5 ? 'rgba(235, 72, 68, 0.08)' : 'rgba(72, 10, 12, 0.11)';
      hctx.fillRect(x, y, 2, 2);
      const bv = Math.floor(110 + n * 38);
      hbc.fillStyle = `rgb(${bv},${bv},${bv})`;
      hbc.fillRect(x, y, 2, 2);
    }
  }

  const hoodieMap = new THREE.CanvasTexture(hoodieCanvas);
  hoodieMap.colorSpace = THREE.SRGBColorSpace;
  hoodieMap.wrapS = THREE.RepeatWrapping;
  hoodieMap.wrapT = THREE.RepeatWrapping;
  hoodieMap.repeat.set(4, 4);
  hoodieMap.anisotropy = anisotropy;

  const hoodieBumpMap = new THREE.CanvasTexture(hBumpCanvas);
  hoodieBumpMap.wrapS = THREE.RepeatWrapping;
  hoodieBumpMap.wrapT = THREE.RepeatWrapping;
  hoodieBumpMap.repeat.set(5, 5);

  // 6. Dark Charcoal Denim / Tailored Jogger Fabric Texture
  const pantsCanvas = document.createElement('canvas');
  pantsCanvas.width = 256;
  pantsCanvas.height = 256;
  const pctx = pantsCanvas.getContext('2d')!;
  pctx.fillStyle = '#1c2028';
  pctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    pctx.strokeStyle = y % 4 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
    pctx.beginPath();
    pctx.moveTo(0, y);
    pctx.lineTo(256, y + 18);
    pctx.stroke();
  }
  const pantsMap = new THREE.CanvasTexture(pantsCanvas);
  pantsMap.colorSpace = THREE.SRGBColorSpace;
  pantsMap.wrapS = THREE.RepeatWrapping;
  pantsMap.wrapT = THREE.RepeatWrapping;
  pantsMap.repeat.set(4, 6);
  pantsMap.anisotropy = anisotropy;

  // 7. Subtle Woven RiderHub Chest Emblem
  const badgeCanvas = document.createElement('canvas');
  badgeCanvas.width = 128;
  badgeCanvas.height = 128;
  const bctx = badgeCanvas.getContext('2d')!;
  bctx.clearRect(0, 0, 128, 128);
  bctx.fillStyle = '#141414';
  bctx.beginPath();
  bctx.roundRect(16, 16, 96, 96, 22);
  bctx.fill();
  bctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  bctx.lineWidth = 4;
  bctx.stroke();
  bctx.fillStyle = '#ef4444';
  bctx.font = 'italic 900 62px system-ui, -apple-system, sans-serif';
  bctx.textAlign = 'center';
  bctx.textBaseline = 'middle';
  bctx.fillText('R', 64, 67);

  const badgeMap = new THREE.CanvasTexture(badgeCanvas);
  badgeMap.colorSpace = THREE.SRGBColorSpace;
  badgeMap.anisotropy = anisotropy;

  // 8. Sleek Studio Floor Subtle Crimson Halo Texture
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const flctx = floorCanvas.getContext('2d')!;
  flctx.clearRect(0, 0, 512, 512);

  const innerGlow = flctx.createRadialGradient(256, 256, 12, 256, 256, 240);
  innerGlow.addColorStop(0, 'rgba(220, 38, 38, 0.20)');
  innerGlow.addColorStop(0.45, 'rgba(200, 30, 30, 0.08)');
  innerGlow.addColorStop(0.75, 'rgba(220, 38, 38, 0.03)');
  innerGlow.addColorStop(1, 'rgba(15, 15, 15, 0)');
  flctx.fillStyle = innerGlow;
  flctx.fillRect(0, 0, 512, 512);

  flctx.beginPath();
  flctx.arc(256, 256, 174, 0, Math.PI * 2);
  flctx.strokeStyle = 'rgba(239, 68, 68, 0.48)';
  flctx.lineWidth = 3.5;
  flctx.shadowColor = 'rgba(239, 68, 68, 0.8)';
  flctx.shadowBlur = 20;
  flctx.stroke();

  flctx.shadowBlur = 6;
  flctx.beginPath();
  flctx.arc(256, 256, 146, 0, Math.PI * 2);
  flctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  flctx.lineWidth = 1.2;
  flctx.stroke();

  const floorGlowMap = new THREE.CanvasTexture(floorCanvas);
  floorGlowMap.colorSpace = THREE.SRGBColorSpace;
  floorGlowMap.anisotropy = anisotropy;

  // 9. Realistic Ground Contact Shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d')!;
  const sGrad = sctx.createRadialGradient(128, 128, 10, 128, 128, 118);
  sGrad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
  sGrad.addColorStop(0.45, 'rgba(0, 0, 0, 0.40)');
  sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sctx.fillStyle = sGrad;
  sctx.fillRect(0, 0, 256, 256);

  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);

  return {
    faceMap,
    skinBumpMap,
    eyeMap,
    hairMap,
    hairBumpMap,
    hoodieMap,
    hoodieBumpMap,
    pantsMap,
    badgeMap,
    floorGlowMap,
    contactShadowMap,
    dispose: () => {
      faceMap.dispose();
      skinBumpMap.dispose();
      eyeMap.dispose();
      hairMap.dispose();
      hairBumpMap.dispose();
      hoodieMap.dispose();
      hoodieBumpMap.dispose();
      pantsMap.dispose();
      badgeMap.dispose();
      floorGlowMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
