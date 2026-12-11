import * as THREE from 'three';
import { CharacterTextureSet } from './characterTextures';

export interface GuideGirlRig {
  root: THREE.Group;
  bodyRoot: THREE.Group;
  pelvisGroup: THREE.Group;
  torsoGroup: THREE.Group;
  neckGroup: THREE.Group;
  headGroup: THREE.Group;
  leftEyeBall: THREE.Mesh;
  rightEyeBall: THREE.Mesh;
  leftEyelidPivot: THREE.Group;
  rightEyelidPivot: THREE.Group;
  hairSwayGroup: THREE.Group;
  rightShoulderPivot: THREE.Group;
  rightElbowPivot: THREE.Group;
  rightWristPivot: THREE.Group;
  rightFingersPivot: THREE.Group;
  leftShoulderPivot: THREE.Group;
  leftElbowPivot: THREE.Group;
  leftWristPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  dispose: () => void;
}

/**
 * Sculpts an anatomically proportioned human head mesh directly via smooth
 * 3D vertex deformation: oval cranium, tapered jawline, cheekbones, orbital
 * eye sockets, continuous nose bridge/tip/wings, sculpted cupid's-bow lips,
 * and gentle chin contour — avoiding cartoon sphere/ball primitives completely.
 */
function createSculptedHumanHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.118, 72, 56);
  // Rotate so equirectangular UV u = 0.5 faces +Z directly
  geo.rotateY(-Math.PI / 2);

  const pos = geo.attributes.position;
  const rBase = 0.118;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Normalized coordinates roughly in [-1, 1]
    const nx = x / rBase;
    const ny = y / rBase;
    const nz = z / rBase;
    const absX = Math.abs(nx);

    // 1. Realistic human skull & oval face proportions (narrower width, longer vertical)
    x *= 0.85;
    y *= 1.08;
    z *= 0.96;

    // 2. Taper lower face smoothly into a natural feminine jawline & chin
    if (ny < 0.08) {
      const jawT = Math.min(1, (0.08 - ny) / 1.08);
      const jawNarrow = 1.0 - jawT * jawT * 0.34;
      x *= jawNarrow;
      // Pull chin gently forward and slightly downward
      if (nz > 0.2) {
        const chinFocus = Math.exp(-((nx * nx) / 0.14 + ((ny + 0.86) * (ny + 0.86)) / 0.08));
        z += chinFocus * 0.013;
        y -= chinFocus * 0.006;
      }
      // Slight jaw corner definition under ears
      if (nz > -0.35 && nz < 0.45 && ny < -0.25 && ny > -0.78) {
        const jawAngle = Math.exp(-((absX - 0.62) * (absX - 0.62)) / 0.06) * Math.exp(-((ny + 0.54) * (ny + 0.54)) / 0.08);
        x += Math.sign(nx) * jawAngle * 0.004;
      }
    }

    // 3. Back of skull (occipital fullness) & slender nape transition
    if (nz < -0.25 && ny < -0.35) {
      z *= 0.90;
    }

    // 4. Sculpted facial anatomy on front (+Z hemisphere)
    if (nz > 0.15) {
      // Subtle brow ridge
      const brow = Math.exp(-((ny - 0.25) * (ny - 0.25)) / 0.018) * Math.exp(-((nx * nx) / 0.42));
      z += brow * 0.0055;

      // Recessed orbital eye sockets (so realistic eyes sit naturally inside sockets!)
      const eyeSocket =
        Math.exp(-((absX - 0.31) * (absX - 0.31)) / 0.028 - ((ny - 0.04) * (ny - 0.04)) / 0.024);
      z -= eyeSocket * 0.0145;

      // Zygomatic cheekbones (soft human fullness below outer eyes)
      const cheek =
        Math.exp(-((absX - 0.50) * (absX - 0.50)) / 0.06 - ((ny + 0.17) * (ny + 0.17)) / 0.055);
      z += cheek * 0.0085;
      x += Math.sign(nx) * cheek * 0.0055;

      // Seamless sculpted human nose (bridge -> tip -> soft alar wings)
      const noseBridge =
        Math.exp(-(nx * nx) / 0.009) *
        Math.exp(-((ny + 0.05) * (ny + 0.05)) / 0.045) *
        (ny < 0.18 && ny > -0.26 ? 1 : 0.3);
      const noseTip =
        Math.exp(-(nx * nx) / 0.011) *
        Math.exp(-((ny + 0.23) * (ny + 0.23)) / 0.011);
      const noseWings =
        Math.exp(-((absX - 0.115) * (absX - 0.115)) / 0.0045) *
        Math.exp(-((ny + 0.25) * (ny + 0.25)) / 0.007);
      z += noseBridge * 0.012 + noseTip * 0.019 + noseWings * 0.008;
      y -= noseTip * 0.003;

      // Subtle philtrum dimple between nose and upper lip
      const philtrum = Math.exp(-(nx * nx) / 0.004) * Math.exp(-((ny + 0.36) * (ny + 0.36)) / 0.004);
      z -= philtrum * 0.003;

      // Sculpted upper & lower lips (natural full contour with gentle smile)
      const mouthWidthFactor = Math.exp(-(nx * nx) / 0.055);
      const upperLip = mouthWidthFactor * Math.exp(-((ny + 0.44) * (ny + 0.44)) / 0.0032);
      const lowerLip = mouthWidthFactor * Math.exp(-((ny + 0.53) * (ny + 0.53)) / 0.0042);
      const lipParting = mouthWidthFactor * Math.exp(-((ny + 0.485) * (ny + 0.485)) / 0.0012);
      z += upperLip * 0.0095 + lowerLip * 0.0105 - lipParting * 0.0055;

      // Soft under-lip mentolabial groove
      const chinGroove = Math.exp(-(nx * nx) / 0.045) * Math.exp(-((ny + 0.65) * (ny + 0.65)) / 0.006);
      z -= chinGroove * 0.0045;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Adds organic cloth wrinkles/drape folds to hoodie torso geometry so fabric
 * catches studio lighting realistically instead of looking like a smooth plastic cone.
 */
function addClothCreases(geo: THREE.BufferGeometry, amplitude: number): THREE.BufferGeometry {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const fold =
      Math.sin(angle * 5 + y * 14) * amplitude * 0.55 +
      Math.cos(angle * 3 - y * 18) * amplitude * 0.45;
    const r = Math.hypot(x, z);
    if (r > 0.02) {
      pos.setXYZ(i, x + (x / r) * fold, y, z + (z / r) * fold);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an anatomically realistic, lifelike full-body young woman guide
 * (~1.68m real human proportions, 1:6.8 head-to-body ratio) wearing a tailored
 * crimson cotton hoodie, dark slim-fit joggers, and modern athletic sneakers,
 * with layered flowing dark hair and multi-joint realistic hand-waving articulation.
 */
export function buildGuideGirl(textures: CharacterTextureSet): GuideGirlRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };

  // --- Photorealistic PBR Material Library ---
  const faceSkinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.faceMap,
      bumpMap: textures.skinBumpMap,
      bumpScale: 0.0009,
      roughness: 0.46,
      metalness: 0.0,
      sheen: 0.35,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color(0xffbfa4),
      clearcoat: 0.08,
      clearcoatRoughness: 0.55,
    })
  );

  const bodySkinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe3af92,
      bumpMap: textures.skinBumpMap,
      bumpScale: 0.0008,
      roughness: 0.48,
      metalness: 0.0,
      sheen: 0.32,
      sheenRoughness: 0.68,
      sheenColor: new THREE.Color(0xffbfa4),
    })
  );

  const eyeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.eyeMap,
      roughness: 0.04,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.4,
    })
  );

  const lashMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x160e0b,
      roughness: 0.52,
      metalness: 0.0,
    })
  );

  const hairMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.hairMap,
      bumpMap: textures.hairBumpMap,
      bumpScale: 0.004,
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.06,
      sheen: 0.65,
      sheenRoughness: 0.36,
      sheenColor: new THREE.Color(0x7c503a),
      clearcoat: 0.22,
      clearcoatRoughness: 0.42,
    })
  );

  const hoodieMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.hoodieMap,
      bumpMap: textures.hoodieBumpMap,
      bumpScale: 0.0038,
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.0,
      sheen: 0.55,
      sheenRoughness: 0.78,
      sheenColor: new THREE.Color(0xf87171),
    })
  );

  const hoodieRibMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      bumpMap: textures.hoodieBumpMap,
      bumpScale: 0.0055,
      roughness: 0.90,
      metalness: 0.0,
    })
  );

  const hoodieInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x5c0e0e,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );

  const pantsMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.pantsMap,
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.02,
    })
  );

  const laceWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xededed,
      roughness: 0.62,
      metalness: 0.0,
    })
  );

  const metalAgletMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.20,
      metalness: 0.92,
    })
  );

  const sneakerUpperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.56,
      metalness: 0.06,
    })
  );

  const sneakerAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc81e1e,
      roughness: 0.44,
      metalness: 0.08,
    })
  );

  const sneakerSoleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf4f4f5,
      roughness: 0.46,
      metalness: 0.0,
    })
  );

  const badgeMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.badgeMap,
      transparent: true,
      roughness: 0.55,
      metalness: 0.05,
    })
  );

  const enableShadows = (mesh: THREE.Mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // --- Root Hierarchy (Real-world human height ~1.68m, grounded flush at y = 0) ---
  const root = new THREE.Group();
  root.name = 'RealisticGuideGirlRoot';

  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  // Pelvis / Hip center at natural anatomical height y = 0.86
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, 0.86, 0);
  bodyRoot.add(pelvisGroup);

  // --- Anatomically Tapered Human Legs + Detailed Modern Sneakers (y = 0.00 to 0.86) ---
  const buildLeg = (side: -1 | 1) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.095, 0.86, 0);
    bodyRoot.add(legPivot);

    // Sculpted slim-fit jogger leg (thigh -> knee taper -> calf curve -> slim ankle)
    const legProfile = [
      new THREE.Vector2(0.036, -0.775), // ankle cuff
      new THREE.Vector2(0.044, -0.74),
      new THREE.Vector2(0.056, -0.58),  // calf curve
      new THREE.Vector2(0.051, -0.44),  // knee
      new THREE.Vector2(0.068, -0.26),  // mid thigh
      new THREE.Vector2(0.082, -0.08),  // upper thigh
      new THREE.Vector2(0.086, 0.02),   // hip join
    ];
    const legGeo = trackGeo(new THREE.LatheGeometry(legProfile, 28));
    legGeo.scale(0.95, 1.0, 1.05);
    const legMesh = enableShadows(new THREE.Mesh(legGeo, pantsMat));
    legPivot.add(legMesh);

    // Elastic ankle cuff
    const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.038, 0.036, 0.036, 22));
    const cuffMesh = enableShadows(new THREE.Mesh(cuffGeo, pantsMat));
    cuffMesh.position.set(0, -0.77, 0);
    legPivot.add(cuffMesh);

    // Subtle ankle / sock peek
    const sockGeo = trackGeo(new THREE.CylinderGeometry(0.033, 0.034, 0.032, 18));
    const sockMesh = enableShadows(new THREE.Mesh(sockGeo, laceWhiteMat));
    sockMesh.position.set(0, -0.795, 0);
    legPivot.add(sockMesh);

    // Modern Athletic Sneaker (bottom flush at y = -0.86 => world y = 0.00!)
    const sneakerGroup = new THREE.Group();
    sneakerGroup.position.set(0, -0.86, 0.032);
    // Natural slight outward stance
    sneakerGroup.rotation.y = side * 0.10;
    legPivot.add(sneakerGroup);

    // Sculpted white athletic midsole
    const soleShape = new THREE.Shape();
    soleShape.moveTo(-0.042, -0.095);
    soleShape.quadraticCurveTo(-0.048, 0.01, -0.044, 0.085);
    soleShape.quadraticCurveTo(0, 0.132, 0.044, 0.085);
    soleShape.quadraticCurveTo(0.048, 0.01, 0.042, -0.095);
    soleShape.quadraticCurveTo(0, -0.112, -0.042, -0.095);

    const soleGeo = trackGeo(
      new THREE.ExtrudeGeometry(soleShape, {
        depth: 0.024,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.004,
        bevelSegments: 3,
      })
    );
    soleGeo.rotateX(Math.PI / 2);
    const soleMesh = enableShadows(new THREE.Mesh(soleGeo, sneakerSoleMat));
    soleMesh.position.set(0, 0.029, 0.0);
    sneakerGroup.add(soleMesh);

    // Sneaker main vamp (matte black with sculpted silhouette)
    const vampGeo = trackGeo(new THREE.SphereGeometry(0.045, 24, 18));
    vampGeo.scale(1.0, 0.72, 2.25);
    const vampMesh = enableShadows(new THREE.Mesh(vampGeo, sneakerUpperMat));
    vampMesh.position.set(0, 0.052, 0.008);
    sneakerGroup.add(vampMesh);

    // Crimson heel counter & side accent panel
    const heelGeo = trackGeo(new THREE.CylinderGeometry(0.039, 0.044, 0.054, 20, 1, false, Math.PI * 0.6, Math.PI * 0.8));
    const heelMesh = enableShadows(new THREE.Mesh(heelGeo, sneakerAccentMat));
    heelMesh.position.set(0, 0.054, -0.045);
    sneakerGroup.add(heelMesh);

    // Padded sneaker tongue & collar
    const collarGeo = trackGeo(new THREE.TorusGeometry(0.036, 0.011, 12, 22));
    collarGeo.rotateX(Math.PI / 2);
    const collarMesh = enableShadows(new THREE.Mesh(collarGeo, sneakerAccentMat));
    collarMesh.position.set(0, 0.078, -0.032);
    sneakerGroup.add(collarMesh);

    // Crisp sneaker laces
    for (let i = 0; i < 3; i++) {
      const lGeo = trackGeo(new THREE.CapsuleGeometry(0.0038, 0.034, 6, 8));
      lGeo.rotateZ(Math.PI / 2);
      const lMesh = new THREE.Mesh(lGeo, laceWhiteMat);
      lMesh.position.set(0, 0.072 - i * 0.009, 0.005 + i * 0.021);
      sneakerGroup.add(lMesh);
    }

    return legPivot;
  };

  const rightLegPivot = buildLeg(-1);
  const leftLegPivot = buildLeg(1);

  // Subtle natural contrapposto stance (slight natural hip/leg shift)
  rightLegPivot.rotation.z = -0.028;
  leftLegPivot.rotation.z = 0.024;

  // Pelvis / hip connector under hoodie hem
  const hipGeo = trackGeo(new THREE.SphereGeometry(0.148, 28, 18));
  hipGeo.scale(1.16, 0.72, 0.82);
  const hipMesh = enableShadows(new THREE.Mesh(hipGeo, pantsMat));
  hipMesh.position.set(0, -0.01, 0);
  pelvisGroup.add(hipMesh);

  // --- Tailored Oversized Red Fleece Hoodie Torso (world y = 0.86 to 1.38) ---
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.0, 0);
  pelvisGroup.add(torsoGroup);

  // Natural anatomical hoodie silhouette (hips -> subtle waist -> bust/chest -> tapered shoulders)
  const hoodieProfile = [
    new THREE.Vector2(0.0, -0.06),
    new THREE.Vector2(0.156, -0.06), // ribbed hem bottom
    new THREE.Vector2(0.172, 0.03),  // lower hoodie drape
    new THREE.Vector2(0.162, 0.16),  // natural waist taper
    new THREE.Vector2(0.174, 0.30),  // chest fullness
    new THREE.Vector2(0.184, 0.41),  // shoulder breadth
    new THREE.Vector2(0.135, 0.475), // trapezius slope
    new THREE.Vector2(0.068, 0.505), // collar opening
  ];
  const hoodieGeo = addClothCreases(trackGeo(new THREE.LatheGeometry(hoodieProfile, 44)), 0.0038);
  hoodieGeo.scale(1.02, 1.0, 0.72);
  const hoodieBody = enableShadows(new THREE.Mesh(hoodieGeo, hoodieMat));
  torsoGroup.add(hoodieBody);

  // Ribbed hoodie hem
  const hemGeo = trackGeo(new THREE.TorusGeometry(0.158, 0.018, 14, 36));
  hemGeo.rotateX(Math.PI / 2);
  hemGeo.scale(1.02, 1.0, 0.72);
  const hemMesh = enableShadows(new THREE.Mesh(hemGeo, hoodieRibMat));
  hemMesh.position.set(0, -0.048, 0);
  torsoGroup.add(hemMesh);

  // Front Kangaroo Pocket with natural seam bevel
  const pocketShape = new THREE.Shape();
  pocketShape.moveTo(-0.098, -0.055);
  pocketShape.lineTo(0.098, -0.055);
  pocketShape.quadraticCurveTo(0.108, -0.055, 0.102, -0.036);
  pocketShape.lineTo(0.072, 0.048);
  pocketShape.quadraticCurveTo(0.066, 0.062, 0.052, 0.062);
  pocketShape.lineTo(-0.052, 0.062);
  pocketShape.quadraticCurveTo(-0.066, 0.062, -0.072, 0.048);
  pocketShape.lineTo(-0.102, -0.036);
  pocketShape.quadraticCurveTo(-0.108, -0.055, -0.098, -0.055);

  const pocketGeo = trackGeo(
    new THREE.ExtrudeGeometry(pocketShape, {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.007,
      bevelSegments: 4,
    })
  );
  const pocketMesh = enableShadows(new THREE.Mesh(pocketGeo, hoodieMat));
  pocketMesh.position.set(0, 0.075, 0.118);
  pocketMesh.rotation.x = -0.05;
  torsoGroup.add(pocketMesh);

  // Subtle woven RiderHub emblem on left chest
  const badgeGeo = trackGeo(new THREE.PlaneGeometry(0.046, 0.046));
  const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
  badgeMesh.position.set(0.082, 0.34, 0.125);
  badgeMesh.rotation.y = 0.32;
  badgeMesh.rotation.x = -0.08;
  torsoGroup.add(badgeMesh);

  // Realistic Draped Hoodie Collar & Hood Resting Behind Shoulders
  const collarTorusGeo = trackGeo(new THREE.TorusGeometry(0.088, 0.032, 18, 36));
  collarTorusGeo.rotateX(Math.PI / 2 + 0.24);
  const collarMesh = enableShadows(new THREE.Mesh(collarTorusGeo, hoodieMat));
  collarMesh.position.set(0, 0.492, -0.014);
  torsoGroup.add(collarMesh);

  const backHoodGeo = addClothCreases(
    trackGeo(new THREE.SphereGeometry(0.115, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.65)),
    0.004
  );
  backHoodGeo.scale(1.16, 0.78, 0.85);
  const backHood = enableShadows(new THREE.Mesh(backHoodGeo, hoodieMat));
  backHood.position.set(0, 0.455, -0.095);
  backHood.rotation.x = -0.62;
  torsoGroup.add(backHood);

  const hoodLiningGeo = trackGeo(new THREE.SphereGeometry(0.096, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52));
  hoodLiningGeo.scale(1.08, 0.68, 0.78);
  const hoodLining = new THREE.Mesh(hoodLiningGeo, hoodieInnerMat);
  hoodLining.position.set(0, 0.465, -0.08);
  hoodLining.rotation.x = -0.52;
  torsoGroup.add(hoodLining);

  // Natural Cotton Drawstrings with Brushed Metal Aglets
  ([-1, 1] as const).forEach((side) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.034, 0.478, 0.082),
      new THREE.Vector3(side * 0.042, 0.405, 0.125),
      new THREE.Vector3(side * 0.036, 0.315, 0.136),
      new THREE.Vector3(side * 0.040, 0.245, 0.134),
    ]);
    const stringGeo = trackGeo(new THREE.TubeGeometry(curve, 18, 0.0046, 8, false));
    const stringMesh = enableShadows(new THREE.Mesh(stringGeo, laceWhiteMat));
    torsoGroup.add(stringMesh);

    const agletGeo = trackGeo(new THREE.CylinderGeometry(0.0052, 0.0052, 0.019, 10));
    const agletMesh = enableShadows(new THREE.Mesh(agletGeo, metalAgletMat));
    agletMesh.position.set(side * 0.040, 0.236, 0.134);
    torsoGroup.add(agletMesh);
  });

  // --- Anatomically Tapered Human Arms & Realistic 5-Finger Sculpted Hands ---
  const buildArm = (side: -1 | 1) => {
    // side = -1 => character's RIGHT arm (viewer's left) — waving arm!
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.192, 0.435, -0.005);
    torsoGroup.add(shoulderPivot);

    // Smooth shoulder cap
    const shoulderCapGeo = trackGeo(new THREE.SphereGeometry(0.056, 22, 18));
    shoulderCapGeo.scale(1.0, 0.96, 0.94);
    const shoulderCap = enableShadows(new THREE.Mesh(shoulderCapGeo, hoodieMat));
    shoulderPivot.add(shoulderCap);

    // Tapered upper arm sleeve (natural length 0.265)
    const upperProfile = [
      new THREE.Vector2(0.041, -0.265),
      new THREE.Vector2(0.046, -0.18),
      new THREE.Vector2(0.052, -0.08),
      new THREE.Vector2(0.054, 0.0),
    ];
    const upperSleeveGeo = addClothCreases(trackGeo(new THREE.LatheGeometry(upperProfile, 24)), 0.0022);
    const upperSleeve = enableShadows(new THREE.Mesh(upperSleeveGeo, hoodieMat));
    shoulderPivot.add(upperSleeve);

    // Elbow Pivot
    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, -0.265, 0);
    shoulderPivot.add(elbowPivot);

    const elbowJointGeo = trackGeo(new THREE.SphereGeometry(0.042, 18, 14));
    const elbowJoint = enableShadows(new THREE.Mesh(elbowJointGeo, hoodieMat));
    elbowPivot.add(elbowJoint);

    // Tapered forearm sleeve (natural length 0.235)
    const forearmProfile = [
      new THREE.Vector2(0.032, -0.225),
      new THREE.Vector2(0.039, -0.15),
      new THREE.Vector2(0.043, -0.06),
      new THREE.Vector2(0.041, 0.0),
    ];
    const forearmGeo = addClothCreases(trackGeo(new THREE.LatheGeometry(forearmProfile, 24)), 0.002);
    const forearm = enableShadows(new THREE.Mesh(forearmGeo, hoodieMat));
    elbowPivot.add(forearm);

    // Ribbed sleeve cuff
    const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.033, 0.029, 0.042, 20));
    const cuff = enableShadows(new THREE.Mesh(cuffGeo, hoodieRibMat));
    cuff.position.set(0, -0.236, 0);
    elbowPivot.add(cuff);

    // Wrist Pivot (starts at end of sleeve cuff)
    const wristPivot = new THREE.Group();
    wristPivot.position.set(0, -0.258, 0);
    elbowPivot.add(wristPivot);

    // Slender human wrist
    const wristGeo = trackGeo(new THREE.CylinderGeometry(0.020, 0.022, 0.026, 16));
    wristGeo.scale(1.12, 1.0, 0.78);
    const wristMesh = enableShadows(new THREE.Mesh(wristGeo, bodySkinMat));
    wristMesh.position.set(0, -0.01, 0);
    wristPivot.add(wristMesh);

    // Anatomically sculpted human palm (flat metacarpal shape, palm faces +Z)
    const palmShape = new THREE.Shape();
    palmShape.moveTo(-0.024, 0.0);
    palmShape.lineTo(0.024, 0.0);
    palmShape.quadraticCurveTo(0.032, -0.032, 0.030, -0.066);
    palmShape.quadraticCurveTo(0.0, -0.072, -0.030, -0.066);
    palmShape.quadraticCurveTo(-0.032, -0.032, -0.024, 0.0);
    const palmGeo = trackGeo(
      new THREE.ExtrudeGeometry(palmShape, {
        depth: 0.011,
        bevelEnabled: true,
        bevelThickness: 0.0055,
        bevelSize: 0.0045,
        bevelSegments: 3,
      })
    );
    palmGeo.translate(0, 0, -0.0055);
    const palmMesh = enableShadows(new THREE.Mesh(palmGeo, bodySkinMat));
    palmMesh.position.set(0, -0.014, 0);
    wristPivot.add(palmMesh);

    // Subtle thumb muscle pad (thenar eminence) on palm front
    const thenarGeo = trackGeo(new THREE.SphereGeometry(0.016, 14, 12));
    thenarGeo.scale(0.85, 1.35, 0.62);
    const thenarMesh = enableShadows(new THREE.Mesh(thenarGeo, bodySkinMat));
    thenarMesh.position.set(side * 0.018, -0.044, 0.006);
    wristPivot.add(thenarMesh);

    // Articulated fingers group (subtle curl in rest, gently open during wave!)
    const fingersPivot = new THREE.Group();
    fingersPivot.position.set(0, -0.078, 0);
    wristPivot.add(fingersPivot);

    // 4 realistically proportioned multi-segment human fingers (index, middle, ring, pinky)
    // For right hand (side = -1): thumb is at -X, so index is at -X and pinky is at +X!
    const fingerSpecs = [
      { x: side * 0.023, len1: 0.030, len2: 0.024, r: 0.0066, splay: side * 0.07 },  // Index
      { x: side * 0.007, len1: 0.034, len2: 0.027, r: 0.0068, splay: side * 0.02 },  // Middle
      { x: side * -0.009, len1: 0.031, len2: 0.024, r: 0.0064, splay: side * -0.03 }, // Ring
      { x: side * -0.024, len1: 0.024, len2: 0.019, r: 0.0056, splay: side * -0.09 }, // Pinky
    ];

    fingerSpecs.forEach((f) => {
      const fBase = new THREE.Group();
      fBase.position.set(f.x, 0, 0);
      fBase.rotation.z = f.splay;
      fingersPivot.add(fBase);

      // Proximal phalanx
      const seg1Geo = trackGeo(new THREE.CapsuleGeometry(f.r, f.len1, 6, 10));
      const seg1 = enableShadows(new THREE.Mesh(seg1Geo, bodySkinMat));
      seg1.position.set(0, -f.len1 * 0.5, 0);
      fBase.add(seg1);

      // Distal phalanx with subtle natural forward curl
      const seg2Geo = trackGeo(new THREE.CapsuleGeometry(f.r * 0.86, f.len2, 6, 10));
      const seg2 = enableShadows(new THREE.Mesh(seg2Geo, bodySkinMat));
      seg2.position.set(0, -f.len1 - f.len2 * 0.45, 0.004);
      seg2.rotation.x = -0.18;
      fBase.add(seg2);
    });

    // Anatomically angled opposable thumb (2 segments)
    const thumbPivot = new THREE.Group();
    thumbPivot.position.set(side * 0.030, -0.044, 0.008);
    thumbPivot.rotation.z = side * 0.56;
    thumbPivot.rotation.x = -0.22;
    wristPivot.add(thumbPivot);

    const tSeg1Geo = trackGeo(new THREE.CapsuleGeometry(0.0076, 0.024, 6, 10));
    const tSeg1 = enableShadows(new THREE.Mesh(tSeg1Geo, bodySkinMat));
    tSeg1.position.set(0, -0.014, 0);
    thumbPivot.add(tSeg1);

    const tSeg2Geo = trackGeo(new THREE.CapsuleGeometry(0.0068, 0.020, 6, 10));
    const tSeg2 = enableShadows(new THREE.Mesh(tSeg2Geo, bodySkinMat));
    tSeg2.position.set(side * -0.003, -0.034, 0.004);
    tSeg2.rotation.z = side * -0.18;
    thumbPivot.add(tSeg2);

    return { shoulderPivot, elbowPivot, wristPivot, fingersPivot };
  };

  const rightArm = buildArm(-1);
  const leftArm = buildArm(1);

  // --- Realistic Slender Neck & Sculpted Human Head (world y = 1.36 to 1.68) ---
  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 0.495, -0.004);
  torsoGroup.add(neckGroup);

  const neckProfile = [
    new THREE.Vector2(0.056, -0.02),
    new THREE.Vector2(0.046, 0.02),
    new THREE.Vector2(0.044, 0.075),
    new THREE.Vector2(0.048, 0.115),
  ];
  const neckGeo = trackGeo(new THREE.LatheGeometry(neckProfile, 24));
  const neckMesh = enableShadows(new THREE.Mesh(neckGeo, bodySkinMat));
  neckGroup.add(neckMesh);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.095, 0.006); // Natural skull-base pivot
  neckGroup.add(headGroup);

  const headCenterY = 0.115;

  // Anatomically sculpted human head mesh with photorealistic face texture
  const headGeo = trackGeo(createSculptedHumanHeadGeometry());
  const headMesh = enableShadows(new THREE.Mesh(headGeo, faceSkinMat));
  headMesh.position.set(0, headCenterY, 0);
  headGroup.add(headMesh);

  // Sculpted natural human ears (tucked gracefully beside hair locks)
  ([-1, 1] as const).forEach((side) => {
    const earGeo = trackGeo(new THREE.SphereGeometry(0.024, 16, 14));
    earGeo.scale(0.42, 1.15, 0.72);
    const earMesh = enableShadows(new THREE.Mesh(earGeo, bodySkinMat));
    earMesh.position.set(side * 0.099, headCenterY - 0.008, -0.008);
    earMesh.rotation.y = side * -0.25;
    headGroup.add(earMesh);
  });

  // --- Proportionally Realistic Human Eyes Sitting Inside Sculpted Orbital Sockets ---
  const buildEye = (side: -1 | 1) => {
    const eyeSocket = new THREE.Group();
    // Recessed neatly inside the sculpted socket cavity!
    eyeSocket.position.set(side * 0.032, headCenterY + 0.005, 0.088);
    headGroup.add(eyeSocket);

    // Realistic proportional human eyeball (radius 0.0155 — NOT giant cartoon orbs!)
    const ballGeo = trackGeo(new THREE.SphereGeometry(0.0158, 28, 22));
    ballGeo.rotateY(-Math.PI / 2);
    const eyeBall = new THREE.Mesh(ballGeo, eyeMat);
    eyeSocket.add(eyeBall);

    // Subtle sculpted lower eyelid rim
    const lowerLidCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.016, -0.001, 0.008),
      new THREE.Vector3(-0.006, -0.008, 0.0155),
      new THREE.Vector3(0.006, -0.008, 0.0155),
      new THREE.Vector3(0.016, -0.001, 0.008),
    ]);
    const lowerLidGeo = trackGeo(new THREE.TubeGeometry(lowerLidCurve, 14, 0.0024, 8, false));
    const lowerLid = new THREE.Mesh(lowerLidGeo, bodySkinMat);
    eyeSocket.add(lowerLid);

    // Upper Eyelid Pivot for natural realistic blinking
    const eyelidPivot = new THREE.Group();
    eyeSocket.add(eyelidPivot);

    const lidGeo = trackGeo(new THREE.SphereGeometry(0.0172, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.50));
    const lidMesh = new THREE.Mesh(lidGeo, bodySkinMat);
    // Natural open human eye angle (slightly hooded upper lid, NOT bug-eyed!)
    lidMesh.rotation.x = -0.58;
    eyelidPivot.add(lidMesh);

    // Delicate dark natural upper lash line
    const lashCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.0165, 0.001, 0.008),
      new THREE.Vector3(-0.007, 0.0095, 0.0155),
      new THREE.Vector3(0.002, 0.0105, 0.0165),
      new THREE.Vector3(0.010, 0.0085, 0.015),
      new THREE.Vector3(0.017, 0.0015, 0.008),
    ]);
    const lashGeo = trackGeo(new THREE.TubeGeometry(lashCurve, 16, 0.0019, 8, false));
    const lashMesh = new THREE.Mesh(lashGeo, lashMat);
    eyelidPivot.add(lashMesh);

    return { eyeBall, eyelidPivot };
  };

  const rightEye = buildEye(-1);
  const leftEye = buildEye(1);

  // --- Realistic Layered Long Flowing Hair (40+ Sculpted Cascading Strands, NO Toy Buns!) ---
  const hairRoot = new THREE.Group();
  hairRoot.position.set(0, headCenterY, 0);
  headGroup.add(hairRoot);

  // Fitted scalp/crown hair cap
  const scalpGeo = trackGeo(new THREE.SphereGeometry(0.112, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.64));
  scalpGeo.scale(0.90, 1.07, 1.01);
  const scalpMesh = enableShadows(new THREE.Mesh(scalpGeo, hairMat));
  scalpMesh.position.set(0, 0.012, -0.009);
  scalpMesh.rotation.x = -0.28;
  hairRoot.add(scalpMesh);

  // Swaying cascading hair group (moves subtly with head/breathing inertia!)
  const hairSwayGroup = new THREE.Group();
  hairRoot.add(hairSwayGroup);

  // Helper to build a smoothly tapered realistic hair lock along a 3D spline
  const addHairLock = (
    points: THREE.Vector3[],
    baseRadius: number,
    parent: THREE.Object3D = hairSwayGroup
  ) => {
    const curve = new THREE.CatmullRomCurve3(points);
    const tubularSegs = 22;
    const radialSegs = 8;
    const geo = trackGeo(new THREE.TubeGeometry(curve, tubularSegs, baseRadius, radialSegs, false));

    // Taper radius softly toward the hair tip & flatten slightly like real ribbon locks
    const posAttr = geo.attributes.position;
    const center = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      curve.getPointAt(t, center);
      // Natural fullness mid-shaft, softly tapering to a fine tip at the end
      const taper = 1.0 - Math.pow(t, 2.2) * 0.78;
      for (let j = 0; j <= radialSegs; j++) {
        const idx = i * (radialSegs + 1) + j;
        v.fromBufferAttribute(posAttr, idx).sub(center);
        v.multiplyScalar(taper);
        // Slight ribbon flattening
        v.z *= 0.72;
        v.add(center);
        posAttr.setXYZ(idx, v.x, v.y, v.z);
      }
    }
    geo.computeVertexNormals();
    const mesh = enableShadows(new THREE.Mesh(geo, hairMat));
    parent.add(mesh);
  };

  // A. Natural center-side parted crown & face-framing curtain locks
  const partX = -0.014;
  // Left & Right front curtain waves framing cheeks naturally (never obscuring eyes!)
  addHairLock(
    [
      new THREE.Vector3(partX, 0.128, 0.032),
      new THREE.Vector3(-0.072, 0.105, 0.078),
      new THREE.Vector3(-0.104, 0.025, 0.078),
      new THREE.Vector3(-0.112, -0.085, 0.068),
      new THREE.Vector3(-0.125, -0.195, 0.074),
      new THREE.Vector3(-0.118, -0.285, 0.088),
    ],
    0.024
  );
  addHairLock(
    [
      new THREE.Vector3(partX + 0.008, 0.128, 0.035),
      new THREE.Vector3(0.065, 0.108, 0.082),
      new THREE.Vector3(0.102, 0.032, 0.080),
      new THREE.Vector3(0.114, -0.080, 0.066),
      new THREE.Vector3(0.128, -0.195, 0.078),
      new THREE.Vector3(0.122, -0.295, 0.095),
    ],
    0.025
  );

  // Soft wispy temple face-framing tendrils
  addHairLock(
    [
      new THREE.Vector3(-0.055, 0.112, 0.072),
      new THREE.Vector3(-0.090, 0.055, 0.086),
      new THREE.Vector3(-0.096, -0.025, 0.076),
      new THREE.Vector3(-0.088, -0.105, 0.062),
    ],
    0.015
  );
  addHairLock(
    [
      new THREE.Vector3(0.055, 0.114, 0.074),
      new THREE.Vector3(0.090, 0.058, 0.088),
      new THREE.Vector3(0.096, -0.025, 0.076),
      new THREE.Vector3(0.088, -0.110, 0.064),
    ],
    0.015
  );

  // B. Lush multi-layered flowing hair cascading around sides & down the back past shoulders
  const backStrandCount = 26;
  for (let i = 0; i < backStrandCount; i++) {
    const frac = i / (backStrandCount - 1); // 0..1 around back from left-side to right-side
    // Wrap from side-front around the back (-Z) to opposite side
    const theta = Math.PI * 0.42 + frac * Math.PI * 1.16; // ~75° to ~285° => full back + sides
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta); // negative at back!

    const startX = sinT * 0.088;
    const startZ = cosT * 0.092;
    const midOut = 0.118 + (i % 3) * 0.007;
    const waveX = Math.sin(i * 1.9) * 0.014;
    const lenDrop = -0.26 - (i % 4) * 0.028;

    // Strands near the shoulders drape slightly forward over the hoodie collar!
    const isSideStrand = Math.abs(sinT) > 0.78;
    const endZ = isSideStrand ? startZ + 0.045 : cosT * 0.145 - 0.025;
    const endX = sinT * (isSideStrand ? 0.142 : 0.135) + waveX;

    addHairLock(
      [
        new THREE.Vector3(partX + sinT * 0.025, 0.125, -0.005 + cosT * 0.025),
        new THREE.Vector3(startX, 0.082, startZ),
        new THREE.Vector3(sinT * midOut, -0.02, cosT * midOut - 0.008),
        new THREE.Vector3(sinT * (midOut + 0.012) + waveX * 0.6, -0.14, (cosT * midOut + endZ) * 0.5),
        new THREE.Vector3(endX, lenDrop, endZ),
      ],
      0.021 + (i % 3) * 0.003
    );
  }

  // C. Additional soft upper-layer volume strands for rich realistic hair depth
  for (let i = 0; i < 12; i++) {
    const frac = i / 11;
    const theta = Math.PI * 0.55 + frac * Math.PI * 0.90;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    addHairLock(
      [
        new THREE.Vector3(partX + sinT * 0.018, 0.131, cosT * 0.018),
        new THREE.Vector3(sinT * 0.102, 0.072, cosT * 0.106),
        new THREE.Vector3(sinT * 0.128, -0.055, cosT * 0.132),
        new THREE.Vector3(sinT * 0.136, -0.195 - (i % 2) * 0.035, cosT * 0.150),
      ],
      0.018
    );
  }

  return {
    root,
    bodyRoot,
    pelvisGroup,
    torsoGroup,
    neckGroup,
    headGroup,
    leftEyeBall: leftEye.eyeBall,
    rightEyeBall: rightEye.eyeBall,
    leftEyelidPivot: leftEye.eyelidPivot,
    rightEyelidPivot: rightEye.eyelidPivot,
    hairSwayGroup,
    rightShoulderPivot: rightArm.shoulderPivot,
    rightElbowPivot: rightArm.elbowPivot,
    rightWristPivot: rightArm.wristPivot,
    rightFingersPivot: rightArm.fingersPivot,
    leftShoulderPivot: leftArm.shoulderPivot,
    leftElbowPivot: leftArm.elbowPivot,
    leftWristPivot: leftArm.wristPivot,
    leftLegPivot,
    rightLegPivot,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
