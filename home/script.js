import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const DATA = [
  ['about', 'WHO|AM I?', '#7C3AED', 'Hey, I’m <em>Saksham!</em>', '<b>Curious mind</b> from Uttar Pradesh. <i>I learn it, build it, dream bigger.</i>', ['⚡ Curious', '🛠 Builder', '🚀 Dreamer'], '#062F2B', '#5EEAD4'],
  ['contact', 'SAY|HELLO', '#0E9F6E', 'Don’t be a <em>stranger.</em>', '<b>Got a wild idea?</b> <i>My inbox is open.</i><br><a href="mailto:sakshamgupta3512@gmail.com">sakshamgupta3512@gmail.com</a>', ['💬 Ideas', '🤝 Projects'], '#2A0E45', '#D8B4FE'],
  ['hobbies', 'OFF|DUTY', '#E8590C', 'Laptop off, <em>game on.</em>', '<b>Cricket</b> on the mind, <i>ideas always running.</i>', ['🏏 Cricket', '🧩 Building', '🔭 Exploring'], '#0B1F4D', '#93C5FD'],
  ['coding', 'CODE|LAB', '#1D4ED8', 'I speak <em>fluent code.</em>', '<b>Idea in,</b> website out. <i>Bugs included, then removed.</i>', ['HTML', 'CSS', 'JavaScript', 'Python'], '#2B1503', '#FDBA74'],
  ['ai', 'AI|POWER', '#DB2777', 'My AI <em>co-pilot.</em>', '<b>AI speeds me up,</b> <i>but I make the final call.</i>', ['Prompting', 'Debugging', 'Workflows'], '#06323D', '#67E8F9'],
  ['future', 'NEXT|UP', '#A16207', 'Next level <em>loading…</em>', '<b>Sharper skills.</b> Useful products. <i>Real impact.</i>', ['📚 Learn', '🧱 Build', '🚀 Launch'], '#2E0A3A', '#F0ABFC'],
  ['career', 'BIG|DREAM', '#DC2626', 'Startups and <em>sixes.</em>', '<b>Founder mindset,</b> tech in hand, <i>cricket in the heart.</i>', ['💡 Startup', '💻 Tech', '🏏 Cricket'], '#0A2A17', '#86EFAC']
];

const L = 170, H = 100, D = 88, T = 4;
const canvas = document.getElementById('gl');
const card = document.getElementById('card');
const pill = document.querySelector('.pill');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(20, 1, 10, 20000);
scene.add(new THREE.AmbientLight(0xffffff, 2.2));
const sun = new THREE.DirectionalLight(0xfffaf4, .78);
sun.position.set(-500, 1500, 1100);
scene.add(sun);

const mat = (color, map = null) => new THREE.MeshStandardMaterial({ color, map, roughness: .55 });
function add(geometry, material, parent, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

const steel = mat('#E4E1DC');
const rail = add(new THREE.CylinderGeometry(6.5, 6.5, 9000, 24), steel, scene);
rail.rotation.z = Math.PI / 2;
const trolley = new THREE.Group();
scene.add(trolley);
add(new RoundedBoxGeometry(62, 30, 30, 4, 7), steel, trolley);
const cable = add(new THREE.CylinderGeometry(2.4, 2.4, 1, 10), mat('#D9D6D0'), scene);
const hook = new THREE.Group();
scene.add(hook);
add(new RoundedBoxGeometry(58, 22, 30, 3, 6), steel, hook, 0, 11);
add(box(90, 6, 10), steel, hook, 0, 2);

function stripes() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 4;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 16, 4);
  x.fillStyle = '#bbb';
  x.fillRect(0, 0, 6, 4);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.x = 14;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const ribs = stripes();

function labelTexture(text, id, index) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 582;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.font = '900 58px Archivo, sans-serif';
  x.fillText(`0${index + 1} / ${id.toUpperCase()}`, 60, 90, 900);
  x.font = '900 160px Archivo, sans-serif';
  text.split('|').forEach((line, i) => x.fillText(line, 60, 260 + i * 160, 900));
  x.font = '900 48px Archivo, sans-serif';
  x.fillText('TAP TO OPEN →', 60, 540, 900);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeContainer([id, label, color, title, text, chips, bg, accent], index) {
  const g = new THREE.Group();
  scene.add(g);
  const outer = mat(color, ribs), inner = mat(bg), frame = mat(color);
  add(box(L, H, T), inner, g, 0, 0, -D / 2);
  add(box(L, T, D), frame, g, 0, H / 2);
  add(box(L, T, D), frame, g, 0, -H / 2);
  add(box(T, H, D), outer, g, -L / 2);
  add(box(T, H, D), outer, g, L / 2);
  const doors = [-1, 1].map(side => {
    const pivot = new THREE.Group();
    pivot.position.set(side * L / 2, 0, D / 2);
    g.add(pivot);
    add(box(L / 2, H, T), outer, pivot, -side * L / 4);
    return pivot;
  });
  const sign = add(new THREE.PlaneGeometry(L - 8, H - 8),
    new THREE.MeshBasicMaterial({ map: labelTexture(label, id, index), transparent: true }), g, 0, 0, D / 2 + T);
  g.traverse(o => o.userData.index = index);
  return { id, index, title, text, chips, accent, g, doors, sign, home: new THREE.Vector3(), k: 1 };
}

await document.fonts.load('900 40px Archivo').catch(() => {});
const containers = DATA.map(makeContainer);

const rope = { x: 0, y: 0 };
let open = null, held = null, hovered = null, busy = false;
let railY = 0, idleY = 0, bigScale = 1;
const target = new THREE.Vector3();

function layout() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  const dist = (h / 2) / Math.tan(THREE.MathUtils.degToRad(10));
  const pitch = THREE.MathUtils.degToRad(8);
  camera.aspect = w / h;
  camera.position.set(w / 2, -h / 2 + Math.sin(pitch) * dist, Math.cos(pitch) * dist);
  camera.lookAt(w / 2, -h / 2, 0);
  camera.updateProjectionMatrix();

  railY = -(document.querySelector('header').offsetHeight + 18);
  idleY = railY - 115;
  rail.position.set(w / 2, railY, -10);
  document.documentElement.style.setProperty('--rail', -railY + 'px');

  const cols = w < 800 ? 4 : 7;
  const k = Math.min(w / (cols * 190 + 20), h / 600);
  containers.forEach((c, i) => {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, containers.length - row * cols);
    const x = w / 2 + (i % cols - (inRow - 1) / 2) * 190 * k;
    const bottom = h - w * .14 - row * (H * k + 6);
    c.k = k;
    c.home.set(x, -(bottom - H * k / 2), 0);
    if (c !== held) {
      c.g.position.copy(c.home);
      c.g.scale.setScalar(k);
    }
  });

  bigScale = Math.min(Math.min(w * .86, 560) / L, h * .45 / H);
  target.set(w / 2, railY - 60 - H * bigScale / 2, 0);
  if (open) {
    open.g.position.copy(target);
    open.g.scale.setScalar(bigScale);
    placeCard();
  }
  if (!held) {
    rope.x = w / 2;
    rope.y = idleY;
  }
}

function placeCard() {
  const point = (x, y) => {
    const p = new THREE.Vector3(target.x + x * bigScale, target.y + y * bigScale, -D / 2 * bigScale).project(camera);
    return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight];
  };
  const [x1, y1] = point(-L / 2 + 5, H / 2 - 5);
  const [x2, y2] = point(L / 2 - 5, -H / 2 + 5);
  Object.assign(card.style, { left: x1 + 'px', top: y1 + 'px', width: x2 - x1 + 'px', height: y2 - y1 + 'px' });
  card.style.setProperty('--c', Math.min((y2 - y1) / 230, (x2 - x1) / 480) + 'px');
}

const tween = (ms, fn) => new Promise(done => {
  const start = performance.now();
  (function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    fn(1 - (1 - t) ** 3, t);
    t < 1 ? requestAnimationFrame(step) : done();
  })(start);
});

const setDoors = (c, a) => {
  c.doors[0].rotation.y = -2.1 * a;
  c.doors[1].rotation.y = 2.1 * a;
  c.sign.visible = a < .1;
};

async function pickUp(c) {
  const x0 = rope.x, y0 = rope.y, top = c.home.y + H / 2 * c.k;
  await tween(350, t => rope.x = x0 + (c.home.x - x0) * t);
  await tween(350, t => rope.y = y0 + (top - y0) * t);
  held = c;
  const from = c.g.position.clone();
  await tween(550, t => {
    c.g.position.lerpVectors(from, target, t);
    c.g.scale.setScalar(c.k + (bigScale - c.k) * t);
  });
  await tween(600, (_, t) => c.g.rotation.z = .04 * Math.sin(t * Math.PI * 3) * (1 - t));
  c.g.rotation.z = 0;
  await tween(420, t => setDoors(c, t));
  open = c;
  const chips = c.chips.map(x => `<span>${x}</span>`).join('');
  card.innerHTML = `<div class="eb">0${c.index + 1} / ${c.id}</div><h2>${c.title}</h2><p>${c.text}</p><div class="chips">${chips}</div>`;
  card.style.setProperty('--accent', c.accent);
  placeCard();
  card.classList.add('on');
  pill.classList.add('away');
}

async function putDown() {
  const c = open;
  open = null;
  card.classList.remove('on');
  card.innerHTML = '';
  await tween(250, t => setDoors(c, 1 - t));
  const from = c.g.position.clone();
  await tween(450, t => {
    c.g.position.lerpVectors(from, c.home, t);
    c.g.scale.setScalar(bigScale + (c.k - bigScale) * t);
  });
  rope.x = c.home.x;
  rope.y = c.home.y + H / 2 * c.k;
  held = null;
  const y0 = rope.y;
  await tween(300, t => rope.y = y0 + (idleY - y0) * t);
  pill.classList.remove('away');
}

async function show(c) {
  if (busy) return;
  busy = true;
  const previous = open;
  if (previous) await putDown();
  if (c && c !== previous) await pickUp(c);
  busy = false;
}

const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
function hit(e) {
  mouse.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
  ray.setFromCamera(mouse, camera);
  const found = ray.intersectObjects(containers.map(c => c.g), true)[0];
  return found ? containers[found.object.userData.index] : null;
}
canvas.addEventListener('click', e => {
  const c = hit(e);
  if (c) show(c);
});
canvas.addEventListener('pointermove', e => {
  hovered = hit(e);
  canvas.style.cursor = hovered ? 'pointer' : 'default';
});

document.querySelectorAll('#nav-links a, .contact-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const c = containers.find(c => '#' + c.id === link.getAttribute('href'));
    if (!c) show(null);
    else if (c !== open) show(c);
  });
});

addEventListener('resize', layout);
layout();

renderer.setAnimationLoop(() => {
  containers.forEach(c => {
    if (c === held) return;
    const goal = c.home.y + (c === hovered ? 12 : 0);
    c.g.position.y += (goal - c.g.position.y) * .15;
  });
  const x = held ? held.g.position.x : rope.x;
  const y = held ? held.g.position.y + H / 2 * held.g.scale.y : rope.y;
  const topY = railY - 31;
  const length = Math.max(1, topY - y - 24);
  trolley.position.set(x, railY - 6, 6);
  hook.position.set(x, y, 6);
  cable.scale.y = length;
  cable.position.set(x, topY - length / 2, 6);
  renderer.render(scene, camera);
});