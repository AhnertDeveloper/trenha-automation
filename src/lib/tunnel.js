// ═══════════════════════════════════════════════════════
//  TUNNEL — fragmentos do túnel 3D compartilhados entre
//  o Scrollytelling (herói fixo) e o BottomBackdrop (fundo).
//  Cada componente cria o seu próprio objeto de uniforms e
//  passa para os builders — nada aqui é global nem stateful.
// ═══════════════════════════════════════════════════════
import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DodecahedronGeometry, DoubleSide, EdgesGeometry, Float32BufferAttribute, Group, IcosahedronGeometry, Line, LineBasicMaterial, LineSegments, MathUtils, Mesh, MeshBasicMaterial, OctahedronGeometry, Points, PointsMaterial, QuadraticBezierCurve3, Quaternion, RepeatWrapping, SRGBColorSpace, ShaderMaterial, Sprite, SpriteMaterial, TorusGeometry, TubeGeometry, Vector3 } from 'three';

export const C = { cyan: 0x59e3ff, ice: 0xbff4ff, amber: 0xffb454, matrix: 0x00ff9c };

// ── texturas em canvas ───────────────────────────────────
export function binaryTexture() {
  const w = 2048, h = 64;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.font = '600 44px ui-monospace, Menlo, Consolas, monospace';
  ctx.textBaseline = 'middle';
  let x = 8;
  while (x < w - 30) {
    const run = 4 + Math.floor(Math.random() * 14);
    let s = '';
    for (let i = 0; i < run; i++) s += Math.random() < 0.5 ? '0' : '1';
    const bright = Math.random();
    ctx.fillStyle = `rgba(${200 + bright * 55}, 248, 255, ${0.45 + bright * 0.55})`;
    ctx.shadowColor = 'rgba(89, 227, 255, 0.9)';
    ctx.shadowBlur = 10;
    ctx.fillText(s, x, h / 2);
    x += ctx.measureText(s).width + 18 + Math.random() * 60;
  }
  const tex = new CanvasTexture(c);
  tex.wrapS = RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export function glowTexture(inner, outer) {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = s; c.height = s;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, inner);
  g.addColorStop(0.5, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

// ── túnel: fibras de vidro ───────────────────────────────
export const fiberShader = {
  vertexShader: /* glsl */ `
    attribute float aSeed;
    varying vec2 vUv;
    varying float vRim;
    varying float vSeed;
    void main() {
      vUv = uv;
      vSeed = aSeed;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vec3 n = normalize(normalMatrix * normal);
      vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform float uOpacity;
    varying vec2 vUv;
    varying float vRim;
    varying float vSeed;
    void main() {
      float x = vUv.x;
      float rim = pow(vRim, 2.4);
      float f = fract(x * (3.0 + vSeed * 5.0) - uTime * (0.5 + vSeed * 0.9) - vSeed * 13.0);
      float pulse = smoothstep(0.0, 0.015, f) * smoothstep(0.22, 0.0, f);
      vec3 cool = mix(vec3(0.35, 0.85, 1.0), vec3(0.75, 0.97, 1.0), vSeed);
      vec3 warm = vec3(1.0, 0.68, 0.32);
      vec3 col = mix(cool, warm, step(0.86, vSeed));
      float body = rim * 0.42 + 0.015;
      float light = body + pulse * (0.6 + rim * 1.1);
      float fade = smoothstep(0.0, 0.3, x) * (1.0 - smoothstep(0.88, 1.0, x));
      gl_FragColor = vec4(col * light * fade * uOpacity, 1.0);
    }`,
};

export function fiberCurve(angle, r0, twist, zFar, zNear) {
  const pts = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const a = angle + twist * t * t;
    const r = r0 * (0.12 + 0.88 * Math.pow(t, 1.6));
    pts.push(new Vector3(Math.cos(a) * r, Math.sin(a) * r, MathUtils.lerp(zFar, zNear, t)));
  }
  return new CatmullRomCurve3(pts);
}

export function buildFibers(group, uniforms, {
  count = 64,
  tubeSegments = 140,
  radialSegments = 10,
  r0Min = 3.2,
  r0Range = 7.5,
  radiusMin = 0.02,
  radiusRange = 0.07,
} = {}) {
  const mat = new ShaderMaterial({
    uniforms,
    vertexShader: fiberShader.vertexShader,
    fragmentShader: fiberShader.fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  });
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
    const r0 = r0Min + Math.random() * r0Range;
    const curve = fiberCurve(angle, r0, (Math.random() - 0.5) * 0.9, -95, 14);
    const geo = new TubeGeometry(curve, tubeSegments, radiusMin + Math.random() * radiusRange, radialSegments, false);
    const seed = Math.random();
    geo.setAttribute('aSeed', new BufferAttribute(new Float32Array(geo.attributes.position.count).fill(seed), 1));
    group.add(new Mesh(geo, mat));
  }
}

// ── túnel: faixas de binário ─────────────────────────────
export function ribbonGeometry(curve, halfWidth, segments) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPoint(t);
    const rl = Math.hypot(p.x, p.y) || 1;
    const tx = -p.y / rl, ty = p.x / rl;
    pos.push(p.x - tx * halfWidth, p.y - ty * halfWidth, p.z, p.x + tx * halfWidth, p.y + ty * halfWidth, p.z);
    uv.push(t, 0, t, 1);
    if (i < segments) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function buildBinaryBands(group, uniforms, {
  count = 26,
  map = binaryTexture(),
  r0Min = 4.5,
  r0Range = 8,
  tintAmberP = 0.15,
} = {}) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r0 = r0Min + Math.random() * r0Range;
    const curve = fiberCurve(angle, r0, (Math.random() - 0.5) * 0.5, -90, 12);
    const mat = new ShaderMaterial({
      uniforms: {
        uTime: uniforms.uTime,
        uOpacity: uniforms.uOpacity,
        uMap: { value: map },
        uRepeat: { value: 3 + Math.random() * 4 },
        uSpeed: { value: 0.03 + Math.random() * 0.05 },
        uOffset: { value: Math.random() },
        uTint: { value: new Color(Math.random() < tintAmberP ? C.amber : C.ice) },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uTime, uOpacity, uRepeat, uSpeed, uOffset;
        uniform vec3 uTint;
        varying vec2 vUv;
        void main() {
          vec4 t = texture2D(uMap, vec2(vUv.x * uRepeat - uTime * uSpeed * 6.0 + uOffset, vUv.y));
          float fade = smoothstep(0.05, 0.35, vUv.x) * (1.0 - smoothstep(0.62, 0.88, vUv.x));
          gl_FragColor = vec4(t.rgb * uTint * t.a * fade * min(1.0, uOpacity * 1.6), 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
    });
    group.add(new Mesh(ribbonGeometry(curve, 0.22 + Math.random() * 0.25, 120), mat));
  }
}

// ── rastros de luz (warp) ────────────────────────────────
export function buildStreaks(group, {
  count = 520,
  rMin = 0.8,
  rRange = 11,
  speedMin = 0.6,
  speedRange = 1.4,
  opacity = 0.45,
} = {}) {
  const data = new Float32Array(count * 4); // ângulo, raio, z, velocidade
  const pos = new Float32Array(count * 6);
  const col = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    data[i * 4] = Math.random() * Math.PI * 2;
    data[i * 4 + 1] = rMin + Math.pow(Math.random(), 0.7) * rRange;
    data[i * 4 + 2] = -95 + Math.random() * 105;
    data[i * 4 + 3] = speedMin + Math.random() * speedRange;
    const warm = Math.random() < 0.18;
    const c = new Color(warm ? C.amber : Math.random() < 0.5 ? C.cyan : C.ice);
    col.set([c.r, c.g, c.b, 0, 0, 0], i * 6);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('color', new BufferAttribute(col, 3));
  const lines = new LineSegments(
    geo,
    new LineBasicMaterial({ vertexColors: true, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending })
  );
  lines.frustumCulled = false;
  group.add(lines);
  return { lines, data };
}

// ── núcleo de partículas no ponto de fuga ─────────────────
export function buildCore(group, { count = 2600, size = 0.16, opacity = 0.9 } = {}) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const c1 = new Color(C.ice), c2 = new Color(C.amber);
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 2.2) * 9;
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r * 1.4;
    pos[i * 3 + 1] = Math.sin(a) * r * 0.8;
    pos[i * 3 + 2] = -88 + (Math.random() - 0.5) * 30;
    const c = Math.random() < 0.22 ? c2 : c1;
    col.set([c.r, c.g, c.b], i * 3);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('color', new BufferAttribute(col, 3));
  const corePoints = new Points(
    geo,
    new PointsMaterial({ size, vertexColors: true, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending })
  );
  group.add(corePoints);

  const coreGlow = new Sprite(new SpriteMaterial({
    map: glowTexture('rgba(150,230,255,0.75)', 'rgba(40,120,200,0.22)'),
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  }));
  coreGlow.position.set(0, 0, -85);
  coreGlow.scale.setScalar(34);
  group.add(coreGlow);

  const coreGlowWarm = new Sprite(new SpriteMaterial({
    map: glowTexture('rgba(255,200,140,0.8)', 'rgba(255,140,60,0.15)'),
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  }));
  coreGlowWarm.position.set(0, 0, -80);
  coreGlowWarm.scale.setScalar(9);
  group.add(coreGlowWarm);

  return { corePoints, coreGlow, coreGlowWarm };
}

export function labelSprite(text, color) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.font = '600 54px ui-monospace, Menlo, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const hex = '#' + color.toString(16).padStart(6, '0');
  ctx.shadowColor = hex;
  ctx.shadowBlur = 18;
  ctx.fillStyle = hex;
  ctx.fillText(text, 256, 64);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillText(text, 256, 64);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  const sp = new Sprite(new SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(2.4, 0.6, 1);
  return sp;
}

// ── objeto MCP: casca de dodecaedro + nós + conexões ────
// Construído uma vez e reutilizado por scrollytelling e pelas
// demonstrações do MCP. Retorna { group, fragments, nodes, links,
// core, coreHalo, glassMat, edgeMat, SEG }.
export function buildMCPCore(scene, { radius = 2.1, SEG = 64 } = {}) {
  const group = new Group();
  group.position.set(0, 0, -6);

  // 12 fragmentos: as faces do dodecaedro, cada uma vira uma peça solta
  const base = new DodecahedronGeometry(radius, 0);
  const p = base.attributes.position;
  const faces = new Map();
  for (let tri = 0; tri < p.count / 3; tri++) {
    const a = new Vector3().fromBufferAttribute(p, tri * 3);
    const b = new Vector3().fromBufferAttribute(p, tri * 3 + 1);
    const c = new Vector3().fromBufferAttribute(p, tri * 3 + 2);
    const n = new Vector3().subVectors(c, b).cross(new Vector3().subVectors(a, b)).normalize();
    const key = [n.x, n.y, n.z].map((v) => v.toFixed(2)).join(',');
    if (!faces.has(key)) faces.set(key, { normal: n, verts: [] });
    faces.get(key).verts.push(a, b, c);
  }

  const glassMat = new ShaderMaterial({
    uniforms: { uOpacity: { value: 1 }, uColor: { value: new Color(C.cyan) } },
    vertexShader: /* glsl */ `
      varying float vRim;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vRim;
      void main() {
        float rim = pow(vRim, 2.2);
        vec3 col = mix(vec3(0.01, 0.03, 0.05), uColor * 1.6, rim);
        gl_FragColor = vec4(col, (0.82 + rim * 0.18) * uOpacity);
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  });
  const edgeMat = new LineBasicMaterial({ color: 0xd8fbff, transparent: true, opacity: 1, depthWrite: false });

  const fragments = [];
  for (const { normal, verts } of faces.values()) {
    const center = verts.reduce((s, v) => s.add(v), new Vector3()).divideScalar(verts.length);
    const g = new BufferGeometry().setFromPoints(verts.map((v) => v.clone().sub(center)));
    g.computeVertexNormals();
    const mesh = new Mesh(g, glassMat);
    mesh.add(new LineSegments(new EdgesGeometry(g, 10), edgeMat));
    const scatter = normal.clone().multiplyScalar(7 + Math.random() * 6)
      .add(new Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4));
    fragments.push({
      mesh,
      home: center.clone(),
      normal,
      scatter,
      spin: new Vector3(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3),
    });
    group.add(mesh);
  }

  // núcleo: o "servidor" aceso dentro da casca
  const core = new Mesh(new IcosahedronGeometry(0.55, 2), new MeshBasicMaterial({ color: 0xe8fbff }));
  group.add(core);
  const coreHalo = new Sprite(new SpriteMaterial({
    map: glowTexture('rgba(120,235,255,0.9)', 'rgba(0,255,156,0.18)'),
    transparent: true, depthWrite: false, blending: AdditiveBlending,
  }));
  coreHalo.scale.setScalar(5.5);
  group.add(coreHalo);

  // nós: host, client, LLM, tools, resources, prompts
  const NODES = [
    { label: 'host', color: 0x59e3ff },
    { label: 'client', color: 0x59e3ff },
    { label: 'LLM', color: 0xffc46b },
    { label: 'tools', color: 0x00ff9c },
    { label: 'resources', color: 0x00ff9c },
    { label: 'prompts', color: 0x00ff9c },
  ];
  const nodes = NODES.map((n, i) => {
    const a = (i / NODES.length) * Math.PI * 2 + 0.3;
    const home = new Vector3(Math.cos(a) * 5.4, Math.sin(a) * 3.2, Math.sin(a * 2) * 1.2);
    const holder = new Group();
    const dot = new Mesh(new OctahedronGeometry(0.2, 0), new MeshBasicMaterial({ color: n.color }));
    const ring = new Mesh(
      new TorusGeometry(0.42, 0.012, 6, 48),
      new MeshBasicMaterial({ color: n.color, transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false })
    );
    const label = labelSprite(n.label, n.color);
    label.position.set(0, -0.75, 0);
    holder.add(dot, ring, label);
    group.add(holder);
    return { holder, dot, ring, label, home, far: home.clone().multiplyScalar(3.2).add(new Vector3(0, 0, 6)) };
  });

  // conexões: do núcleo até cada nó e entre nós vizinhos; desenhadas pelo progresso (drawRange)
  const links = [];
  const addLink = (from, to, color, delay) => {
    const geo = new BufferGeometry().setFromPoints(new Array(SEG + 1).fill(0).map(() => new Vector3()));
    const line = new Line(geo, new LineBasicMaterial({ color, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false }));
    line.frustumCulled = false;
    group.add(line);
    const packet = new Sprite(new SpriteMaterial({
      map: glowTexture('rgba(255,255,255,0.9)', 'rgba(89,227,255,0.3)'),
      color, transparent: true, depthWrite: false, blending: AdditiveBlending,
    }));
    packet.scale.setScalar(0.45);
    group.add(packet);
    links.push({ line, packet, from, to, delay, curve: new QuadraticBezierCurve3(), speed: 0.25 + Math.random() * 0.35, phase: Math.random() });
  };
  nodes.forEach((n, i) => addLink(null, n, NODES[i].color, i * 0.08));
  nodes.forEach((n, i) => addLink(n, nodes[(i + 1) % nodes.length], C.cyan, 0.5 + i * 0.05));

  scene.add(group);
  return { group, fragments, nodes, links, core, coreHalo, glassMat, edgeMat, SEG };
}

// ── movimento do núcleo do MCP (estado herdado do scroll ou do demo) ─
const tmpA = new Vector3(), tmpB = new Vector3(), tmpC = new Vector3();
const faceQ = new Quaternion();
const lerpN = (a, b, t) => a + (b - a) * t;
const smooth01 = (a, b, t) => {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

export function updateMCPCore(mcp, { assemble, build, explode, calm, orbit }, t, camera) {
  const g = mcp.group;
  g.position.z = lerpN(-6, -2.2, orbit) - explode * 1.5 - calm * 3.5;
  g.position.x = lerpN(1.6, -1.4, orbit) * (1 - calm) + (1 - assemble) * 1.2;
  g.rotation.y = t * 0.12 + orbit * Math.PI * 1.1 + explode * 0.6;
  g.rotation.x = Math.sin(t * 0.3) * 0.12 + orbit * 0.35 - calm * 0.25;
  g.scale.setScalar(lerpN(0.85, 1.0, assemble) * (1 - calm * 0.25));

  for (const f of mcp.fragments) {
    const scatterK = (1 - assemble) + explode * 1.4;
    tmpA.copy(f.home).addScaledVector(f.scatter, scatterK);
    f.mesh.position.copy(tmpA);
    f.mesh.position.addScaledVector(f.normal, Math.sin(t * 1.4 + f.home.x) * 0.04 * assemble);
    f.mesh.rotation.set(f.spin.x * scatterK, f.spin.y * scatterK, f.spin.z * scatterK);
  }
  mcp.glassMat.uniforms.uOpacity.value = lerpN(0.5, 1, assemble) * (1 - explode * 0.5);
  mcp.edgeMat.opacity = lerpN(0.5, 1, assemble);

  const pulse = 1 + Math.sin(t * 2.2) * 0.06;
  mcp.core.scale.setScalar((0.4 + 0.6 * assemble) * pulse * (1 + explode * 0.6));
  mcp.coreHalo.scale.setScalar((3 + assemble * 3) * pulse + explode * 6);
  mcp.coreHalo.material.opacity = 0.35 + assemble * 0.5 + explode * 0.3;

  // anéis dos nós sempre de frente para a câmera, descontando a rotação do grupo
  g.updateMatrixWorld();
  g.getWorldQuaternion(faceQ).invert().multiply(camera.quaternion);
  for (const n of mcp.nodes) {
    const k = Math.max(0, Math.min(1, assemble * 1.1)) * (1 - explode);
    n.holder.position.lerpVectors(n.far, n.home, k);
    n.holder.position.y += Math.sin(t * 0.9 + n.home.x) * 0.12;
    n.holder.quaternion.copy(faceQ);
    n.dot.rotation.set(t * 1.3, t, 0);
    n.ring.scale.setScalar(1 + Math.sin(t * 2 + n.home.y) * 0.08);
    n.label.material.opacity = smooth01(0.1, 0.25, assemble) * (1 - explode);
  }

  for (const l of mcp.links) {
    if (l.from) tmpA.copy(l.from.holder.position);
    else tmpA.set(0, 0, 0);
    tmpB.copy(l.to.holder.position);
    tmpC.addVectors(tmpA, tmpB).multiplyScalar(0.5);
    tmpC.z += l.from ? 1.6 : 2.4;
    l.curve.v0.copy(tmpA); l.curve.v1.copy(tmpC); l.curve.v2.copy(tmpB);
    const arr = l.line.geometry.attributes.position.array;
    for (let i = 0; i <= mcp.SEG; i++) {
      l.curve.getPoint(i / mcp.SEG, tmpA);
      arr[i * 3] = tmpA.x; arr[i * 3 + 1] = tmpA.y; arr[i * 3 + 2] = tmpA.z;
    }
    l.line.geometry.attributes.position.needsUpdate = true;
    const drawn = Math.max(0, Math.min(1, (build - l.delay * 0.6) / 0.45)) * (1 - explode);
    l.line.geometry.setDrawRange(0, Math.floor(drawn * mcp.SEG) + (drawn > 0 ? 1 : 0));
    l.line.material.opacity = 0.85 * (1 - explode);
    // pacote de dados correndo pela conexão já desenhada
    const u = (t * l.speed + l.phase) % 1;
    l.curve.getPoint(Math.min(u, drawn), l.packet.position);
    l.packet.material.opacity = drawn > 0.98 ? 1 - explode : 0;
  }

}

// ── túnel das ferramentas: um cubo de energia por tool ───
// A câmera voa por um caminho suave e atravessa cada cubo na
// ordem das demonstrações; correntes de energia seguem o mesmo
// caminho e terminam no núcleo do MCP. `f` (0 → n-1) é a posição
// fracionária do scroll entre as demos.
const TOOL_SPACING = 13;
const TOOL_VIEW = 7.5;     // distância da câmera até o cubo enquadrado
const CUBE = 3.4;

export const toolPath = (z, out = new Vector3()) => {
  const k = -z / TOOL_SPACING;
  return out.set(Math.sin(k * 1.3) * 1.5, Math.cos(k * 0.9) * 0.9 - 0.9, z);
};

function toolLabel(number, text, color) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 220;
  const ctx = c.getContext('2d');
  const hex = '#' + color.toString(16).padStart(6, '0');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 44px ui-monospace, Menlo, Consolas, monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillText(number, 512, 46);
  ctx.font = '700 84px ui-monospace, Menlo, Consolas, monospace';
  ctx.shadowColor = hex;
  ctx.shadowBlur = 26;
  ctx.fillStyle = hex;
  ctx.fillText(text, 512, 140);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(225,245,240,0.7)';
  ctx.fillText(text, 512, 140);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  const sp = new Sprite(new SpriteMaterial({ map: tex, color: 0xa8b8b4, transparent: true, depthWrite: false }));
  sp.scale.set(4.6, 1, 1);
  return sp;
}

export function buildToolTunnel(scene, tools) {
  const group = new Group();
  const stations = tools.map((_, i) => toolPath(-i * TOOL_SPACING));
  const zStart = TOOL_VIEW + 6;
  const zEnd = -(tools.length - 1) * TOOL_SPACING - 16;

  // cubos: arestas acesas + halo externo + núcleo da tool + rótulo
  const boxEdges = new EdgesGeometry(new BoxGeometry(CUBE, CUBE, CUBE));
  const haloEdges = new EdgesGeometry(new BoxGeometry(CUBE * 1.06, CUBE * 1.06, CUBE * 1.06));
  const cubes = tools.map((tool, i) => {
    const holder = new Group();
    holder.position.copy(stations[i]);
    const edgeMat = new LineBasicMaterial({ color: tool.color, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false });
    const haloMat = new LineBasicMaterial({ color: tool.color, transparent: true, opacity: 0.25, blending: AdditiveBlending, depthWrite: false });
    const frame = new Group();
    frame.add(new LineSegments(boxEdges, edgeMat), new LineSegments(haloEdges, haloMat));
    const corners = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
      const s = new Sprite(new SpriteMaterial({
        map: glowTexture('rgba(255,255,255,0.9)', 'rgba(89,227,255,0.25)'),
        color: tool.color, transparent: true, depthWrite: false, blending: AdditiveBlending,
      }));
      s.position.set(x * CUBE / 2, y * CUBE / 2, z * CUBE / 2);
      s.scale.setScalar(0.5);
      frame.add(s);
      corners.push(s);
    }
    const heart = new Mesh(
      new IcosahedronGeometry(0.42, 1),
      new MeshBasicMaterial({ color: tool.color, wireframe: true, transparent: true, opacity: 0.9 })
    );
    const glow = new Sprite(new SpriteMaterial({
      map: glowTexture('rgba(200,250,255,0.8)', 'rgba(0,255,156,0.18)'),
      color: tool.color, transparent: true, depthWrite: false, blending: AdditiveBlending,
    }));
    glow.scale.setScalar(2.6);
    const label = toolLabel(tool.number, tool.tool, tool.color);
    label.position.set(0, CUBE / 2 + 0.85, CUBE / 2);
    holder.add(frame, heart, glow, label);
    group.add(holder);
    return { holder, frame, edgeMat, haloMat, corners, heart, glow, label, base: stations[i].clone() };
  });

  // correntes de energia: fios em hélice ao redor do caminho, com pacotes correndo
  const STRANDS = 6, SEG = 260, PACKETS = 10, TRAIL = 5;
  const strandColors = [C.cyan, C.matrix, C.cyan, C.ice, C.matrix, C.cyan];
  const p = new Vector3();
  const strandPoint = (s, z, out) => {
    const a = (s / STRANDS) * Math.PI * 2 + z * 0.12;
    const r = 1.7 + Math.sin(z * 0.21 + s) * 0.3;
    toolPath(z, out);
    out.x += Math.cos(a) * r;
    out.y += Math.sin(a) * r;
    return out;
  };
  const strands = [];
  for (let s = 0; s < STRANDS; s++) {
    const pts = [];
    for (let i = 0; i <= SEG; i++) pts.push(strandPoint(s, lerpN(zStart, zEnd, i / SEG), new Vector3()));
    const line = new Line(
      new BufferGeometry().setFromPoints(pts),
      new LineBasicMaterial({ color: strandColors[s], transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false })
    );
    line.frustumCulled = false;
    group.add(line);
    const packets = [];
    for (let k = 0; k < PACKETS; k++) {
      // cabeça + rastro: sprites atrás da cabeça, cada vez menores e mais fracos
      const trail = [];
      for (let j = 0; j < TRAIL; j++) {
        const sp = new Sprite(new SpriteMaterial({
          map: glowTexture('rgba(255,255,255,0.95)', 'rgba(89,227,255,0.35)'),
          color: strandColors[s], transparent: true, depthWrite: false, blending: AdditiveBlending,
        }));
        sp.scale.setScalar(0.5 * (1 - j / TRAIL));
        group.add(sp);
        trail.push(sp);
      }
      packets.push({ trail, phase: (k + Math.random() * 0.6) / PACKETS });
    }
    strands.push({ s, line, packets, speed: 0.035 + Math.random() * 0.02 });
  }

  // poeira de dados ao longo do túnel
  const DUST = 900;
  const dust = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    const z = lerpN(zStart, zEnd, Math.random());
    toolPath(z, p);
    const a = Math.random() * Math.PI * 2, r = 2.5 + Math.random() * 7;
    dust.set([p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * 0.7, z], i * 3);
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dust, 3));
  group.add(new Points(dustGeo, new PointsMaterial({
    size: 0.06, color: C.ice, transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending,
  })));

  scene.add(group);
  return { group, cubes, strands, strandPoint, zStart, zEnd, end: toolPath(zEnd + 12) };
}

const camAt = new Vector3(), camLook = new Vector3();
export function updateToolTunnel(tt, f, t, camera, mouse = { x: 0, y: 0 }) {
  // câmera: enquadra o cubo i em f = i e o atravessa a caminho do próximo
  const zc = -f * TOOL_SPACING + TOOL_VIEW;
  toolPath(zc, camAt);
  toolPath(zc - 6, camLook);
  camera.position.set(camAt.x + mouse.x * 0.6, camAt.y - mouse.y * 0.4, zc);
  camera.lookAt(camLook.x + mouse.x * 0.25, camLook.y - mouse.y * 0.15, camLook.z);
  camera.rotateZ(Math.sin(t * 0.25) * 0.015 + (f % 1) * 0.08 * Math.sin(f * Math.PI));

  tt.cubes.forEach((c, i) => {
    const near = 1 - Math.min(1, Math.abs(f - i));                 // 1 quando enquadrado
    const inside = Math.max(0, 1 - Math.abs(zc - c.base.z) / (CUBE * 0.9)); // câmera atravessando
    c.holder.position.y = c.base.y + Math.sin(t * 0.8 + i) * 0.12;
    c.frame.rotation.z = Math.sin(t * 0.3 + i) * 0.05;
    c.heart.rotation.set(t * 0.7, t * 0.9 + i, 0);
    const pulse = 1 + Math.sin(t * 2.4 + i) * 0.08;
    c.heart.scale.setScalar((0.8 + near * 0.5) * pulse);
    c.glow.scale.setScalar((1.8 + near * 1.6) * pulse);
    c.glow.material.opacity = 0.35 + near * 0.55 - inside * 0.5;
    c.edgeMat.opacity = 0.35 + near * 0.55 + inside * 0.6;
    c.haloMat.opacity = 0.1 + near * 0.3 + inside * 0.5;
    for (const s of c.corners) s.scale.setScalar(0.35 + near * 0.3 + inside * 0.5);
    // rótulo some ao entrar no cubo para não cobrir a câmera
    c.label.material.opacity = (0.25 + near * 0.75) * (1 - inside);
  });

  for (const st of tt.strands) {
    for (const k of st.packets) {
      const u = (k.phase + t * st.speed) % 1;
      const fade = Math.min(1, u * 8, (1 - u) * 8);
      k.trail.forEach((sp, j) => {
        const uj = Math.max(0, u - j * 0.0035);
        tt.strandPoint(st.s, lerpN(tt.zStart, tt.zEnd, uj), sp.position);
        sp.material.opacity = fade * (1 - j / k.trail.length);
      });
    }
  }
}
