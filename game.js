const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const keys = new Set();
const cashEl = document.querySelector('#cash');
const modeEl = document.querySelector('#mode');
const wantedEl = document.querySelector('#wanted');

const world = { w: 2400, h: 1600 };
const player = { x: 470, y: 420, r: 13, speed: 190, inCar: null };
const camera = { x: 0, y: 0 };
let cash = 0;
let wanted = 0;
let last = performance.now();

const roads = [
  { x: 0, y: 350, w: world.w, h: 150 }, { x: 0, y: 900, w: world.w, h: 150 },
  { x: 530, y: 0, w: 150, h: world.h }, { x: 1450, y: 0, w: 150, h: world.h }
];
const cars = [
  { x: 380, y: 425, color: '#e85d75', angle: 0, occupied: false },
  { x: 830, y: 425, color: '#5da9e8', angle: 0, occupied: false },
  { x: 1220, y: 975, color: '#f4d35e', angle: 0, occupied: false },
  { x: 1690, y: 975, color: '#9b72cf', angle: 0, occupied: false }
];
const pickups = [
  { x: 260, y: 260, taken: false }, { x: 760, y: 700, taken: false },
  { x: 1830, y: 720, taken: false }, { x: 1980, y: 1230, taken: false }
];
const people = Array.from({ length: 20 }, (_, i) => ({
  x: 80 + (i * 173) % 2200, y: 80 + (i * 97) % 1400, color: ['#ffb4a2', '#bde0fe', '#caffbf'][i % 3]
}));

addEventListener('keydown', e => { keys.add(e.key.toLowerCase()); if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase())) e.preventDefault(); });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

function down(...names) { return names.some(name => keys.has(name)); }
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function nearCar() { return cars.find(car => Math.hypot(car.x - player.x, car.y - player.y) < 48); }

function update(dt) {
  if (down('e')) {
    keys.delete('e');
    if (player.inCar) { player.inCar.occupied = false; player.x += 34; player.inCar = null; }
    else { const car = nearCar(); if (car) { player.inCar = car; car.occupied = true; } }
  }
  const speed = player.inCar ? 330 : player.speed;
  let dx = (down('d','arrowright') ? 1 : 0) - (down('a','arrowleft') ? 1 : 0);
  let dy = (down('s','arrowdown') ? 1 : 0) - (down('w','arrowup') ? 1 : 0);
  const length = Math.hypot(dx, dy) || 1;
  player.x = clamp(player.x + dx / length * speed * dt, 25, world.w - 25);
  player.y = clamp(player.y + dy / length * speed * dt, 25, world.h - 25);
  if (player.inCar) { player.inCar.x = player.x; player.inCar.y = player.y; }
  for (const pickup of pickups) if (!pickup.taken && Math.hypot(pickup.x - player.x, pickup.y - player.y) < 28) { pickup.taken = true; cash += 100; }
  camera.x = clamp(player.x - canvas.width / 2, 0, world.w - canvas.width);
  camera.y = clamp(player.y - canvas.height / 2, 0, world.h - canvas.height);
  cashEl.textContent = cash;
  modeEl.textContent = player.inCar ? 'Driving' : 'On foot';
  wantedEl.textContent = '★'.repeat(wanted) + '☆'.repeat(5 - wanted);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.save(); ctx.translate(-camera.x, -camera.y);
  ctx.fillStyle = '#6c9b68'; ctx.fillRect(0, 0, world.w, world.h);
  for (let x = 0; x < world.w; x += 160) for (let y = 0; y < world.h; y += 160) { if (roads.some(r => x < r.x+r.w && x+120 > r.x && y < r.y+r.h && y+120 > r.y)) continue; ctx.fillStyle = (x+y)%320 ? '#b8a07a' : '#d2b48c'; ctx.fillRect(x+18, y+18, 110, 105); }
  for (const road of roads) { ctx.fillStyle = '#414850'; ctx.fillRect(road.x, road.y, road.w, road.h); ctx.strokeStyle = '#e6d69a'; ctx.setLineDash([22, 18]); ctx.lineWidth = 3; ctx.beginPath(); if (road.w > road.h) { ctx.moveTo(road.x, road.y+road.h/2); ctx.lineTo(road.x+road.w, road.y+road.h/2); } else { ctx.moveTo(road.x+road.w/2, road.y); ctx.lineTo(road.x+road.w/2, road.y+road.h); } ctx.stroke(); ctx.setLineDash([]); }
  for (const pickup of pickups) if (!pickup.taken) { ctx.fillStyle = '#4cc9f0'; ctx.beginPath(); ctx.arc(pickup.x, pickup.y, 12 + Math.sin(performance.now()/180)*3, 0, Math.PI*2); ctx.fill(); }
  for (const car of cars) { ctx.fillStyle = car.color; ctx.fillRect(car.x-28, car.y-15, 56, 30); ctx.fillStyle = '#19212a'; ctx.fillRect(car.x-10, car.y-11, 20, 22); ctx.fillStyle = '#111'; ctx.fillRect(car.x-20, car.y-18, 12, 6); ctx.fillRect(car.x+8, car.y+12, 12, 6); }
  for (const person of people) { ctx.fillStyle = person.color; ctx.beginPath(); ctx.arc(person.x, person.y, 8, 0, Math.PI*2); ctx.fill(); }
  ctx.fillStyle = player.inCar ? 'transparent' : '#fff'; if (!player.inCar) { ctx.beginPath(); ctx.arc(player.x, player.y, player.r, 0, Math.PI*2); ctx.fill(); }
  ctx.restore();
}

function loop(now) { const dt = Math.min((now - last) / 1000, 0.05); last = now; update(dt); draw(); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
