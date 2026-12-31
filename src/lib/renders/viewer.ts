import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Project } from '../portfolio';
import { avionics, chamber, cubesat, drone, R, racks, stageLight, supersonic } from './hardware';
import { box, cyl, group, mats, paintTexture, strut, type Mats } from './kit';

/** A model for one project. `size` and `wide` are half its height and width, with a little room around it. `open` runs from 0 to 1 as it comes apart, switches on or lights up. */
type Model = { root: T.Object3D; size: number; wide?: number; yaw: number; pitch: number; lift?: number; floor?: number; open: (o: number, t: number) => void };

const ease = (a: number, b: number, v: number) => T.MathUtils.smoothstep(v, a, b);
const fade = (stops: [number, string][]) => paintTexture(4, 256, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 256);
  for (const [at, color] of stops) g.addColorStop(at, color);
  c.fillStyle = g; c.fillRect(0, 0, 4, 256);
});
const glow = (map: T.Texture, opacity = 1) => new T.MeshBasicMaterial({ map, transparent: true, opacity, side: T.DoubleSide, depthWrite: false, toneMapped: false });

/** One model per project, under the project's id. */
const models: Record<Project['id'], (m: Mats) => Model> = {
  deploy(m) {
    const { root, units, leds } = racks(m);
    root.position.y = -1.27;
    return { root: group(root), size: 1.75, yaw: -0.5, pitch: 0.16, floor: -1.27, open(o, t) {
      units.forEach((u, i) => (u.position.z = ((i * 7) % 5 === 0 ? 0.5 : (i * 3) % 7 === 0 ? 0.26 : 0) * o));
      leds.forEach((l, i) => (l.visible = Math.sin(i * 12.9 + Math.floor(t * 5 + i * 0.37) * 78.2) > -0.55));
    } };
  },
  flight(m) {
    const { door, sled } = avionics(m), arc = 1.9, tube = new T.Group();
    tube.add(cyl(R, R, 1.3, m.paint, [0, 6.95, 0], 64, true, arc / 2, Math.PI * 2 - arc), cyl(R - 0.02, R - 0.02, 1.3, m.black, [0, 6.95, 0], 64, true, arc / 2, Math.PI * 2 - arc));
    tube.add(cyl(R, R, 0.28, m.paint, [0, 7.74, 0], 64), cyl(R, R, 0.22, m.black, [0, 6.19, 0], 64), cyl(R + 0.002, R + 0.002, 0.05, m.orange, [0, 6.12, 0], 64, true));
    for (const y of [6.3, 7.6]) tube.add(cyl(R + 0.003, R + 0.003, 0.015, m.steel, [0, y, 0], 64, true));
    const g = group(tube, door, sled);
    g.position.y = -6.98;
    return { root: group(g), size: 1.02, yaw: -0.42, pitch: 0.1, open(o) {
      door.position.set(-0.78 * ease(0.15, 0.8, o), 0, 0.25 * ease(0, 0.3, o));
      door.rotation.y = -0.2 * o;
      sled.position.z = 0.34 * ease(0.35, 1, o);
    } };
  },
  ground(m) {
    const { root, props } = drone(m), seen = new T.Group();
    const fan = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0.12, -0.78, 0, 0.12, -1.75, -1.15, 0.12, -1.75, 1.15], 3)), new T.MeshBasicMaterial({ color: '#ffe3ae', transparent: true, opacity: 0.42, side: T.DoubleSide, depthWrite: false }));
    // The picture the camera builds, line by line
    const image = paintTexture(256, 160, (c) => {
      for (let x = 0; x < 64; x++) for (let y = 0; y < 40; y++) {
        const u = (x / 64 - 0.5) * 2.5, v = (y / 40 - 0.5) * 2.3, d = Math.hypot(u, v) + 0.09 * Math.sin(u * 7 + v * 3) + 0.06 * Math.sin(v * 13), hot = Math.exp(-(((d - 0.72) * 5) ** 2));
        c.fillStyle = `hsl(${250 - hot * 215} 92% ${20 + hot * 42}%)`; c.fillRect(x * 4, y * 4, 4, 4);
      }
    });
    const sheet = new T.Mesh(new T.PlaneGeometry(1, 2.3), new T.MeshBasicMaterial({ map: image, side: T.DoubleSide, toneMapped: false }));
    sheet.rotation.x = -Math.PI / 2;
    seen.add(fan, sheet);
    const g = group(root, seen);
    g.position.y = 0.72;
    return { root: group(g), size: 2.2, yaw: 0.55, pitch: 0.3, open(o, t) {
      props.forEach((p, i) => (p.rotation.y = 0.7 * i + t * (i % 2 ? 21 : -21)));
      seen.visible = o > 0.02;
      (fan.material as T.MeshBasicMaterial).opacity = 0.42 * ease(0, 0.2, o);
      const w = Math.max(0.01, 3 * ease(0.1, 1, o));
      sheet.scale.x = w; sheet.position.set(0.12 - w / 2, -1.76, 0);
      image.repeat.x = w / 3;
    } };
  },
  cubesat(m) {
    const { root, panels } = cubesat(m);
    return { root, size: 1.16, yaw: -0.62, pitch: 0.36, open(o) {
      for (const p of panels) { const d = p.userData.dir as T.Vector3; p.position.copy(d).multiplyScalar(0.52 + o * (d.z > 0 ? 0.52 : 0.4)); }
    } };
  },
  chamber(m) {
    const { root, lid } = chamber(m);
    root.position.y = -0.12;
    return { root: group(root), size: 2.05, yaw: -0.15, pitch: 0.2, floor: -1.62, open: (o) => (lid.position.y = 0.72 * o) };
  },
  lighting(m) {
    const lamp = stageLight(m), head = new T.Group(), beam = new T.Mesh(new T.CylinderGeometry(0.17, 1.02, 2.5, 48, 1, true).translate(0, -1.25, 0), glow(fade([[0, '#ffdf9fd9'], [0.5, '#ffcf8f55'], [1, '#ffcf8f00']])));
    beam.position.y = -0.52;
    head.add(lamp, beam);
    head.position.set(0.95, 1.02, 0);
    head.rotation.z = -0.95;
    const stand = group(cyl(0.035, 0.04, 2.3, m.dark, [0.95, -0.35, -0.02], 16), head);
    for (const a of [0.5, 2.6, 4.7]) stand.add(strut([0.95, -0.95, 0], [0.95 + Math.cos(a) * 0.62, -1.5, Math.sin(a) * 0.62], 0.024, m.dark));
    stand.add(box(0.09, 0.12, 0.09, m.steel, [0.95, 0.82, -0.02], 0.01));
    stand.position.x = -0.45;
    return { root: group(stand), size: 1.75, yaw: 0.25, pitch: 0.08, floor: -1.5, open: (o) => { beam.visible = o > 0.02; (beam.material as T.MeshBasicMaterial).opacity = o; } };
  },
  oberth(m) {
    const { root, pin, pinAt, length } = supersonic(m), flame = new T.Group(), map = fade([[0, '#fffbe6'], [0.18, '#ffe08a'], [0.5, '#ff7a2fcc'], [1, '#ff4a1000']]);
    for (const [r, l, a] of [[0.11, 1.3, 1], [0.17, 1.9, 0.55], [0.23, 2.3, 0.25]]) {
      const f = new T.Mesh(new T.CylinderGeometry(r * 0.75, 0.02, l, 32, 1, true), glow(map, a));
      f.position.y = -l / 2 - 0.04;
      flame.add(f);
    }
    const lean = 1.27, body = group(root, flame), tilt = group(body), all = group(tilt, pin);
    root.position.y = flame.position.y = -length / 2;
    tilt.rotation.z = lean;
    // The flag hangs straight down, whichever way the rocket points
    pin.position.copy(pinAt).setY(pinAt.y - length / 2).applyAxisAngle(new T.Vector3(0, 0, 1), lean);
    const model: Model = { root: all, size: 1.9, yaw: 0.2, pitch: 0.08, open(o, t) {
      flame.visible = o > 0.02; flame.scale.set(1, o * (0.94 + 0.06 * Math.sin(t * 50)), 1);
      pin.visible = o < 0.3;
      // Step back and across to make room for the flame
      all.position.set(-0.72 * o, 0.3 * o, 0); model.wide = 4.65 + 0.85 * o;
    } };
    return model;
  },
};
export class Viewer {
  #gl: T.WebGLRenderer;
  #scene = new T.Scene();
  #camera = new T.PerspectiveCamera(24, 1.6, 0.1, 100);
  #mats = mats();
  #made = new Map<Project['id'], Model>();
  #now?: Model;
  #shadow: T.Mesh;
  #open = 0;
  /** Where the visitor has dragged the model to. */
  turn = { x: 0, y: 0 };
  /** Whether the model should be apart. */
  apart = false;

  constructor(canvas: HTMLCanvasElement) {
    this.#gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.#gl.toneMapping = T.ACESFilmicToneMapping;
    this.#gl.toneMappingExposure = 1.15;
    this.#scene.environment = new T.PMREMGenerator(this.#gl).fromScene(new RoomEnvironment(), 0.04).texture;
    this.#scene.environmentIntensity = 0.55;
    const light = (color: string, power: number, x: number, y: number, z: number) => { const l = new T.DirectionalLight(color, power); l.position.set(x, y, z); this.#scene.add(l); };
    light('#fff4e6', 2.3, 4, 6, 7);
    light('#ffffff', 3, -5, 5, -5);
    light('#ffffff', 2.4, 6, 2, -5);
    const spot = paintTexture(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#000b'); g.addColorStop(0.55, '#0006'); g.addColorStop(1, '#0000'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
    this.#shadow = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: spot, transparent: true, depthWrite: false, toneMapped: false }));
    this.#scene.add(this.#shadow);
  }

  show(id: Project['id'], open = false) {
    if (this.#now) this.#scene.remove(this.#now.root);
    if (!this.#made.has(id)) this.#made.set(id, models[id](this.#mats));
    const model = (this.#now = this.#made.get(id)!);
    this.#scene.add(model.root);
    this.#shadow.visible = model.floor !== undefined;
    this.#shadow.position.y = (model.floor ?? 0) - 0.02;
    this.#shadow.scale.setScalar(model.size * 2.1);
    this.turn = { x: 0, y: 0 };
    this.apart = open;
    this.#open = open ? 1 : 0;
  }

  resize(w: number, h: number, ratio = Math.min(devicePixelRatio || 1, 2)) {
    this.#gl.setPixelRatio(ratio);
    this.#gl.setSize(w, h, false);
    this.#camera.aspect = w / h;
    this.#camera.updateProjectionMatrix();
  }

  /** Draws a frame. `dt` is the time since the last one; pass Infinity to skip the easing. */
  draw(time: number, dt: number) {
    const m = this.#now;
    if (!m) return;
    this.#open += ((this.apart ? 1 : 0) - this.#open) * (1 - Math.exp(-dt * 5));
    m.open(this.#open, time);
    const yaw = m.yaw + this.turn.x, pitch = T.MathUtils.clamp(m.pitch + this.turn.y, m.floor === undefined ? -1.2 : 0, 1.3);
    const far = Math.max(m.size * 1.12, (m.wide ?? m.size) / this.#camera.aspect) / Math.tan(T.MathUtils.degToRad(12));
    this.#camera.position.set(-Math.sin(yaw) * Math.cos(pitch) * far, Math.sin(pitch) * far, Math.cos(yaw) * Math.cos(pitch) * far);
    this.#camera.lookAt(0, 0, 0);
    this.#gl.render(this.#scene, this.#camera);
  }

  dispose() { this.#gl.dispose(); }
}
