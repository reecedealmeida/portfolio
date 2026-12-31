import * as T from 'three';
import { box, cyl, group, paintTexture, seeded, strut, turned, type Mats, type Vec } from './kit';

/** A detailed single-board computer, about 0.6 wide, facing +z. */
export function flightComputer(m: Mats) {
  const g = group(box(0.62, 0.42, 0.016, m.pcb, [0, 0, 0], 0.008));
  g.add(box(0.46, 0.036, 0.02, m.black, [-0.05, 0.18, 0.016], 0.002));
  for (let i = 0; i < 20; i++) for (const r of [0, 1]) g.add(box(0.006, 0.006, 0.05, m.gold, [-0.265 + i * 0.0226, 0.171 + r * 0.018, 0.034], 0.001));
  g.add(box(0.12, 0.12, 0.018, m.alu, [-0.06, 0, 0.016], 0.004), box(0.07, 0.1, 0.012, m.black, [0.07, 0.02, 0.013], 0.003));
  g.add(box(0.05, 0.05, 0.012, m.black, [-0.19, 0.07, 0.013], 0.003), box(0.06, 0.045, 0.012, m.black, [-0.2, -0.05, 0.013], 0.003));
  for (const y of [0.13, 0.005, -0.12]) g.add(box(0.12, 0.1, 0.09, m.alu, [0.27, y, 0.052], 0.004), box(0.004, 0.075, 0.06, m.black, [0.332, y, 0.052], 0.001));
  for (const x of [-0.24, -0.14, -0.05]) g.add(box(0.06, 0.05, 0.026, m.alu, [x, -0.2, 0.02], 0.004));
  const rand = seeded(4);
  for (let i = 0; i < 46; i++) g.add(box(0.008 + rand() * 0.01, 0.007, 0.007, rand() > 0.5 ? m.black : m.gold, [-0.28 + rand() * 0.46, -0.15 + rand() * 0.29, 0.011], 0.001));
  for (const [x, y] of [[-0.29, 0.185], [-0.29, -0.185], [0.17, 0.185], [0.17, -0.185]]) g.add(cyl(0.013, 0.013, 0.03, m.gold, [x, y, 0], 16).rotateX(Math.PI / 2));
  g.add(box(0.012, 0.012, 0.012, m.green, [-0.29, -0.12, 0.014], 0.002));
  return g;
}

export const R = 0.36;
/** The avionics bay of the 2025 rocket: a door that slides off, and the electronics behind it. */
export function avionics(m: Mats) {
  const door = new T.Group(), sled = new T.Group(), open = 1.9;
  door.add(cyl(R + 0.002, R + 0.002, 1.3, m.paint, [0, 6.95, 0], 32, true, -open / 2, open));
  for (const y of [6.36, 7.54]) for (const a of [-0.8, 0.8]) door.add(cyl(0.012, 0.012, 0.012, m.steel, [Math.sin(a) * (R + 0.004), y, Math.cos(a) * (R + 0.004)], 10).rotateX(Math.PI / 2));
  const pi = flightComputer(m);
  pi.rotation.z = Math.PI / 2;
  pi.position.set(0, 6.88, 0.05);
  pi.scale.setScalar(1.02);
  sled.add(box(0.5, 1.24, 0.02, m.carbon, [0, 6.95, 0], 0.01), pi);
  for (const x of [-0.27, 0.27]) sled.add(cyl(0.012, 0.012, 1.3, m.steel, [x, 6.95, 0], 10));
  sled.add(box(0.15, 0.13, 0.014, m.blue, [-0.12, 7.4, 0.04], 0.004), box(0.03, 0.03, 0.014, m.alu, [-0.12, 7.4, 0.052], 0.003));
  sled.add(box(0.17, 0.17, 0.014, m.pcb, [0.11, 7.4, 0.04], 0.004), box(0.12, 0.12, 0.03, m.cloth, [0.11, 7.4, 0.056], 0.006));
  for (const [i, mat] of [m.orange, m.gold, m.blue, m.cloth].entries()) {
    const c = new T.CatmullRomCurve3([new T.Vector3(-0.12 + i * 0.05, 7.33, 0.05), new T.Vector3(-0.2 + i * 0.03, 7.28, 0.13), new T.Vector3(-0.17 + i * 0.012, 7.15 - i * 0.03, 0.1)]);
    sled.add(new T.Mesh(new T.TubeGeometry(c, 16, 0.006, 6), mat));
  }
  return { door, sled };
}

/** The 2026 supersonic rocket, modeled from a team photo. Nose up, base at y = 0. Lengths are in body diameters. */
export function supersonic(m: Mats) {
  const D = 0.45, r = D / 2, g = new T.Group();
  // Paint and wound fiber, with the slight unevenness of a hand-finished tube
  const skin = (base: string, light: string, dark: string, lines: number, blotches: number) => paintTexture(512, 512, (c) => {
    const rand = seeded(7);
    c.fillStyle = base; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < blotches; i++) {
      const x = rand() * 512, y = rand() * 512, s = 20 + rand() * 70, f = c.createRadialGradient(x, y, 0, x, y, s);
      f.addColorStop(0, (rand() > 0.5 ? light : dark) + '55'); f.addColorStop(1, (rand() > 0.5 ? light : dark) + '00');
      c.fillStyle = f; c.fillRect(x - s, y - s, s * 2, s * 2);
    }
    for (let i = 0; i < lines; i++) {
      c.strokeStyle = (rand() > 0.5 ? light : dark) + '99'; c.lineWidth = 0.6 + rand() * 1.6;
      const x = rand() * 512, y = rand() * 512, w = 60 + rand() * 300;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + rand() * 5 - 2.5); c.stroke();
    }
  });
  const coat = (map: T.Texture, roughness: number, clearcoat: number) => new T.MeshPhysicalMaterial({ map, roughness, clearcoat, clearcoatRoughness: 0.3 });
  const red = coat(skin('#560c10', '#701418', '#3d070a', 40, 60), 0.55, 0.3), bright = coat(skin('#6e0b11', '#8c1218', '#4e070b', 30, 60), 0.5, 0.35), band = coat(skin('#330a0c', '#451012', '#230607', 40, 40), 0.6, 0.3);
  const wound = coat(skin('#33343a', '#5a5c64', '#1d1e22', 900, 20), 0.6, 0.25), fin = coat(skin('#24241f', '#38382f', '#161613', 60, 40), 0.5, 0.4);
  const bone = new T.MeshStandardMaterial({ color: '#d8d2ae', roughness: 0.8 }), seam = new T.MeshStandardMaterial({ color: '#a5794f', roughness: 0.7 });
  const tube = (from: number, to: number, mat: T.Material) => g.add(cyl(r, r, (to - from) * D, mat, [0, ((from + to) / 2) * D, 0], 64));
  tube(0.02, 1, fin); tube(1, 11.49, red); tube(11.49, 12.11, band); tube(12.11, 15.21, bright);
  for (const y of [1, 11.49, 12.11, 15.21]) g.add(cyl(r + 0.002, r + 0.002, 0.008, y === 1 ? m.black : seam, [0, y * D, 0], 64, true));

  // Nose cone: wound carbon with a pale tip
  const nose = (from: number, to: number) => Array.from({ length: 25 }, (_, i): [number, number] => { const t = from + ((to - from) * i) / 24; return [Math.max(0.0001, r * (1 - t * t) ** 0.75), (15.21 + t * 4.27) * D]; });
  g.add(turned(nose(0, 0.84), wound, 64), turned(nose(0.84, 1), bone, 48));

  // Stickers read from nose to tail. `long` and `arc` are the size along and around the tube.
  const sticker = (mid: number, long: number, arc: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const w = 640, h = Math.round((w * arc * r) / (long * D));
    const map = paintTexture(h, w, (c) => { c.translate(h, 0); c.rotate(Math.PI / 2); draw(c, w, h); });
    g.add(cyl(r + 0.003, r + 0.003, long * D, new T.MeshStandardMaterial({ map, roughness: 0.55 }), [0, mid * D, 0], 48, true, -arc / 2, arc));
  };
  sticker(10.48, 1.04, 1.5, (c, w, h) => {
    c.fillStyle = '#efece2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#17181b'; c.textBaseline = 'middle';
    c.font = '600 32px sans-serif'; c.fillText('FRIENDSWOOD HIGH SCHOOL', 40, h * 0.16, w - 80);
    c.font = '800 104px sans-serif'; c.fillText('2026', 26, h * 0.68, 205);
    c.font = 'italic 900 270px Impact, "Arial Black", sans-serif'; c.fillText('146', 240, h * 0.6, 370);
  });
  sticker(9.01, 0.92, 2.7, (c, w, h) => {
    c.fillStyle = '#ece8cf'; c.fillRect(0, 0, w, h);
    c.save(); c.translate(w / 2, h * 0.47);
    // Four swept arrowheads around the middle: blue at the sides, teal above and below
    for (let i = 0; i < 4; i++) {
      c.fillStyle = i % 2 ? '#2f8fa8' : '#1f3f77';
      c.beginPath(); c.moveTo(38, 0); c.quadraticCurveTo(120, -60, 215, -190); c.quadraticCurveTo(165, -70, 135, 0); c.quadraticCurveTo(165, 70, 215, 190); c.quadraticCurveTo(120, 60, 38, 0); c.fill();
      c.rotate(Math.PI / 2);
    }
    c.restore();
    c.fillStyle = '#1b2430'; c.font = '800 84px sans-serif'; c.textAlign = 'center'; c.fillText('SYSTEMSGO', w / 2, h * 0.83, w - 60);
  });

  // Three clipped fins with a swept leading edge
  const shape = new T.Shape([[-0.03, 0.12], [-0.03, 1], [0.04, 0.9], [0.66, 0.55], [0.66, 0.12]].map(([x, y]) => new T.Vector2(x * D, y * D)));
  const blade = new T.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.006, bevelSegments: 2 }).translate(0, 0, -0.007);
  for (let i = 0; i < 3; i++) {
    const f = new T.Mesh(blade, fin), a = (i * Math.PI * 2) / 3;
    f.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    f.rotation.y = -a;
    g.add(f);
  }
  for (const y of [1.5, 7]) g.add(cyl(0.022, 0.022, 0.03, m.black, [Math.cos(0.5) * (r + 0.012), y * D, -Math.sin(0.5) * (r + 0.012)], 16).rotateZ(Math.PI / 2).rotateX(0.5));
  g.add(turned([[0.09, 0.1], [0.07, 0.04], [0.13, -0.05], [0.14, -0.05]], m.dark));

  // The safety pin, pulled before launch
  const flag = paintTexture(64, 256, (c) => { c.fillStyle = '#c8141c'; c.fillRect(0, 0, 64, 256); c.translate(64, 0); c.rotate(Math.PI / 2); c.fillStyle = '#fff'; c.font = '700 25px sans-serif'; c.textBaseline = 'middle'; c.fillText('REMOVE BEFORE FLIGHT', 12, 33, 232); });
  const ring = new T.Mesh(new T.TorusGeometry(0.05, 0.005, 8, 32), m.steel), ribbon = new T.Mesh(new T.PlaneGeometry(0.1, 0.46), new T.MeshStandardMaterial({ map: flag, roughness: 0.8, side: T.DoubleSide }));
  ring.position.y = -0.08; ribbon.position.y = -0.36;
  const pin = group(ring, ribbon, strut([0, 0.03, -0.03], [0, -0.03, 0], 0.005, m.gold));
  return { root: g, pin, pinAt: new T.Vector3(-r, 11.8 * D, 0.05), length: 19.48 * D };
}

export function cubesat(m: Mats) {
  const g = new T.Group(), s = 0.5;
  const cells = paintTexture(512, 512, (c) => {
    c.fillStyle = '#0a0d18'; c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
      const gx = 22 + x * 240, gy = 22 + y * 240, f = c.createLinearGradient(gx, gy, gx + 228, gy + 228);
      f.addColorStop(0, '#1b2c6b'); f.addColorStop(0.5, '#101c4a'); f.addColorStop(1, '#23387f');
      c.fillStyle = f; c.fillRect(gx, gy, 228, 228);
      c.strokeStyle = '#8fa0c455';
      for (let i = 1; i < 14; i++) { c.beginPath(); c.moveTo(gx, gy + i * 16.3); c.lineTo(gx + 228, gy + i * 16.3); c.stroke(); }
      c.fillStyle = '#b9c2d6'; c.fillRect(gx + 72, gy, 5, 228); c.fillRect(gx + 150, gy, 5, 228);
    }
  });
  const solar = new T.MeshPhysicalMaterial({ map: cells, roughness: 0.22, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(box(0.05, 0.05, 1.04, m.alu, [a * s, b * s, 0], 0.008), box(0.05, 1.04, 0.05, m.alu, [a * s, 0, b * s], 0.008), box(1.04, 0.05, 0.05, m.alu, [0, a * s, b * s], 0.008));
  const panel = (dir: Vec) => {
    const p = box(0.9, 0.9, 0.016, solar, [0, 0, 0], 0.004), back = box(0.9, 0.9, 0.008, m.gold, [0, 0, -0.012], 0.002);
    const h = group(p, back);
    h.lookAt(new T.Vector3(...dir));
    h.userData.dir = new T.Vector3(...dir);
    h.position.set(dir[0] * s, dir[1] * s, dir[2] * s);
    g.add(h);
    return h;
  };
  const panels = ([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, -1]] as Vec[]).map(panel);
  const face = group(box(0.9, 0.9, 0.02, m.dark, [0, 0, 0], 0.004));
  for (const x of [-0.2, 0.2]) {
    face.add(box(0.3, 0.3, 0.014, m.pcb, [x, 0.05, 0.018], 0.004));
    face.add(cyl(0.11, 0.12, 0.12, m.black, [x, 0.05, 0.08], 40).rotateX(Math.PI / 2), cyl(0.12, 0.12, 0.02, m.alu, [x, 0.05, 0.13], 40).rotateX(Math.PI / 2));
    const eye = new T.Mesh(new T.SphereGeometry(0.11, 32, 16, 0, Math.PI * 2, 0, 0.8), m.glass);
    eye.rotation.x = Math.PI / 2; eye.position.set(x, 0.05, 0.075);
    face.add(eye);
  }
  for (const [x, y] of [[-0.41, 0.41], [0.41, 0.41], [-0.41, -0.41], [0.41, -0.41]]) face.add(cyl(0.018, 0.018, 0.02, m.steel, [x, y, 0.014], 12).rotateX(Math.PI / 2));
  face.position.z = s;
  face.userData.dir = new T.Vector3(0, 0, 1);
  g.add(face);
  const rand = seeded(9);
  for (const y of [-0.3, -0.1, 0.1, 0.3]) {
    g.add(box(0.84, 0.016, 0.84, m.pcb, [0, y, 0], 0.004));
    for (let i = 0; i < 9; i++) g.add(box(0.06 + rand() * 0.14, 0.03 + rand() * 0.04, 0.06 + rand() * 0.12, [m.black, m.alu, m.gold][i % 3], [-0.32 + rand() * 0.64, y + 0.03, -0.32 + rand() * 0.64], 0.006));
  }
  for (const [x, z] of [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]]) g.add(cyl(0.014, 0.014, 0.9, m.gold, [x, 0, z], 10));
  return { root: g, panels: [...panels, face] };
}

export function drone(m: Mats) {
  const g = new T.Group(), props: T.Object3D[] = [];
  g.add(turned([[0.001, 0.26], [0.2, 0.24], [0.38, 0.14], [0.42, 0.02], [0.36, -0.08], [0.001, -0.1]], m.black, 40));
  g.add(cyl(0.1, 0.1, 0.05, m.cloth, [0, 0.29, 0]), cyl(0.012, 0.012, 0.16, m.steel, [0, 0.2, 0], 8), box(0.24, 0.12, 0.36, m.dark, [0, 0.1, -0.3], 0.03));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6, x = Math.cos(a) * 1.45, z = Math.sin(a) * 1.45;
    g.add(strut([Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3], [x, 0.05, z], 0.032, m.carbon), cyl(0.075, 0.085, 0.13, m.steel, [x, 0.12, z], 24), cyl(0.05, 0.075, 0.03, m.orange, [x, 0.2, z], 24));
    const blade = new T.Shape();
    blade.moveTo(0, -0.02); blade.quadraticCurveTo(0.2, -0.07, 0.62, -0.012); blade.lineTo(0.62, 0.012); blade.quadraticCurveTo(0.2, 0.035, 0, 0.02);
    const geo = new T.ShapeGeometry(blade), p = new T.Group();
    for (const r of [0, Math.PI]) { const b = new T.Mesh(geo, m.carbon); b.rotation.set(-Math.PI / 2 + 0.12, 0, r); b.castShadow = true; p.add(b); }
    const blur = new T.Mesh(new T.CircleGeometry(0.62, 40), new T.MeshBasicMaterial({ color: '#cfd6de', transparent: true, opacity: 0.09, depthWrite: false, side: T.DoubleSide }));
    blur.rotation.x = -Math.PI / 2;
    p.add(blur);
    p.position.set(x, 0.225, z);
    props.push(p);
    g.add(p);
  }
  for (const x of [-0.42, 0.42]) {
    g.add(strut([x * 0.6, -0.04, 0], [x * 1.25, -0.85, 0], 0.022, m.carbon), strut([x * 1.25, -0.86, -0.55], [x * 1.25, -0.86, 0.55], 0.024, m.carbon));
  }
  // Line-scan imager in a gimbal
  const cam = group(box(0.62, 0.24, 0.26, m.alu, [0, -0.36, 0], 0.02), box(0.625, 0.1, 0.265, m.blue, [0, -0.33, 0], 0.01), box(0.2, 0.2, 0.2, m.black, [0.12, -0.52, 0], 0.02));
  cam.add(cyl(0.08, 0.1, 0.18, m.black, [0.12, -0.68, 0], 32), cyl(0.07, 0.07, 0.01, m.glass, [0.12, -0.772, 0], 32));
  for (const x of [-0.36, 0.36]) cam.add(box(0.03, 0.34, 0.1, m.dark, [x, -0.25, 0], 0.01));
  cam.add(box(0.76, 0.03, 0.1, m.dark, [0, -0.1, 0], 0.01));
  g.add(cam);
  return { root: g, props };
}

export function racks(m: Mats) {
  const g = new T.Group(), units: T.Group[] = [], leds: T.Mesh[] = [];
  const slots = paintTexture(256, 32, (c) => {
    c.fillStyle = '#2a2d33'; c.fillRect(0, 0, 256, 32);
    c.fillStyle = '#07080a';
    for (let y = 0; y < 3; y++) for (let x = 0; x < 30; x++) { c.beginPath(); c.arc(96 + x * 5 + (y % 2) * 2.5, 8 + y * 8, 1.9, 0, 7); c.fill(); }
    c.strokeStyle = '#4a4e57'; for (const x of [8, 36, 64]) c.strokeRect(x, 6, 24, 20);
  });
  const front = new T.MeshStandardMaterial({ map: slots, roughness: 0.5, metalness: 0.5 });
  for (let r = 0; r < 3; r++) {
    const rack = new T.Group();
    rack.position.x = (r - 1) * 0.95;
    for (const x of [-0.41, 0.41]) for (const z of [-0.4, 0.4]) rack.add(box(0.05, 2.5, 0.05, m.black, [x, 1.25, z], 0.006));
    rack.add(box(0.88, 0.05, 0.88, m.black, [0, 2.52, 0]), box(0.88, 0.06, 0.88, m.black, [0, 0.03, 0]), box(0.02, 2.4, 0.8, m.dark, [-0.42, 1.25, 0]), box(0.02, 2.4, 0.8, m.dark, [0.42, 1.25, 0]));
    for (let i = 0; i < 10; i++) {
      const u = group(box(0.76, 0.18, 0.76, m.dark, [0, 0, 0], 0.006));
      const plate = new T.Mesh(new T.PlaneGeometry(0.76, 0.17), front);
      plate.position.z = 0.382;
      u.add(plate);
      for (let k = 0; k < 3; k++) { const l = box(0.014, 0.014, 0.01, k === 2 && (i + r) % 4 === 0 ? m.amber : m.green, [0.3 + k * 0.026, 0.04, 0.386], 0.002); leds.push(l); u.add(l); }
      u.position.y = 0.22 + i * 0.228;
      units.push(u);
      rack.add(u);
    }
    g.add(rack);
  }
  return { root: g, units, leds };
}

export function chamber(m: Mats) {
  const g = new T.Group(), lid = new T.Group();
  g.add(turned([[0.001, -0.92], [0.6, -0.92], [0.66, -0.86], [0.66, 0.5], [0.86, 0.5], [0.86, 0.62], [0.58, 0.62], [0.58, -0.8], [0.001, -0.8]], m.alu, 64));
  const port = (a: number, y: number, r: number, face: T.Material) => {
    const p = group(cyl(r, r, 0.34, m.alu, [0, 0.8, 0], 40), cyl(r * 1.45, r * 1.45, 0.07, m.alu, [0, 0.98, 0], 40), cyl(r * 0.95, r * 0.95, 0.02, face, [0, 1.02, 0], 40));
    for (let i = 0; i < 8; i++) p.add(cyl(0.022, 0.022, 0.05, m.steel, [Math.cos((i * Math.PI) / 4) * r * 1.2, 1.02, Math.sin((i * Math.PI) / 4) * r * 1.2], 6));
    p.rotation.set(Math.PI / 2, 0, -a, 'YXZ');
    p.rotation.y = a; p.rotation.z = 0;
    p.position.y = y;
    return p;
  };
  g.add(port(0.35, -0.12, 0.25, m.glass), port(1.75, -0.2, 0.13, m.dark), port(-1.3, 0.05, 0.13, m.dark));
  lid.add(cyl(0.86, 0.86, 0.12, m.alu, [0, 0.69, 0], 64), cyl(0.5, 0.52, 0.06, m.alu, [0, 0.77, 0], 64));
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; lid.add(cyl(0.035, 0.035, 0.07, m.steel, [Math.cos(a) * 0.74, 0.78, Math.sin(a) * 0.74], 6)); }
  lid.add(cyl(0.05, 0.05, 0.24, m.steel, [0.22, 0.9, 0.1], 20), cyl(0.09, 0.09, 0.07, m.black, [0.22, 1.05, 0.1], 24), cyl(0.018, 0.018, 1.1, m.steel, [0.22, 0.2, 0.1], 12), cyl(0.035, 0.035, 0.12, m.gold, [0.22, -0.36, 0.1], 16));
  lid.add(cyl(0.035, 0.035, 0.3, m.steel, [-0.2, 0.92, -0.05], 16), cyl(0.17, 0.17, 0.08, m.alu, [-0.2, 1.16, -0.01], 40).rotateX(Math.PI / 2), cyl(0.145, 0.145, 0.004, m.cloth, [-0.2, 1.16, 0.032], 40).rotateX(Math.PI / 2), box(0.008, 0.11, 0.004, m.orange, [-0.17, 1.19, 0.038], 0.001));
  for (const s of [0, 1, 2]) g.add(strut([Math.cos(s * 2.1) * 0.5, -0.9, Math.sin(s * 2.1) * 0.5], [Math.cos(s * 2.1) * 0.95, -1.5, Math.sin(s * 2.1) * 0.95], 0.035, m.steel));
  g.add(lid);
  return { root: g, lid };
}

/** Ellipsoidal stage light aimed down -y, hung from a stand. */
export function stageLight(m: Mats) {
  const head = turned([[0.001, 0.62], [0.13, 0.6], [0.2, 0.46], [0.2, 0.16], [0.14, 0.06], [0.14, -0.42], [0.19, -0.45], [0.19, -0.56], [0.17, -0.56], [0.17, -0.5]], m.black, 40);
  const lens = cyl(0.165, 0.165, 0.01, m.amber, [0, -0.51, 0], 40);
  lens.castShadow = false;
  const g = group(head, lens);
  for (const x of [-0.27, 0.27]) g.add(box(0.03, 0.5, 0.05, m.black, [x, 0.42, 0], 0.006));
  g.add(box(0.57, 0.03, 0.05, m.black, [0, 0.68, 0], 0.006), box(0.56, 0.02, 0.02, m.steel, [0, 0.2, 0], 0.004));
  return g;
}
