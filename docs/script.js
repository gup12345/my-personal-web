
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const EMAIL = 'sakshamgupta3512@gmail.com';

const DATA = [
  {
    id: 'about',
    label: 'WHO|AM I?',
    color: '#7C3AED',
    bg: '#062F2B',
    accent: '#5EEAD4',
    tag: 'About Me',
    body: '<h2 class="title huge">I’m <em>Saksham</em><br>from Uttar Pradesh,<br>India.</h2>'
  },
  {
    id: 'contact',
    label: 'SAY|HELLO',
    color: '#0E9F6E',
    bg: '#2A0E45',
    accent: '#D8B4FE',
    tag: 'Contact',
    body: `<h2 class="title huge">Hello<br><em>Everyone!</em> 👋</h2>
    <a class="btn" href="https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}" target="_blank" rel="noopener">✉ ${EMAIL}</a>`
  },
  {
    id: 'hobbies',
    label: 'OFF|DUTY',
    color: '#E8590C',
    bg: '#0B1F4D',
    accent: '#93C5FD',
    tag: 'Hobbies',
    body: '<h2 class="title">Laptop off, <em>game on.</em></h2>' +
      makeList([
        ['🏏', 'Cricket', 'Play'],
        ['🧩', 'Building things', 'Create'],
        ['🔭', 'Exploring tech', 'Discover']
      ])
  },
  {
    id: 'coding',
    label: 'CODE|LAB',
    color: '#1D4ED8',
    bg: '#2B1503',
    accent: '#FDBA74',
    tag: 'Coding Skills',
    body: '<h2 class="title">My <em>tech stack.</em></h2>' +
      makeList([
        ['01', 'HTML', 'Structure'],
        ['02', 'CSS', 'Design'],
        ['03', 'JavaScript', 'Interaction'],
        ['04', 'Python', 'Programming']
      ])
  },
  {
    id: 'ai',
    label: 'AI|POWER',
    color: '#DB2777',
    bg: '#06323D',
    accent: '#67E8F9',
    tag: 'AI Skills',
    body: '<h2 class="title">My AI <em>co-pilot.</em></h2>' +
      makeList([
        ['💡', 'Brainstorming', 'Ideas'],
        ['✍️', 'Prompting', 'Clarity'],
        ['🐞', 'Debugging', 'Fixes'],
        ['⚡', 'Workflows', 'Speed']
      ])
  },
  {
    id: 'future',
    label: 'NEXT|UP',
    color: '#A16207',
    bg: '#2E0A3A',
    accent: '#F0ABFC',
    tag: 'Future Plans',
    body: '<h2 class="title">Next level <em>loading…</em></h2>' +
      makeList([
        ['01', 'Sharpen coding', 'Learn'],
        ['02', 'Useful products', 'Build'],
        ['03', 'Real projects', 'Launch']
      ])
  },
  {
    id: 'career',
    label: 'BIG|DREAM',
    color: '#DC2626',
    bg: '#0A2A17',
    accent: '#86EFAC',
    tag: 'Career',
    body: '<h2 class="title">Startups and <em>sixes.</em></h2>' +
      makeList([
        ['🚀', 'Entrepreneurship', 'Goal'],
        ['💻', 'Technology', 'Passion'],
        ['🏏', 'Cricket', 'Ambition']
      ])
  }
];

function makeList(items) {
  return `<ul class="list">
    ${items.map(([icon, name, note]) => `
      <li>
        <span class="icon">${icon}</span>
        <b>${name}</b>
        <i>${note}</i>
      </li>
    `).join('')}
  </ul>`;
}

// Styles for the opened container
const style = document.createElement('style');

style.textContent = `
.card {
  padding: calc(22px * var(--c)) calc(36px * var(--c));
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(
    circle at 100% 0,
    color-mix(in srgb, var(--accent) 24%, transparent),
    transparent 65%
  );
}

.card .inner {
  width: 100%;
  text-align: left;
}

.card .tag {
  display: inline-block;
  background: var(--accent);
  color: #07111F;
  border-radius: 99px;
  padding: calc(5px * var(--c)) calc(14px * var(--c));
  font-size: calc(12px * var(--c));
  font-weight: 800;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.card .title {
  margin: calc(14px * var(--c)) 0 0;
  font-size: calc(40px * var(--c));
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -.03em;
  color: #fff;
}

.card .title.huge {
  font-size: calc(56px * var(--c));
}

.card .title em {
  font-family: "Instrument Serif", serif;
  font-style: italic;
  font-weight: 400;
  font-size: 1.15em;
  color: var(--accent);
}

.card .list {
  list-style: none;
  margin: calc(16px * var(--c)) 0 0;
  padding: 0;
  display: grid;
  gap: calc(8px * var(--c));
}

.card .list li {
  display: grid;
  grid-template-columns: calc(38px * var(--c)) 1fr auto;
  align-items: center;
  gap: calc(8px * var(--c));
  padding: calc(9px * var(--c)) calc(14px * var(--c));
  background: rgba(255,255,255,.08);
  border-left: calc(4px * var(--c)) solid var(--accent);
  border-radius: calc(8px * var(--c));
}

.card .list .icon {
  font-size: calc(17px * var(--c));
  font-weight: 800;
  color: var(--accent);
}

.card .list b {
  font-size: calc(19px * var(--c));
  font-weight: 800;
  color: #fff;
}

.card .list i {
  font-family: "Instrument Serif", serif;
  font-size: calc(19px * var(--c));
  color: var(--accent);
}

.card .btn {
  display: inline-block;
  max-width: 100%;
  margin-top: calc(26px * var(--c));
  padding: calc(14px * var(--c)) calc(24px * var(--c));
  background: var(--accent);
  color: #07111F;
  border-radius: 99px;
  font-size: calc(18px * var(--c));
  font-weight: 800;
  text-decoration: none;
  pointer-events: auto;
  overflow-wrap: anywhere;
  box-shadow: 0 8px 24px rgba(0,0,0,.35);
}

.card .btn:hover {
  background: #fff;
}
`;

document.head.appendChild(style);

// Scene setup
const WIDTH = 170;
const HEIGHT = 100;
const DEPTH = 88;
const THICKNESS = 4;

const canvas = document.getElementById('gl');
const card = document.getElementById('card');
const pill = document.querySelector('.pill');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(20, 1, 10, 20000);

scene.add(new THREE.AmbientLight(0xffffff, 2.2));

const sunlight = new THREE.DirectionalLight(0xfffaf4, .78);
sunlight.position.set(-500, 1500, 1100);
scene.add(sunlight);

function material(color, map = null) {
  return new THREE.MeshStandardMaterial({
    color,
    map,
    roughness: .55
  });
}

function addMesh(geometry, mat, parent, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function makeBox(w, h, d) {
  return new THREE.BoxGeometry(w, h, d);
}

const steel = material('#E4E1DC');

// Crane rail
const rail = addMesh(
  new THREE.CylinderGeometry(6.5, 6.5, 9000, 24),
  steel,
  scene
);

rail.rotation.z = Math.PI / 2;

// Crane trolley
const trolley = new THREE.Group();
scene.add(trolley);

addMesh(
  new RoundedBoxGeometry(62, 30, 30, 4, 7),
  steel,
  trolley
);

// Crane cable
const cable = addMesh(
  new THREE.CylinderGeometry(2.4, 2.4, 1, 10),
  material('#D9D6D0'),
  scene
);

// Crane hook
const hook = new THREE.Group();
scene.add(hook);

addMesh(
  new RoundedBoxGeometry(58, 22, 30, 3, 6),
  steel,
  hook,
  0, 11
);

addMesh(makeBox(90, 6, 10), steel, hook, 0, 2);

// Container stripes
function makeStripes() {
  const textureCanvas = document.createElement('canvas');
  textureCanvas.width = 16;
  textureCanvas.height = 4;

  const ctx = textureCanvas.getContext('2d');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 16, 4);

  ctx.fillStyle = '#bbb';
  ctx.fillRect(0, 0, 6, 4);

  const texture = new THREE.CanvasTexture(textureCanvas);

  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.x = 14;
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

const stripes = makeStripes();

// Container labels
function makeLabel(data, index) {
  const labelCanvas = document.createElement('canvas');

  labelCanvas.width = 1024;
  labelCanvas.height = 582;

  const ctx = labelCanvas.getContext('2d');

  ctx.fillStyle = '#fff';

  ctx.font = '900 58px Archivo, sans-serif';
  ctx.fillText(`0${index + 1} / ${data.id.toUpperCase()}`, 60, 90, 900);

  ctx.font = '900 160px Archivo, sans-serif';

  data.label.split('|').forEach((line, i) => {
    ctx.fillText(line, 60, 260 + i * 160, 900);
  });

  ctx.font = '900 48px Archivo, sans-serif';
  ctx.fillText('TAP TO OPEN →', 60, 540, 900);

  const texture = new THREE.CanvasTexture(labelCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

// Build a container
function createContainer(data, index) {
  const group = new THREE.Group();
  scene.add(group);

  const outer = material(data.color, stripes);
  const inside = material(data.bg);
  const frame = material(data.color);

  addMesh(
    makeBox(WIDTH, HEIGHT, THICKNESS),
    inside, group, 0, 0, -DEPTH / 2
  );

  addMesh(
    makeBox(WIDTH, THICKNESS, DEPTH),
    frame, group, 0, HEIGHT / 2
  );

  addMesh(
    makeBox(WIDTH, THICKNESS, DEPTH),
    frame, group, 0, -HEIGHT / 2
  );

  addMesh(
    makeBox(THICKNESS, HEIGHT, DEPTH),
    outer, group, -WIDTH / 2
  );

  addMesh(
    makeBox(THICKNESS, HEIGHT, DEPTH),
    outer, group, WIDTH / 2
  );

  const doors = [-1, 1].map(side => {
    const pivot = new THREE.Group();

    pivot.position.set(side * WIDTH / 2, 0, DEPTH / 2);
    group.add(pivot);

    addMesh(
      makeBox(WIDTH / 2, HEIGHT, THICKNESS),
      outer,
      pivot,
      -side * WIDTH / 4
    );

    return pivot;
  });

  const sign = addMesh(
    new THREE.PlaneGeometry(WIDTH - 8, HEIGHT - 8),
    new THREE.MeshBasicMaterial({
      map: makeLabel(data, index),
      transparent: true
    }),
    group,
    0, 0, DEPTH / 2 + THICKNESS
  );

  group.traverse(object => {
    object.userData.index = index;
  });

  return {
    ...data,
    index,
    group,
    doors,
    sign,
    home: new THREE.Vector3(),
    scale: 1
  };
}

await document.fonts.load('900 40px Archivo').catch(() => {});

const containers = DATA.map(createContainer);

// Animation state
const crane = { x: 0, y: 0 };

let opened = null;
let selected = null;
let hovered = null;
let busy = false;

let railY = 0;
let idleY = 0;

const openedPosition = new THREE.Vector3();
const openedScale = new THREE.Vector3();

// Set positions for the current screen
function layout() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  renderer.setSize(width, height, false);

  const distance = (height / 2) /
    Math.tan(THREE.MathUtils.degToRad(10));

  const pitch = THREE.MathUtils.degToRad(8);

  camera.aspect = width / height;

  camera.position.set(
    width / 2,
    -height / 2 + Math.sin(pitch) * distance,
    Math.cos(pitch) * distance
  );

  camera.lookAt(width / 2, -height / 2, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  const header = document.querySelector('header');

  railY = -(header.offsetHeight + 18);
  idleY = railY - 115;

  rail.position.set(width / 2, railY, -10);

  document.documentElement.style.setProperty('--rail', -railY + 'px');

  const columns = width < 800 ? 4 : 7;

  const size = Math.min(
    width / (columns * 190 + 20),
    height / 600
  );

  containers.forEach((container, index) => {
    const row = Math.floor(index / columns);

    const itemsInRow = Math.min(
      columns,
      containers.length - row * columns
    );

    const x = width / 2 +
      (index % columns - (itemsInRow - 1) / 2) * 190 * size;

    const bottom = height * .88 -
      row * (HEIGHT * size + 12);

    container.scale = size;

    container.home.set(
      x,
      -(bottom - HEIGHT * size / 2),
      0
    );

    if (container !== selected) {
      container.group.position.copy(container.home);
      container.group.scale.setScalar(size);
    }
  });

  const top = -railY + 56;
  const boxWidth = Math.min(width * .9, 660);

  const boxHeight = Math.min(
    Math.max(boxWidth * .6, 400),
    height - top - 24
  );

  const factor = .8;

  openedPosition.set(
    width / 2,
    -(top + boxHeight / 2),
    0
  );

  openedPosition.sub(camera.position)
    .multiplyScalar(factor)
    .add(camera.position);

  openedScale.set(
    boxWidth / WIDTH * factor,
    boxHeight / HEIGHT * factor,
    boxWidth / WIDTH * factor
  );

  if (opened) {
    opened.group.position.copy(openedPosition);
    opened.group.scale.copy(openedScale);
    positionCard();
  }

  if (!selected) {
    crane.x = width / 2;
    crane.y = idleY;
  }
}

// Place the HTML card over the open container
function positionCard() {
  if (!opened) return;

  const { position, scale } = opened.group;

  function projectPoint(x, y) {
    const point = new THREE.Vector3(
      position.x + x * scale.x,
      position.y + y * scale.y,
      position.z + (-DEPTH / 2 + THICKNESS / 2) * scale.z
    );

    point.project(camera);

    return [
      (point.x + 1) / 2 * window.innerWidth,
      (1 - point.y) / 2 * window.innerHeight
    ];
  }

  const [left, top] = projectPoint(
    -WIDTH / 2 + 3,
    HEIGHT / 2 - 3
  );

  const [right, bottom] = projectPoint(
    WIDTH / 2 - 3,
    -HEIGHT / 2 + 3
  );

  Object.assign(card.style, {
    left: left + 'px',
    top: top + 'px',
    width: right - left + 'px',
    height: bottom - top + 'px'
  });

  const inner = card.querySelector('.inner');

  let size = Math.min(1.15, (right - left) / 500);

  card.style.setProperty('--c', size);

  if (inner) {
    while (inner.offsetHeight > bottom - top - 30 && size > .4) {
      size *= .95;
      card.style.setProperty('--c', size);
    }
  }
}

// Small animation helper
function animate(duration, callback) {
  return new Promise(resolve => {
    const start = performance.now();

    function update(now) {
      const progress = Math.min(
        1,
        Math.max(0, (now - start) / duration)
      );

      const smooth = 1 - (1 - progress) ** 3;

      callback(smooth, progress);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        resolve();
      }
    }

    requestAnimationFrame(update);
  });
}

// Open or close the container doors
function moveDoors(container, amount) {
  container.doors[0].rotation.y = -2.1 * amount;
  container.doors[1].rotation.y = 2.1 * amount;

  container.sign.visible = amount < .1;
}

// Pick up a container
async function pickUp(container) {
  const startX = crane.x;
  const startY = crane.y;

  const top = container.home.y +
    HEIGHT / 2 * container.scale;

  await animate(350, t => {
    crane.x = startX + (container.home.x - startX) * t;
  });

  await animate(350, t => {
    crane.y = startY + (top - startY) * t;
  });

  selected = container;

  const startPosition = container.group.position.clone();
  const startScale = container.group.scale.clone();

  await animate(550, t => {
    container.group.position.lerpVectors(
      startPosition,
      openedPosition,
      t
    );

    container.group.scale.lerpVectors(
      startScale,
      openedScale,
      t
    );
  });

  await animate(600, (_, t) => {
    container.group.rotation.z =
      .03 * Math.sin(t * Math.PI * 3) * (1 - t);
  });

  container.group.rotation.z = 0;

  await animate(420, t => {
    moveDoors(container, t);
  });

  opened = container;

  card.innerHTML = `
    <div class="inner">
      <div class="tag">
        0${container.index + 1} · ${container.tag}
      </div>
      ${container.body}
    </div>
  `;

  card.style.setProperty('--accent', container.accent);

  positionCard();

  card.classList.add('on');
  pill?.classList.add('away');
}

// Put the open container back
async function putDown() {
  const container = opened;

  if (!container) return;

  opened = null;

  card.classList.remove('on');
  card.innerHTML = '';

  await animate(250, t => {
    moveDoors(container, 1 - t);
  });

  const startPosition = container.group.position.clone();
  const startScale = container.group.scale.clone();

  const normalScale = new THREE.Vector3()
    .setScalar(container.scale);

  await animate(450, t => {
    container.group.position.lerpVectors(
      startPosition,
      container.home,
      t
    );

    container.group.scale.lerpVectors(
      startScale,
      normalScale,
      t
    );
  });

  container.group.rotation.set(0, 0, 0);

  crane.x = container.home.x;
  crane.y = container.home.y + HEIGHT / 2 * container.scale;

  selected = null;

  const startY = crane.y;

  await animate(300, t => {
    crane.y = startY + (idleY - startY) * t;
  });

  pill?.classList.remove('away');
}

// Open a selected container
async function showContainer(container) {
  if (busy) return;

  busy = true;

  const previous = opened;

  if (previous) {
    await putDown();
  }

  if (container && container !== previous) {
    await pickUp(container);
  }

  busy = false;
}

// Find the container under the pointer
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function getContainer(event) {
  mouse.set(
    event.clientX / window.innerWidth * 2 - 1,
    1 - event.clientY / window.innerHeight * 2
  );

  raycaster.setFromCamera(mouse, camera);

  const objects = containers.map(item => item.group);
  const result = raycaster.intersectObjects(objects, true);

  if (!result.length) return null;

  const index = result[0].object.userData.index;

  return containers[index] || null;
}

// Mouse and touch controls
let pointerStart = null;

canvas.addEventListener('pointerdown', event => {
  pointerStart = {
    x: event.clientX,
    y: event.clientY,
    id: event.pointerId
  };
});

canvas.addEventListener('pointerup', event => {
  if (!pointerStart || pointerStart.id !== event.pointerId) {
    return;
  }

  const distance = Math.hypot(
    event.clientX - pointerStart.x,
    event.clientY - pointerStart.y
  );

  pointerStart = null;

  if (distance > 12) return;

  if (event.pointerType === 'mouse' && event.button !== 0) {
    return;
  }

  const container = getContainer(event);

  if (container) {
    event.preventDefault();
    showContainer(container);
  }
});

canvas.addEventListener('pointercancel', () => {
  pointerStart = null;
});

canvas.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;

  hovered = getContainer(event);
  canvas.style.cursor = hovered ? 'pointer' : 'default';
});

canvas.addEventListener('pointerleave', () => {
  hovered = null;
  canvas.style.cursor = 'default';
});

// Navigation links
document.querySelectorAll('#nav-links a, .contact-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    const id = link.getAttribute('href').slice(1);
    const container = containers.find(item => item.id === id);

    showContainer(container || null);
  });
});

// Hidden menu buttons
document.querySelectorAll('#menu button').forEach((button, index) => {
  button.addEventListener('click', () => {
    showContainer(containers[index] || null);
  });
});

// Resize the scene
window.addEventListener('resize', layout);

layout();

// Main animation
renderer.setAnimationLoop(() => {
  containers.forEach(container => {
    if (container === selected) return;

    const lift = container === hovered ? 12 : 0;
    const targetY = container.home.y + lift;

    container.group.position.y +=
      (targetY - container.group.position.y) * .15;
  });

  let x = crane.x;
  let y = crane.y;

  if (selected) {
    const { position, scale } = selected.group;

    const top = new THREE.Vector3(
      position.x,
      position.y + HEIGHT / 2 * scale.y,
      position.z - DEPTH / 2 * scale.z
    );

    const ratio = camera.position.z /
      (camera.position.z - top.z);

    top.sub(camera.position)
      .multiplyScalar(ratio)
      .add(camera.position);

    x = top.x;
    y = top.y;
  }

  const cableTop = railY - 31;
  const length = Math.max(10, cableTop - y - 24);

  trolley.position.set(x, railY - 6, 8);
  hook.position.set(x, y, 8);

  cable.visible = true;
  cable.scale.set(1, length, 1);
  cable.position.set(x, cableTop - length / 2, 8);

  renderer.render(scene, camera);
});

// Intro animation
async function playIntro() {
  busy = true;

  const width = window.innerWidth;
  const height = window.innerHeight;

  const centerX = width / 2;
  const centerY = -height / 2;

  const radius = Math.min(width * .32, height * .28);

  const starts = containers.map((container, index) => {
    const angle = (index / containers.length) * Math.PI * 2;
    const bottom = height * .88 -
  row * (HEIGHT * size + 12);
