
 async function start() {
const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
const TURNS = 1;
const SPIN_TIME = 2600;
const LINE_TIME = 1100;
const SMALL = .75;
const DOTS = 180;
const DOT_COLOR = '#ffffff';
const DOT_SPEED = 1;

const EMAIL = 'sakshamgupta3512@gmail.com';
const list = items => `<ul class="list">${items.map(([icon, name, note]) => `<li><span class="icon">${icon}</span><b>${name}</b><i>${note}</i></li>`).join('')}</ul>`;

const DATA = [
  { id: 'about', label: 'WHO|AM I?', color: '#7C3AED', bg: '#062F2B', accent: '#5EEAD4', tag: 'About Me',
    body: '<h2 class="title huge">I’m <em>Saksham</em><br>from Uttar Pradesh,<br>India.</h2>' },
  { id: 'contact', label: 'SAY|HELLO', color: '#0E9F6E', bg: '#2A0E45', accent: '#D8B4FE', tag: 'Contact',
    body: `<h2 class="title huge">Hello<br><em>Everyone!</em> 👋</h2><a class="btn" href="https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}" target="_blank" rel="noopener">✉ ${EMAIL}</a>` },
  { id: 'hobbies', label: 'OFF|DUTY', color: '#E8590C', bg: '#0B1F4D', accent: '#93C5FD', tag: 'Hobbies',
    body: '<h2 class="title">Laptop off, <em>game on.</em></h2>' + list([['🏏', 'Cricket', 'Play'], ['🧩', 'Building things', 'Create'], ['🔭', 'Exploring tech', 'Discover']]) },
  { id: 'coding', label: 'CODE|LAB', color: '#1D4ED8', bg: '#2B1503', accent: '#FDBA74', tag: 'Coding Skills',
    body: '<h2 class="title">My <em>tech stack.</em></h2>' + list([['01', 'HTML', 'Structure'], ['02', 'CSS', 'Design'], ['03', 'JavaScript', 'Interaction'], ['04', 'Python', 'Programming']]) },
  { id: 'ai', label: 'AI|POWER', color: '#DB2777', bg: '#06323D', accent: '#67E8F9', tag: 'AI Skills',
    body: '<h2 class="title">My AI <em>co-pilot.</em></h2>' + list([['💡', 'Brainstorming', 'Ideas'], ['✍️', 'Prompting', 'Clarity'], ['🐞', 'Debugging', 'Fixes'], ['⚡', 'Workflows', 'Speed']]) },
  { id: 'future', label: 'NEXT|UP', color: '#A16207', bg: '#2E0A3A', accent: '#F0ABFC', tag: 'Future Plans',
    body: '<h2 class="title">Next level <em>loading…</em></h2>' + list([['01', 'Sharpen coding', 'Learn'], ['02', 'Useful products', 'Build'], ['03', 'Real projects', 'Launch']]) },
  { id: 'career', label: 'BIG|DREAM', color: '#DC2626', bg: '#0A2A17', accent: '#86EFAC', tag: 'Career',
    body: '<h2 class="title">Startups and <em>sixes.</em></h2>' + list([['🚀', 'Entrepreneurship', 'Goal'], ['💻', 'Technology', 'Passion'], ['🏏', 'Cricket', 'Ambition']]) }
];

const style = document.createElement('style');
style.textContent = `
.card{padding:calc(22px*var(--c)) calc(36px*var(--c));justify-content:center;overflow:hidden;background:radial-gradient(circle at 100% 0,color-mix(in srgb,var(--accent) 24%,transparent),transparent 65%)}
.card .inner{width:100%;text-align:left}
.card .tag{display:inline-block;background:var(--accent);color:#07111F;border-radius:99px;padding:calc(5px*var(--c)) calc(14px*var(--c));font-size:calc(12px*var(--c));font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.card .title{margin:calc(14px*var(--c)) 0 0;font-size:calc(40px*var(--c));font-weight:800;line-height:1.08;letter-spacing:-.03em;color:#fff}
.card .title.huge{font-size:calc(56px*var(--c))}
.card .title em{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;font-size:1.15em;color:var(--accent)}
.card .list{list-style:none;margin:calc(16px*var(--c)) 0 0;padding:0;display:grid;gap:calc(8px*var(--c))}
.card .list li{display:grid;grid-template-columns:calc(38px*var(--c)) 1fr auto;align-items:center;gap:calc(8px*var(--c));padding:calc(9px*var(--c)) calc(14px*var(--c));background:rgba(255,255,255,.08);border-left:calc(4px*var(--c)) solid var(--accent);border-radius:calc(8px*var(--c))}
.card .list .icon{font-size:calc(17px*var(--c));font-weight:800;color:var(--accent)}
.card .list b{font-size:calc(19px*var(--c));font-weight:800;color:#fff}
.card .list i{font-family:"Instrument Serif",serif;font-size:calc(19px*var(--c));color:var(--accent)}
.card .btn{display:inline-block;max-width:100%;margin-top:calc(26px*var(--c));padding:calc(14px*var(--c)) calc(24px*var(--c));background:var(--accent);color:#07111F;border-radius:99px;font-size:calc(18px*var(--c));font-weight:800;text-decoration:none;pointer-events:auto;overflow-wrap:anywhere;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.card .btn:hover{background:#fff}
`;
document.head.appendChild(style);

const L = 170, H = 100, D = 88, T = 4;
const need = (selector, tag, id, parent) => document.querySelector(selector) || parent.appendChild(Object.assign(document.createElement(tag), { id, className: id === 'card' ? 'card' : '' }));
const stage = document.querySelector('.stage') || document.body;
const canvas = need('#gl', 'canvas', 'gl', stage);
const card = need('#card', 'div', 'card', stage);
canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100vh;z-index:2';
card.style.position = 'absolute';
card.style.zIndex = 3;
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
add(box(62, 30, 30), steel, trolley);
const cable = add(new THREE.CylinderGeometry(2.4, 2.4, 1, 10), mat('#D9D6D0'), scene);
const hook = new THREE.Group();
scene.add(hook);
add(box(58, 22, 30), steel, hook, 0, 11);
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

function makeContainer(data, index) {
  const g = new THREE.Group();
  scene.add(g);
  const shell = new THREE.Group();
  g.add(shell);
  const outer = mat(data.color, ribs), inner = mat(data.bg), frame = mat(data.color);
  add(box(L, H, T), inner, shell, 0, 0, -D / 2);
  add(box(L, T, D), frame, shell, 0, H / 2);
  add(box(L, T, D), frame, shell, 0, -H / 2);
  add(box(T, H, D), outer, shell, -L / 2);
  add(box(T, H, D), outer, shell, L / 2);
  const doors = [-1, 1].map(side => {
    const pivot = new THREE.Group();
    pivot.position.set(side * L / 2, 0, D / 2);
    shell.add(pivot);
    add(box(L / 2, H, T), outer, pivot, -side * L / 4);
    return pivot;
  });
  const sign = add(new THREE.PlaneGeometry(L - 8, H - 8),
    new THREE.MeshBasicMaterial({ map: labelTexture(data.label, data.id, index), transparent: true }), shell, 0, 0, D / 2 + T);
  g.traverse(o => o.userData.index = index);
  shell.visible = false;
  return { ...data, index, g, shell, doors, sign, home: new THREE.Vector3(), k: 1 };
}

await Promise.race([
  document.fonts.load('900 40px Archivo').catch(() => {}),
  new Promise(done => setTimeout(done, 2000))
]);
const containers = DATA.map(makeContainer);

const rope = { x: 0, y: 0 };
let open = null, held = null, hovered = null, busy = true;
let railY = 0, idleY = 0;
const openPos = new THREE.Vector3();
const openScale = new THREE.Vector3();

function layout() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  const dist = (h / 2) / Math.tan(THREE.MathUtils.degToRad(10));
  const pitch = THREE.MathUtils.degToRad(8);
  camera.aspect = w / h;
  camera.position.set(w / 2, -h / 2 + Math.sin(pitch) * dist, Math.cos(pitch) * dist);
  camera.lookAt(w / 2, -h / 2, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  railY = -((document.querySelector('header')?.offsetHeight ?? 58) + 18);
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

  const top = -railY + 56;
  const width = Math.min(w * .9, 660);
  const height = Math.min(Math.max(width * .6, 400), h - top - 24);
  const f = .8;
  openPos.set(w / 2, -(top + height / 2), 0).sub(camera.position).multiplyScalar(f).add(camera.position);
  openScale.set(width / L * f, height / H * f, width / L * f);
  if (open) {
    open.g.position.copy(openPos);
    open.g.scale.copy(openScale);
    placeCard();
  }
  if (!held) {
    rope.x = w / 2;
    rope.y = idleY;
  }
}

function placeCard() {
  const { position, scale } = open.g;
  const point = (x, y) => {
    const p = new THREE.Vector3(position.x + x * scale.x, position.y + y * scale.y, position.z + (-D / 2 + T / 2) * scale.z).project(camera);
    return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight];
  };
  const [x1, y1] = point(-L / 2 + 3, H / 2 - 3);
  const [x2, y2] = point(L / 2 - 3, -H / 2 + 3);
  Object.assign(card.style, { left: x1 + 'px', top: y1 + 'px', width: x2 - x1 + 'px', height: y2 - y1 + 'px' });
  const inner = card.querySelector('.inner');
  let size = Math.min(1.15, (x2 - x1) / 500);
  card.style.setProperty('--c', size);
  while (inner.offsetHeight > y2 - y1 - 30 && size > .4) {
    size *= .95;
    card.style.setProperty('--c', size);
  }
}

const tween = (ms, fn) => new Promise(done => {
  const start = performance.now();
  (function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    fn(1 - (1 - t) ** 3, t);
    t < 1 ? requestAnimationFrame(step) : done();
  })(start);
});
const pause = ms => new Promise(done => setTimeout(done, ms));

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
  const from = c.g.position.clone(), small = c.g.scale.clone();
  await tween(550, t => {
    c.g.position.lerpVectors(from, openPos, t);
    c.g.scale.lerpVectors(small, openScale, t);
  });
  await tween(600, (_, t) => c.g.rotation.z = .03 * Math.sin(t * Math.PI * 3) * (1 - t));
  c.g.rotation.z = 0;
  await tween(420, t => setDoors(c, t));
  open = c;
  card.innerHTML = `<div class="inner"><div class="tag">0${c.index + 1} · ${c.tag}</div>${c.body}</div>`;
  card.style.setProperty('--accent', c.accent);
  placeCard();
  card.classList.add('on');
  pill?.classList.add('away');
}

async function putDown() {
  const c = open;
  open = null;
  card.classList.remove('on');
  card.innerHTML = '';
  await tween(250, t => setDoors(c, 1 - t));
  const from = c.g.position.clone(), big = c.g.scale.clone(), small = new THREE.Vector3().setScalar(c.k);
  await tween(450, t => {
    c.g.position.lerpVectors(from, c.home, t);
    c.g.scale.lerpVectors(big, small, t);
  });
  rope.x = c.home.x;
  rope.y = c.home.y + H / 2 * c.k;
  held = null;
  const y0 = rope.y;
  await tween(300, t => rope.y = y0 + (idleY - y0) * t);
  pill?.classList.remove('away');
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
  if (busy) return null;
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

const sky = document.createElement('canvas');
sky.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0';
stage.prepend(sky);
const pen = sky.getContext('2d');
const dots = Array.from({ length: DOTS }, () => ({
  x: Math.random(),
  y: Math.random(),
  size: 1 + Math.random() * 1.8,
  speed: 25 + Math.random() * 55,
  phase: Math.random() * 6.28
}));
let last = performance.now();

function drawDots(now) {
  const step = Math.max(0, Math.min(.05, (now - last) / 1000));
  last = now;
  if (sky.width !== innerWidth || sky.height !== innerHeight) {
    sky.width = innerWidth;
    sky.height = innerHeight;
  }
  pen.clearRect(0, 0, sky.width, sky.height);
  pen.fillStyle = DOT_COLOR;
  dots.forEach(d => {
    d.y += d.speed * DOT_SPEED * step / sky.height;
    if (d.y > 1) {
      d.y = 0;
      d.x = Math.random();
    }
    pen.globalAlpha = .5 + .5 * Math.abs(Math.sin(now / 600 + d.phase));
    pen.beginPath();
    pen.arc(d.x * sky.width, d.y * sky.height, d.size, 0, 6.28);
    pen.fill();
  });
}

addEventListener('resize', layout);
layout();

renderer.setAnimationLoop(now => {
  drawDots(now);
  containers.forEach(c => {
    if (c === held) return;
    const goal = c.home.y + (c === hovered ? 12 : 0);
    c.g.position.y += (goal - c.g.position.y) * .15;
  });
  let x = rope.x, y = rope.y;
  if (held) {
    const { position, scale } = held.g;
    const top = new THREE.Vector3(position.x, position.y + H / 2 * scale.y, position.z - D / 2 * scale.z);
    const ratio = camera.position.z / (camera.position.z - top.z);
    top.sub(camera.position).multiplyScalar(ratio).add(camera.position);
    x = top.x;
    y = top.y;
  }
  const topY = railY - 31;
  const length = Math.max(1, topY - y - 24);
  trolley.position.set(x, railY - 6, 6);
  hook.position.set(x, y, 6);
  cable.scale.y = length;
  cable.position.set(x, topY - length / 2, 6);
  renderer.render(scene, camera);
});

async function intro() {
  const centerX = innerWidth / 2;
  const centerY = -innerHeight * .48;
  const radius = Math.min(innerWidth * .32, innerHeight * .28);

  const place = (c, turn, line, size) => {
    const angle = Math.PI / 2 - c.index * Math.PI * 2 / containers.length - turn;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    c.shell.position.set((x - c.home.x) / c.k * (1 - line), (y - c.home.y) / c.k * (1 - line), 0);
    c.shell.scale.setScalar(Math.max(.001, size));
  };

  await pause(500);

  await Promise.all(containers.map(async (c, i) => {
    await pause(i * 140);
    place(c, 0, 0, 0);
    c.shell.visible = true;
    await tween(500, t => place(c, 0, 0, SMALL * t));
  }));

  await tween(SPIN_TIME, (_, t) => {
    const smooth = t * t * (3 - 2 * t);
    containers.forEach(c => place(c, smooth * Math.PI * 2 * TURNS, 0, SMALL));
  });

  await pause(250);

  await tween(LINE_TIME, t => containers.forEach(c => place(c, Math.PI * 2 * TURNS, t, SMALL + (1 - SMALL) * t)));

  containers.forEach(c => {
    c.shell.position.set(0, 0, 0);
    c.shell.scale.setScalar(1);
  });

  busy = false;
}

intro();
}

const fail = error => document.body.insertAdjacentHTML('beforeend', `<pre style="position:fixed;left:10px;bottom:10px;z-index:99;max-width:95%;white-space:pre-wrap;background:#fff;color:#c00;padding:12px">${error.message || error}</pre>`);
const run = () => start().catch(fail);
document.readyState === 'loading' ? addEventListener('DOMContentLoaded', run) : run();
