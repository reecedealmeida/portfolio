import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export type Vec = [number, number, number];

/** Repeatable random numbers, so the world looks the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function paintTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!);
  const t = new T.CanvasTexture(canvas);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const std = (o: T.MeshStandardMaterialParameters) => new T.MeshStandardMaterial(o);
export const mats = () => {
  const weave = paintTexture(64, 64, (c) => {
    c.fillStyle = '#17181b'; c.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const g = c.createLinearGradient(x * 8, y * 8, x * 8 + ((x + y) % 2 ? 8 : 0), y * 8 + ((x + y) % 2 ? 0 : 8));
      g.addColorStop(0, '#15161a'); g.addColorStop(0.5, '#33363d'); g.addColorStop(1, '#15161a');
      c.fillStyle = g; c.fillRect(x * 8, y * 8, 8, 8);
    }
  });
  weave.wrapS = weave.wrapT = T.RepeatWrapping;
  weave.repeat.set(5, 5);
  return {
    paint: new T.MeshPhysicalMaterial({ color: '#f1eee7', roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25, side: T.DoubleSide }),
    black: std({ color: '#17181b', roughness: 0.5 }),
    rubber: std({ color: '#101114', roughness: 0.85 }),
    carbon: new T.MeshPhysicalMaterial({ map: weave, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.15, side: T.DoubleSide }),
    alu: std({ color: '#c9ccd1', roughness: 0.32, metalness: 0.95 }),
    steel: std({ color: '#7d828a', roughness: 0.42, metalness: 0.9 }),
    dark: std({ color: '#33363c', roughness: 0.55, metalness: 0.6 }),
    pcb: std({ color: '#0e5a3a', roughness: 0.45 }),
    blue: std({ color: '#1d3f9e', roughness: 0.4 }),
    gold: std({ color: '#d9a441', roughness: 0.28, metalness: 1 }),
    orange: std({ color: '#e8501f', roughness: 0.5, side: T.DoubleSide }),
    cloth: std({ color: '#ece5d8', roughness: 0.95, side: T.DoubleSide }),
    ember: new T.MeshBasicMaterial({ color: '#ff7a2f' }),
    green: new T.MeshBasicMaterial({ color: '#5dffa0' }),
    amber: new T.MeshBasicMaterial({ color: '#ffc24a' }),
    glass: new T.MeshPhysicalMaterial({ color: '#160a18', roughness: 0.05, metalness: 0.2, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.8 })
  };
};
export type Mats = ReturnType<typeof mats>;

const shade = <M extends T.Mesh>(m: M) => { m.castShadow = m.receiveShadow = true; return m; };
export const box = (w: number, h: number, d: number, m: T.Material, at: Vec = [0, 0, 0], r = 0.02) => {
  const s = shade(new T.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m));
  s.position.set(...at);
  return s;
};
export const cyl = (r0: number, r1: number, h: number, m: T.Material, at: Vec = [0, 0, 0], n = 32, open = false, from = 0, len = Math.PI * 2) => {
  const s = shade(new T.Mesh(new T.CylinderGeometry(r0, r1, h, n, 1, open, from, len), m));
  s.position.set(...at);
  return s;
};
export const turned = (pts: [number, number][], m: T.Material, n = 48) => shade(new T.Mesh(new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), n), m));
export const group = (...kids: T.Object3D[]) => { const g = new T.Group(); g.add(...kids); return g; };

/** A thin strut between two points. */
export const strut = (a: Vec, b: Vec, r: number, m: T.Material) => {
  const p = new T.Vector3(...a), q = new T.Vector3(...b), s = cyl(r, r, p.distanceTo(q), m, [0, 0, 0], 8);
  s.position.copy(p).add(q).multiplyScalar(0.5);
  s.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize());
  return s;
};
