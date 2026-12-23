// Night Market: a rain-soaked alley of neon food stalls. Buildings rise on both sides, wires
// carry lanterns over the alley, steam comes off the pots, a neon gate with her name at the entrance,
// five project shops down the alley and a phone kiosk at the end.
import * as THREE from 'three';
import * as K from './kit.js';

const PINK = '#ff3fa8'; const CYAN = '#5fe9ff'; const ORANGE = '#ff9a3c'; const GREEN = '#7cf29a';
const ALLEY = { half: 3.4, start: 8, end: -32 };
const WOOD = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.7 });
const DARKWOOD = new THREE.MeshStandardMaterial({ color: 0x2c1d14, roughness: 0.7 });
const TIN = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.45, metalness: 0.7 });
const CONCRETE = new THREE.MeshStandardMaterial({ color: 0x23262c, roughness: 0.95 });
const PLASTIC = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 });
const PAPER = (c, k = 1.0) => new THREE.MeshStandardMaterial({ color: 0x1a1008, emissive: c, emissiveIntensity: k, roughness: 0.9 });
// the noodle bar's kitchen
const BOWL = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.35 });
const BOWLRIM = new THREE.MeshStandardMaterial({ color: 0x2a4a8a, roughness: 0.4 });
const BROTH = new THREE.MeshStandardMaterial({ color: 0x8a4a12, roughness: 0.2, metalness: 0.1, emissive: 0x3a1a04, emissiveIntensity: 0.5 });
const NOODLE = new THREE.MeshStandardMaterial({ color: 0xf1dc9c, roughness: 0.6 });
const NOODLE_RAW = new THREE.MeshStandardMaterial({ color: 0xe9d493, roughness: 0.7 });
const BAMBOO = new THREE.MeshStandardMaterial({ color: 0xc9a465, roughness: 0.8 });
const BAMBOO_D = new THREE.MeshStandardMaterial({ color: 0x8a6a3a, roughness: 0.8 });
const DUMPLING = new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: 0.5 });
const WOKMAT = new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.35, metalness: 0.8, side: THREE.DoubleSide });
const FLAME = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0.85, toneMapped: false });
const GLASS = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.25 });

// the five project shops line the alley, left and right in turn
export const SHOPS = [
  { x: -3.5, z: -14.2, side: -1 }, { x: 3.5, z: -16.9, side: 1 }, { x: -3.5, z: -19.6, side: -1 }, { x: 3.5, z: -22.3, side: 1 }, { x: -3.5, z: -25.0, side: -1 },
];
// where to stand to look at a shop: across the alley from it, level with the counter, the shop filling its own half of the frame
export function shopView(s, narrow = false) {
  if (narrow) return { eye: [0, 1.55, s.z + 3.4], look: [s.side * 2.2, 1.85, s.z - 0.4] };
  return { eye: [-s.side * 1.0, 1.55, s.z + 3.2], look: [s.side * 1.6, 1.7, s.z - 1.6] };
}
export const STOPS = {
  hero: { eye: [0, 1.75, 10.4], look: [0, 3.0, -1] },
  heroNarrow: { eye: [0, 1.75, 13.6], look: [0, 3.0, -1] },   // a phone is tall and narrow: stand further back so the name fits
  about: { eye: [-0.9, 1.65, 0.6], look: [3.4, 1.5, -2.2] },
  skills: { eye: [0.6, 1.45, -8.2], look: [-3.4, 1.5, -9.5] },   // the whole stall, awning to counter
  skillsNarrow: { eye: [0.9, 1.45, -9.1], look: [-3.5, 1.5, -9.3] },   // a phone: straight on, further back
  projects: shopView(SHOPS[0]),
  contact: { eye: [-0.2, 1.65, -26.4], look: [-1.0, 1.45, -30.4] },
};
export const PROJECTS = [
  { no: '01', name: 'MEDI-O', kind: 'SECURE ONLINE PHARMACY', color: 0xff9a3c, stack: ['PHP', 'MYSQL', 'AJAX', 'JQUERY'] },
  { no: '02', name: 'HOUR MARKERS', kind: 'WATCH STORE', color: 0xffd166, stack: ['PHP', 'JAVASCRIPT'] },
  { no: '03', name: 'IMAGE CONVERTER PRO', kind: 'PHOTO STUDIO · PHOTO SESSIONS', color: 0xff3fa8, stack: ['REACT', 'NODE.JS', 'EXPRESS', 'SHARP', 'POSTGRES'], lab: true },
  { no: '04', name: 'MUNASINGHE INTL', kind: 'EXPORT BUSINESS', color: 0x7cf29a, stack: ['WORDPRESS', 'SEO'] },
  { no: '05', name: 'SERANDI', kind: 'JEWELRY STORE', color: 0x5fe9ff, stack: ['PHP', 'MYSQL'] },
];
// the photo lab's prints: small copies of Image Converter Pro's screens, four on the lightbox strip and three pegged under the awning
export const LAB_PRINTS = {
  strip: [['img/icp/t-01-load.jpg', 'LOAD'], ['img/icp/t-02-contact-sheet.jpg', 'SHEET'], ['img/icp/t-05-pro.jpg', 'PRO'], ['img/icp/t-08-admin-overview.jpg', 'CONSOLE']],
  pegged: ['img/icp/t-04-free-roll.jpg', 'img/icp/t-06-pro-pass.jpg', 'img/icp/t-07-accounts.jpg'],
};
// what the noodle bar cooks to order: the four courses of the stack, and the skills are the ingredients
export const COURSES = [
  { name: 'Pad Thai', category: 'Front end', note: 'Tamarind, lime & a little wok magic. Bright interfaces, made to order.', color: 0x5fe9ff, css: '#5fe9ff', cook: 'wok', noodle: 0xf1dc9c, broth: null, items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { name: 'Shoyu Ramen', category: 'Back end', note: 'A slow-simmered soy broth. The logic behind every delicious bowl.', color: 0xff3fa8, css: '#ff3fa8', cook: 'pot', noodle: 0xf1dc9c, broth: 0x8a4a12, items: ['PHP', 'Node.js', 'Python'] },
  { name: 'Miso Udon', category: 'Database', note: 'Thick noodles, deep miso flavour. A dependable foundation.', color: 0x7cf29a, css: '#7cf29a', cook: 'pot', noodle: 0xf6efe0, broth: 0xb8862a, items: ['MySQL'] },
  { name: 'Yakisoba', category: 'Tools & workflow', note: 'Sizzling noodles with all the extras. The house special for getting things done.', color: 0xff9a3c, css: '#ff9a3c', cook: 'wok', noodle: 0xe8b86a, broth: null, items: ['Git', 'WordPress', 'Figma', 'Canva', 'Claude Code', 'ChatGPT'] },
];
const COOK_TIMING = { prep: 1.4, ingredient: 1.65, finish: 4.3 };
export const INGREDIENTS = COURSES.flatMap((c) => c.items.map((name) => ({ name, color: c.color })));

const awningTexture = (a, b) => {
  const tex = K.canvasTexture(256, 64, (ctx, w, h) => { for (let i = 0; i < 8; i += 1) { ctx.fillStyle = i % 2 ? a : b; ctx.fillRect(i * 32, 0, 32, h); } ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, h - 8, w, 8); });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 1);
  return tex;
};
const windowTexture = () => {
  const tex = K.canvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#0c0e14'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#15181f'; for (let y = 0; y < h; y += 64) ctx.fillRect(0, y + 56, w, 8);
    for (let y = 10; y < h; y += 64) for (let x = 10; x < w; x += 44) {
      const r = Math.random();
      if (r < 0.45) { ctx.fillStyle = r < 0.12 ? '#ffb070' : r < 0.25 ? '#5fe9ff' : '#ffe6c8'; ctx.globalAlpha = 0.25 + Math.random() * 0.6; ctx.fillRect(x, y, 26, 34); ctx.globalAlpha = 1; }
      else { ctx.fillStyle = '#05060a'; ctx.fillRect(x, y, 26, 34); }
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

export function buildScene() {
  const group = new THREE.Group();
  const lanterns = [];       // { mesh, mat, base, k, swing }
  const projectStalls = [];   // { g, sign, lamp, board, k, s }
  const neons = [];
  const steams = [];
  const stallLights = [];

  /* ---------- ground: wet asphalt with puddles ---------- */
  const asphalt = K.canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#15171c'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i += 1) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; for (let i = 0; i <= 4; i += 1) { ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke(); }
  });
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping; asphalt.repeat.set(4, 22);
  const groundMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.28, metalness: 0.45 });   // wet asphalt; dries out when the rain stops
  const ground = K.plane(9, 46, groundMat, 0, 0, -12);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; group.add(ground);
  const puddleMat = new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.03, metalness: 0.9, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 22; i += 1) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
    p.rotation.x = -Math.PI / 2; p.position.set((Math.random() - 0.5) * 5.5, 0.006, 6 - i * 1.8 - Math.random()); p.scale.set(0.5 + Math.random() * 0.9, 0.3 + Math.random() * 0.5, 1);
    group.add(p);
  }
  // kerbs and drains
  [-1, 1].forEach((s) => { group.add(K.box(0.3, 0.12, 46, CONCRETE, s * 3.55, 0.06, -12)); for (let z = 6; z > -32; z -= 4) group.add(K.box(0.5, 0.02, 0.7, TIN, s * 2.9, 0.005, z)); });

  /* ---------- buildings on both sides ---------- */
  const winTex = windowTexture();
  [-1, 1].forEach((s) => {
    const wallX = s * 4.7;
    group.add(K.box(1.4, 11, 46, CONCRETE, wallX + s * 0.7, 5.5, -12));
    const wm = new THREE.MeshStandardMaterial({ color: 0x0c0e14, roughness: 0.85, emissive: 0xffffff, emissiveMap: winTex.clone(), emissiveIntensity: 0.9 });
    wm.emissiveMap.repeat.set(9, 3); wm.emissiveMap.needsUpdate = true;
    const face = K.plane(46, 8, wm, wallX - s * 0.01, 6.9, -12); face.rotation.y = -s * Math.PI / 2; group.add(face);
    // balconies, AC units, pipes
    for (let i = 0; i < 9; i += 1) {
      const z = 5 - i * 4.2;
      if (i % 2 === 0) { group.add(K.box(0.7, 0.08, 1.6, CONCRETE, wallX - s * 0.35, 3.3 + (i % 3) * 2.4, z)); for (let r = 0; r < 5; r += 1) group.add(K.box(0.02, 0.6, 0.02, TIN, wallX - s * 0.7, 3.62 + (i % 3) * 2.4, z - 0.7 + r * 0.35)); group.add(K.box(0.02, 0.02, 1.5, TIN, wallX - s * 0.7, 3.92 + (i % 3) * 2.4, z)); }
      const ac = K.box(0.5, 0.42, 0.5, TIN, wallX - s * 0.3, 2.9 + (i * 1.3) % 4, z + 1.2); group.add(ac);
      group.add(K.cyl(0.19, 0.19, 0.02, K.MAT.black, wallX - s * 0.56, 2.9 + (i * 1.3) % 4, z + 1.2, 16).rotateZ(Math.PI / 2));
      group.add(K.cyl(0.04, 0.04, 9, TIN, wallX - s * 0.15, 4.5, z - 1.5));
    }
  });
  // wires across the alley with lanterns and cables
  const lanternMats = [PAPER(0xff4a2a, 1.4), PAPER(0xffa030, 1.3), PAPER(0xff3fa8, 1.2), PAPER(0xffd166, 1.3)];
  const lanternGeo = new THREE.SphereGeometry(0.16, 16, 12); lanternGeo.scale(1, 1.25, 1);
  for (let z = 2; z > -30; z -= 3) {   // the first wire hangs behind the gate so nothing crosses the name
    group.add(K.cyl(0.008, 0.008, 7.4, K.MAT.black, 0, 3.5, z).rotateZ(Math.PI / 2));
    group.add(K.cyl(0.006, 0.006, 7.4, K.MAT.black, 0, 3.9, z + 0.4).rotateZ(Math.PI / 2));
    const n = 4;
    for (let i = 0; i < n; i += 1) {
      const x = -2.4 + i * 1.6 + (Math.random() - 0.5) * 0.4;
      const m = new THREE.Mesh(lanternGeo, lanternMats[(i + Math.abs(z)) % 4]);
      m.position.set(x, 3.15, z); group.add(m);
      group.add(K.cyl(0.004, 0.004, 0.16, K.MAT.black, x, 3.42, z));
      group.add(K.cyl(0.03, 0.03, 0.03, K.MAT.black, x, 2.94, z, 8));
      lanterns.push({ mesh: m, k: 0, seed: Math.random() * 10 });
    }
  }
  // the board on a project shop's wall: the name, what it is, what it is made with, a little mock of the site
  const shopBoardPainter = (pr) => (ctx, w, h) => {
    const c = K.hex(pr.color);
    ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; for (let i = 0; i < 500; i += 1) ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = c; ctx.font = `800 ${h * 0.2}px ${K.FONT}`; ctx.letterSpacing = '2px'; ctx.fillText(pr.no, w * 0.06, h * 0.17);
    ctx.fillStyle = '#f4ecd8'; ctx.font = `800 ${h * 0.12}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText(pr.name, w * 0.2, h * 0.135, w * 0.74);
    ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.055}px ${K.FONT}`; ctx.letterSpacing = '4px'; ctx.fillText(pr.kind, w * 0.2, h * 0.245, w * 0.74);
    ctx.fillStyle = c; ctx.fillRect(w * 0.06, h * 0.32, w * 0.88, 3);
    ctx.fillStyle = c; ctx.font = `800 ${h * 0.06}px ${K.FONT}`; ctx.letterSpacing = '4px'; ctx.fillText('MADE WITH', w * 0.06, h * 0.41);
    pr.stack.forEach((item, i) => {
      const y = h * (0.52 + i * 0.115);
      ctx.fillStyle = '#f4ecd8'; ctx.font = `700 ${h * 0.08}px ${K.FONT}`; ctx.letterSpacing = '2px'; ctx.fillText(item, w * 0.06, y);
      const nw = ctx.measureText(item).width;
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; for (let dx = w * 0.06 + nw + 12; dx < w * 0.5 - 10; dx += 12) ctx.fillRect(dx, y + 3, 4, 4);
    });
    const mx = w * 0.56; const my = h * 0.4; const mw = w * 0.38; const mh = h * 0.48;
    ctx.fillStyle = '#f0e6c8'; ctx.fillRect(mx, my, mw, mh);
    ctx.fillStyle = c; ctx.fillRect(mx, my, mw, mh * 0.14);
    ctx.fillStyle = '#1a1206'; ctx.globalAlpha = 0.8; ctx.fillRect(mx + mw * 0.06, my + mh * 0.24, mw * 0.5, mh * 0.14); ctx.globalAlpha = 0.3; ctx.fillRect(mx + mw * 0.06, my + mh * 0.46, mw * 0.88, mh * 0.06); ctx.fillRect(mx + mw * 0.06, my + mh * 0.58, mw * 0.7, mh * 0.06); ctx.globalAlpha = 1;
    [0.06, 0.37, 0.68].forEach((f) => { ctx.fillStyle = c; ctx.globalAlpha = 0.75; ctx.fillRect(mx + mw * f, my + mh * 0.72, mw * 0.26, mh * 0.2); ctx.globalAlpha = 1; });
    ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.045}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.textAlign = 'center'; ctx.fillText('LIVE \u00b7 OPEN THE SITE', mx + mw / 2, h * 0.95);
  };

  // the photo lab's lightbox: the name, what it is, and a strip of four frames from the app, repainted as each frame loads.
  // The contact sheet shows one captured frame at a time.
  const labImages = LAB_PRINTS.strip.map(([src]) => { const im = new Image(); im.decoding = 'async'; im.dataset.src = src; return im; });
  const labView = { on: false, img: null, no: '', title: '', total: '11', a: 1, tag: '', clock: '', due: 0, lead: 0, onLead: null };   // img is a still, or the roll's film while it plays
  let captureJob = null; let studioLens = null; let studioGlass = null; let shutterLight = null;
  const labBoardPainter = (pr) => (ctx, w, h, t = 0) => {
    const c = '#a8d4f1';
    ctx.fillStyle = '#101923'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; for (let i = 0; i < 500; i += 1) ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    if (labView.img) {
      // one frame, mounted on paper: the print fades up from red to full over the first moments, like paper in the developer
      const a = K.smooth(labView.a);
      const mx = w * 0.03; const my = h * 0.04; const mw = w * 0.94; const mh = h * 0.85;
      ctx.fillStyle = '#f4f2ee'; ctx.fillRect(mx, my, mw, mh);
      const ix = w * 0.05; const iy = h * 0.06; const iw = w * 0.9; const ih = h * 0.73;
      ctx.fillStyle = '#111115'; ctx.fillRect(ix, iy, iw, ih);
      const im = labView.img; const isVideo = im.tagName === 'VIDEO'; const nw = im.videoWidth || im.naturalWidth || 16; const nh = im.videoHeight || im.naturalHeight || 10;
      const s = Math.min(iw / nw, ih / nh); const dw = nw * s; const dh = nh * s;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = Math.max(0.05, a);
      if (!isVideo && (dw < iw - 2 || dh < ih - 2)) {
        // a tall or wide crop: the same picture, blown up and blurred, fills the rest of the mount behind it
        const cs = Math.max(iw / im.naturalWidth, ih / im.naturalHeight); const cw = im.naturalWidth * cs; const ch = im.naturalHeight * cs;
        ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip(); ctx.filter = 'blur(28px) brightness(0.45)'; ctx.drawImage(im, ix + (iw - cw) / 2, iy + (ih - ch) / 2, cw, ch); ctx.restore();
      }
      ctx.drawImage(im, ix + (iw - dw) / 2, iy + (ih - dh) / 2, dw, dh); ctx.globalAlpha = 1;
      if (isVideo) {
        // a colour reel: the recording keeps its colours and runs as film. The perforations sit still in the dark margin
        // either side, low in contrast, so they frame the picture without pulling the eye
        const vx = ix + (iw - dw) / 2; const vy = iy + (ih - dh) / 2; const band = (iw - dw) / 2;
        if (band > 8) {
          ctx.fillStyle = '#0b0d11'; ctx.fillRect(ix, iy, band, ih); ctx.fillRect(vx + dw, iy, band, ih);
          ctx.fillStyle = 'rgba(232,224,205,0.11)'; const hw = Math.min(band * 0.22, w * 0.016); const hh = ih * 0.05; const n = 8;
          for (let k = 0; k < n; k += 1) { const y = iy + (ih * (k + 0.5)) / n - hh / 2; [vx - band * 0.5 - hw / 2, vx + dw + band * 0.5 - hw / 2].forEach((x) => { ctx.beginPath(); ctx.roundRect(x, y, hw, hh, hh * 0.28); ctx.fill(); }); }
        }
        ctx.fillStyle = 'rgba(255,206,140,0.045)'; ctx.fillRect(vx, vy, dw, dh);   // a warm cast
        ctx.fillStyle = `rgba(0,0,0,${(0.025 + 0.025 * Math.sin(t * 7.3) * Math.sin(t * 1.9)).toFixed(3)})`; ctx.fillRect(vx, vy, dw, dh);   // a soft flicker
        ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let k = 0; k < 70; k += 1) ctx.fillRect(vx + Math.random() * dw, vy + Math.random() * dh, 2, 2);   // grain
        if (Math.sin(t * 1.3) > 0.985) { ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(vx + dw * (0.2 + 0.6 * ((Math.sin(Math.floor(t) * 12.9898) + 1) / 2)), vy, 1.5, dh); }   // the odd scratch
        const vg = ctx.createRadialGradient(vx + dw / 2, vy + dh / 2, dh * 0.45, vx + dw / 2, vy + dh / 2, dw * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.32)'); ctx.fillStyle = vg; ctx.fillRect(vx, vy, dw, dh);
        if (labView.lead > 0 && labView.lead0 >= 1) {
          // the leader: 3, 2, 1, then the film
          const u = labView.lead / 1.8; const num = Math.min(3, Math.ceil(u * 3)); const sweep = 1 - ((u * 3) % 1); const cx = vx + dw / 2; const cy = vy + dh / 2; const r = dh * 0.3;
          ctx.fillStyle = '#1a1712'; ctx.fillRect(vx, vy, dw, dh);
          ctx.strokeStyle = 'rgba(233,226,207,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(vx, cy); ctx.lineTo(vx + dw, cy); ctx.moveTo(cx, vy); ctx.lineTo(cx, vy + dh); ctx.stroke();
          ctx.fillStyle = 'rgba(233,226,207,0.16)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep * Math.PI * 2); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#e9e2cf'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#e9e2cf'; ctx.textAlign = 'center'; ctx.font = `800 ${dh * 0.4}px ${K.FONT}`; ctx.letterSpacing = '0px'; ctx.fillText(String(num), cx, cy + dh * 0.02); ctx.textAlign = 'left';
        }
      }
      ctx.fillStyle = `rgba(229,35,43,${(0.6 * (1 - a)).toFixed(3)})`; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = '#6b6257'; ctx.font = `700 ${h * 0.034}px ${K.FONT}`; ctx.letterSpacing = '3px';
      ctx.fillText(labView.tag || `FRAME ${labView.no}`, ix, h * 0.84); ctx.textAlign = 'right'; ctx.fillText('IMAGE CONVERTER PRO', ix + iw, h * 0.84); ctx.textAlign = 'left';
      ctx.fillStyle = c; ctx.font = `800 ${h * 0.056}px ${K.FONT}`; ctx.letterSpacing = '4px'; ctx.fillText(labView.title, w * 0.05, h * 0.945, w * 0.62);
      ctx.textAlign = 'right'; ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.038}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText(labView.clock || `${labView.no} OF ${labView.total}`, w * 0.95, h * 0.945); ctx.textAlign = 'left';
      return;
    }
    if (labView.pick) {
      // a roll under the pointer: its number fills the left of the screen, its name and the steps of its clip sit beside it
      const pk = labView.pick;
      ctx.fillStyle = pk.color; ctx.font = `800 ${h * 0.62}px ${K.FONT}`; ctx.letterSpacing = '0px'; ctx.fillText(pk.no, w * 0.05, h * 0.53);
      const nx = w * 0.05 + ctx.measureText(pk.no).width + w * 0.05;
      ctx.fillStyle = pk.color; ctx.font = `700 ${h * 0.045}px ${K.FONT}`; ctx.letterSpacing = '6px'; ctx.fillText('ROLL ' + pk.no + ' \u00b7 IN THIS CLIP', nx, h * 0.14);
      ctx.fillStyle = '#f4ecd8'; ctx.font = `800 ${h * 0.105}px ${K.FONT}`; ctx.letterSpacing = '2px'; ctx.fillText(pk.name, nx, h * 0.27, w * 0.95 - nx);
      ctx.fillStyle = pk.color; ctx.fillRect(nx, h * 0.345, w * 0.95 - nx, 3);
      const rowH = Math.min(h * 0.095, (h * 0.5) / pk.items.length);
      pk.items.forEach((item, i) => {
        const y = h * 0.43 + i * rowH;
        ctx.fillStyle = pk.color; ctx.font = `800 ${rowH * 0.6}px ${K.FONT}`; ctx.letterSpacing = '1px'; ctx.fillText(String(i + 1).padStart(2, '0'), nx, y);
        ctx.fillStyle = '#d5dee8'; ctx.font = `600 ${rowH * 0.6}px ${K.FONT}`; ctx.letterSpacing = '2px'; ctx.fillText(item, nx + w * 0.045, y, w * 0.95 - nx - w * 0.045);
      });
      ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.036}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText('IMAGE CONVERTER PRO', w * 0.05, h * 0.945); ctx.textAlign = 'right'; ctx.fillText('CLICK TO PLAY', w * 0.95, h * 0.945); ctx.textAlign = 'left';
      return;
    }
    ctx.fillStyle = c; ctx.font = `800 ${h * 0.17}px ${K.FONT}`; ctx.letterSpacing = '2px'; ctx.fillText(pr.no, w * 0.05, h * 0.16);
    ctx.fillStyle = '#f4ecd8'; ctx.font = `800 ${h * 0.1}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText(pr.name, w * 0.16, h * 0.125, w * 0.5);
    ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.045}px ${K.FONT}`; ctx.letterSpacing = '4px'; ctx.fillText(pr.kind, w * 0.16, h * 0.225, w * 0.5);
    ctx.textAlign = 'right';
    ctx.fillStyle = c; ctx.font = `800 ${h * 0.05}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText('PICK A ROLL · TAKE A SHOT', w * 0.95, h * 0.125);
    ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.04}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText(`${labView.total} FRAMES · HOW IT WORKS`, w * 0.95, h * 0.205);
    ctx.textAlign = 'left';
    // the strip: four frames, sprocket holes above and below
    const y0 = h * 0.34; const fh = h * 0.42; const gap = w * 0.02; const fw = (w * 0.9 - gap * 3) / 4;
    ctx.fillStyle = '#05040a'; ctx.fillRect(w * 0.035, y0 - h * 0.07, w * 0.93, fh + h * 0.14);
    ctx.fillStyle = 'rgba(244,236,216,0.55)';
    for (let x = w * 0.05; x < w * 0.95; x += w * 0.045) { ctx.fillRect(x, y0 - h * 0.05, w * 0.018, h * 0.025); ctx.fillRect(x, y0 + fh + h * 0.025, w * 0.018, h * 0.025); }
    LAB_PRINTS.strip.forEach(([, label], i) => {
      const x = w * 0.05 + i * (fw + gap); const im = labImages[i];
      ctx.fillStyle = '#1b1620'; ctx.fillRect(x, y0, fw, fh);
      if (im.complete && im.naturalWidth) {
        // cover the frame, keeping the top of the screen (the app's header) in view
        const s = Math.max(fw / im.naturalWidth, fh / im.naturalHeight); const dw = im.naturalWidth * s; const dh = im.naturalHeight * s;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y0, fw, fh); ctx.clip(); ctx.drawImage(im, x + (fw - dw) / 2, y0, dw, dh); ctx.restore();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(x, y0 + fh - h * 0.075, fw, h * 0.075);
      ctx.fillStyle = c; ctx.font = `800 ${h * 0.045}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText(`0${i + 1}  ${label}`, x + w * 0.012, y0 + fh - h * 0.037);
    });
    ctx.fillStyle = '#f4ecd8'; ctx.font = `700 ${h * 0.045}px ${K.FONT}`; ctx.letterSpacing = '3px'; ctx.fillText('MADE WITH  ' + pr.stack.join('  ·  '), w * 0.05, h * 0.92, w * 0.62);
    ctx.textAlign = 'right'; ctx.fillStyle = '#b8c0cc'; ctx.font = `600 ${h * 0.04}px ${K.FONT}`; ctx.fillText('LIVE · OPEN THE SITE', w * 0.95, h * 0.92); ctx.textAlign = 'left';
  };

  const steamTex = K.canvasTexture(64, 64, (ctx, w, h) => { const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); });
  const fires = [];
  const makeSteam = (g, x, y0, z, spread, n, rise, size = 0.09, opacity = 0.16) => {
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 1) { arr[i * 3] = x + (Math.random() - 0.5) * spread; arr[i * 3 + 1] = y0 + Math.random() * rise; arr[i * 3 + 2] = z + (Math.random() - 0.5) * spread; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const pts = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size, map: steamTex, transparent: true, opacity, depthWrite: false })); g.add(pts);
    const entry = { pts, arr, n, x0: x, z0: z, spread, y0, y1: y0 + rise, base: opacity, size0: size }; steams.push(entry); return entry;
  };

  /* ---------- the noodle bar's kitchen: bowls of noodles, a steamer, a wok on the fire, noodles hung to dry ---------- */
  const knotGeo = new THREE.TorusKnotGeometry(0.075, 0.014, 90, 8, 2, 5);
  const nestGeo = new THREE.TorusKnotGeometry(0.045, 0.011, 60, 6, 3, 4);
  const strandGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.78, 5);
  const EGGW = PLASTIC(0xfaf6ee); const YOLK = PLASTIC(0xf2b632); const GREEN = PLASTIC(0x4caf50); const CHILI = PLASTIC(0xd0261b); const PORK = PLASTIC(0xd9a08a);
  const noodleBowl = (g, x, z, rot = 0) => {
    const b = new THREE.Group(); b.position.set(x, 0.96, z); b.rotation.y = rot; g.add(b);
    b.add(K.cyl(0.15, 0.09, 0.1, BOWL, 0, 0.05, 0, 20)); b.add(K.cyl(0.155, 0.155, 0.016, BOWLRIM, 0, 0.1, 0, 20));
    b.add(K.cyl(0.135, 0.135, 0.01, BROTH, 0, 0.095, 0, 20));
    const nd = new THREE.Mesh(knotGeo, NOODLE); nd.position.y = 0.11; nd.scale.set(1, 0.35, 1); nd.rotation.y = rot * 3; b.add(nd);
    const egg = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), EGGW); egg.position.set(0.05, 0.1, -0.03); egg.scale.set(1, 0.7, 1.3); b.add(egg);
    b.add(K.sphere(0.02, YOLK, 0.05, 0.115, -0.03, 10));
    for (let i = 0; i < 6; i += 1) b.add(K.cyl(0.009, 0.009, 0.014, GREEN, (Math.random() - 0.5) * 0.18, 0.125, (Math.random() - 0.5) * 0.18, 6));
    b.add(K.cyl(0.05, 0.05, 0.008, PORK, -0.05, 0.12, 0.04, 12));
    const chili = K.cyl(0.008, 0.005, 0.05, CHILI, -0.02, 0.125, -0.06, 6); chili.rotation.z = 1.2; b.add(chili);
    [0, 0.018].forEach((dz) => { const st = K.cyl(0.004, 0.003, 0.3, DARKWOOD, 0.02, 0.15, 0.02 + dz, 6); st.rotation.z = -1.25; st.rotation.y = 0.5; b.add(st); });
  };
  const steamer = (g, x, z) => {
    for (let i = 0; i < 3; i += 1) { const y = 0.96 + i * 0.075; g.add(K.cyl(0.17, 0.17, 0.07, BAMBOO, x, y + 0.035, z, 24)); g.add(K.cyl(0.176, 0.176, 0.012, BAMBOO_D, x, y + 0.066, z, 24)); }
    const top = 0.96 + 3 * 0.075;
    g.add(K.cyl(0.16, 0.16, 0.01, BAMBOO_D, x, top - 0.02, z, 24));
    for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2; const d = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), DUMPLING); d.position.set(x + Math.cos(a) * 0.085, top + 0.008, z + Math.sin(a) * 0.085); d.scale.set(1, 0.75, 1); g.add(d); d.add(K.sphere(0.012, DUMPLING, 0, 0.03, 0, 8)); }
    makeSteam(g, x, top + 0.05, z, 0.2, 24, 0.55, 0.08, 0.14);
  };
  const wok = (g, x, z) => {
    g.add(K.cyl(0.17, 0.17, 0.05, TIN, x, 0.985, z, 20)); g.add(K.cyl(0.13, 0.13, 0.02, K.MAT.black, x, 1.02, z, 20));
    const flames = [];
    for (let i = 0; i < 7; i += 1) { const a = (i / 7) * Math.PI * 2; const f = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 6), FLAME); f.position.set(x + Math.cos(a) * 0.075, 1.05, z + Math.sin(a) * 0.075); g.add(f); flames.push(f); }
    const prof = []; for (let i = 0; i <= 8; i += 1) { const t = i / 8; prof.push(new THREE.Vector2(0.03 + t * 0.19, t * t * 0.13)); }
    const w = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), WOKMAT); w.position.set(x, 1.05, z); g.add(w);
    const handle = K.cyl(0.012, 0.014, 0.26, DARKWOOD, x + 0.3, 1.16, z, 8); handle.rotation.z = Math.PI / 2 - 0.35; g.add(handle);
    const fry = new THREE.Mesh(knotGeo, PLASTIC(0xd08a3a)); fry.position.set(x, 1.12, z); fry.scale.set(1.1, 0.35, 1.1); g.add(fry);
    for (let i = 0; i < 8; i += 1) g.add(K.cyl(0.009, 0.009, 0.014, GREEN, x + (Math.random() - 0.5) * 0.2, 1.135, z + (Math.random() - 0.5) * 0.2, 6));
    const fire = K.pointLight(0xff7a20, 1.6, 1.4, x, 1.03, z); g.add(fire); fires.push(fire);
    const steam = makeSteam(g, x, 1.16, z, 0.16, 20, 0.4, 0.08, 0.12);
    return { flames, mesh: w, fry, fire, steam, x, z };
  };
  // the bowl an order is served in: its noodles and broth take the dish's colours
  const servedBowl = (g, x, z) => {
    const b = new THREE.Group(); b.position.set(x, 0.96, z); b.scale.setScalar(0.001); b.visible = false; g.add(b);
    b.add(K.cyl(0.15, 0.09, 0.1, BOWL, 0, 0.05, 0, 20)); b.add(K.cyl(0.155, 0.155, 0.016, PLASTIC(0xb3121b), 0, 0.1, 0, 20));
    const broth = K.cyl(0.135, 0.135, 0.01, BROTH.clone(), 0, 0.095, 0, 20); b.add(broth);
    const noodle = new THREE.Mesh(knotGeo, NOODLE.clone()); noodle.position.y = 0.11; noodle.scale.set(1, 0.35, 1); b.add(noodle);
    const egg = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), EGGW); egg.position.set(0.05, 0.1, -0.03); egg.scale.set(1, 0.7, 1.3); b.add(egg);
    b.add(K.sphere(0.02, YOLK, 0.05, 0.115, -0.03, 10));
    for (let i = 0; i < 6; i += 1) b.add(K.cyl(0.009, 0.009, 0.014, GREEN, (Math.random() - 0.5) * 0.18, 0.125, (Math.random() - 0.5) * 0.18, 6));
    const chili = K.cyl(0.008, 0.005, 0.05, CHILI, -0.02, 0.125, -0.06, 6); chili.rotation.z = 1.2; b.add(chili);
    return { group: b, broth, noodle };
  };
  const hangingNoodles = (g, x0, x1, y, z) => {
    g.add(K.cyl(0.012, 0.012, x1 - x0 + 0.1, DARKWOOD, (x0 + x1) / 2, y, z, 8).rotateZ(Math.PI / 2));
    [x0, x1].forEach((hx) => g.add(K.cyl(0.006, 0.006, 0.22, TIN, hx, y + 0.1, z, 6)));
    const n = Math.round((x1 - x0) / 0.05);
    for (let i = 0; i <= n; i += 1) {
      const x = x0 + (i / n) * (x1 - x0);
      [-1, 1].forEach((sd) => { const m = new THREE.Mesh(strandGeo, NOODLE_RAW); m.position.set(x, y - 0.39, z + sd * 0.012); m.rotation.x = sd * (0.06 + Math.random() * 0.05); m.rotation.z = (Math.random() - 0.5) * 0.06; g.add(m); });
    }
  };
  const bitGeo = new THREE.BoxGeometry(0.018, 0.012, 0.018);
  // every skill in its own little bowl, labelled, lined up on the bench beside the wok
  const ingredientBowl = (g, x, z, name, color, y = 0.965) => {
    const b = new THREE.Group(); b.position.set(x, y, z); g.add(b);
    const fill = PLASTIC(color);
    b.add(K.cyl(0.075, 0.05, 0.06, BOWL, 0, 0.03, 0, 16)); b.add(K.cyl(0.078, 0.078, 0.012, fill, 0, 0.062, 0, 16));
    b.add(K.cyl(0.066, 0.066, 0.02, fill, 0, 0.065, 0, 16));
    for (let i = 0; i < 5; i += 1) { const m = new THREE.Mesh(bitGeo, fill); m.position.set((Math.random() - 0.5) * 0.08, 0.085, (Math.random() - 0.5) * 0.08); m.rotation.set(Math.random(), Math.random(), 0); b.add(m); }
    const tag = K.label(name, { w: 0.18, h: 0.055, color: '#2b1d12', bg: '#efe3c6', size: 0.55 }); tag.position.set(0, 0.045, 0.1); tag.rotation.x = -0.75; b.add(tag);
    return { group: b, home: b.position.clone(), color };
  };
  const dressNoodleBar = (g, potX) => {
    const props = new THREE.Group(); g.add(props);
    const cookLight = K.pointLight(0xffd8ab, 0, 3.5, 0.5, 1.9, 1.0); g.add(cookLight);
    const rightPan = wok(g, potX, 0.35);
    const soup = K.cyl(0.148, 0.148, 0.012, BROTH.clone(), potX, 1.105, 0.35, 24); g.add(soup);
    // the back bench the wok and the ingredients sit on
    g.add(K.box(3.1, 0.96, 0.62, DARKWOOD, 0, 0.48, -0.3)); g.add(K.box(3.1, 0.02, 0.64, TIN, 0, 0.955, -0.3));
    noodleBowl(props, -0.7, 0.5, 0.2); noodleBowl(props, -0.25, 0.4, -0.4); noodleBowl(props, 0.15, 0.55, 0.9);
    steamer(props, 0.9, 0.38);
    const wk = wok(g, -0.55, -0.3);
    hangingNoodles(props, 0.95, 1.42, 2.12, 0.78);
    // a tray of raw noodle nests, a basket of eggs, a cup of chopsticks, spice jars, a stack of bowls, a ladle, the little price card
    g.add(K.box(0.5, 0.03, 0.3, BAMBOO, -1.25, 0.975, 0.3));
    for (let i = 0; i < 6; i += 1) { const m = new THREE.Mesh(nestGeo, NOODLE_RAW); m.position.set(-1.43 + (i % 3) * 0.17, 1.01, 0.23 + Math.floor(i / 3) * 0.14); m.scale.set(1, 0.4, 1); g.add(m); }
    g.add(K.cyl(0.1, 0.08, 0.07, BAMBOO_D, -1.0, 1.0, -0.4, 14));
    for (let i = 0; i < 6; i += 1) { const e = K.sphere(0.028, PLASTIC(0xf0dcc0), -1.0 + Math.cos(i) * 0.045, 1.05, -0.4 + Math.sin(i * 1.7) * 0.045, 10); e.scale.set(1, 1.25, 1); g.add(e); }
    g.add(K.cyl(0.05, 0.04, 0.12, PLASTIC(0xb3121b), 1.42, 1.02, 0.66, 12));
    for (let i = 0; i < 9; i += 1) { const st = K.cyl(0.004, 0.004, 0.24, DARKWOOD, 1.42 + (Math.random() - 0.5) * 0.05, 1.14, 0.66 + (Math.random() - 0.5) * 0.05, 5); st.rotation.x = (Math.random() - 0.5) * 0.2; st.rotation.z = (Math.random() - 0.5) * 0.2; g.add(st); }
    [[1.25, 0xd0261b], [1.36, 0xf2b632], [1.47, 0x3a2410]].forEach(([x, c]) => { g.add(K.cyl(0.032, 0.032, 0.08, PLASTIC(c), x, 1.0, -0.45, 12)); g.add(K.cyl(0.036, 0.036, 0.11, GLASS, x, 1.015, -0.45, 12)); g.add(K.cyl(0.03, 0.03, 0.02, K.MAT.black, x, 1.08, -0.45, 12)); });
    for (let i = 0; i < 5; i += 1) g.add(K.cyl(0.13, 0.08, 0.05, BOWL, -1.3, 0.985 + i * 0.038, -0.35, 16));
    const card = K.label('PAD THAI · RAMEN · UDON · YAKISOBA', { w: 0.34, h: 0.1, color: '#2b1d12', bg: '#efe3c6', size: 0.5 }); card.position.set(-1.4, 1.05, 0.62); card.rotation.x = -0.35; g.add(card);
    // the mise en place: two rows of ingredient bowls, one per skill, coloured by course
    const bowls = {};
    g.add(K.box(1.45, 0.07, 0.25, DARKWOOD, 0.42, 0.99, -0.46));   // a riser, so the back row reads over the front one
    INGREDIENTS.forEach((ing, i) => { bowls[ing.name] = ingredientBowl(g, -0.15 + (i % 7) * 0.19, i < 7 ? -0.46 : -0.2, ing.name, ing.color, i < 7 ? 1.03 : 0.965); });
    // what an order needs: the bowl it is served in, the nest of noodles that drops into the pan, the bits that fall from each ingredient bowl
    const served = servedBowl(g, 0.55, 0.58);
    const drop = new THREE.Mesh(nestGeo, NOODLE_RAW); drop.scale.set(1.4, 0.5, 1.4); drop.visible = false; g.add(drop);
    const bits = []; for (let i = 0; i < 12; i += 1) { const m = new THREE.Mesh(bitGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })); m.visible = false; g.add(m); bits.push(m); }
    return { g, cookLight, foreground: [props], wok: wk, pot: { ...rightPan, soup }, served, drop, tag: null, bowls, bits };
  };

  /* ---------- studio reference prints and camera accessories ---------- */
  const labPrints = [];   // { group, seed }: they sway on the line
  let labLamp = null;
  const PAPER_W = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.8 });
  const dressPhotoLab = (g, lab) => {
    g.add(K.cyl(0.005, 0.005, 1.3, K.MAT.black, -0.95, 1.98, 0.98).rotateZ(Math.PI / 2));   // the line
    lab.pegged.forEach((src, i) => {
      const p = new THREE.Group(); p.position.set(-1.45 + i * 0.47, 1.98, 0.98); g.add(p);
      p.add(K.box(0.02, 0.07, 0.03, BAMBOO_D, 0, -0.03, 0));   // the peg
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), PAPER_W); paper.position.set(0, -0.22, 0.004); paper.scale.set(0.42, 0.34, 1); p.add(paper);
      const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, emissive: 0x000000 });
      const photo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); photo.position.set(0, -0.2, 0.008); photo.scale.set(0.38, 0.26, 1); p.add(photo);
      new THREE.TextureLoader().load(src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        const w = 0.38; const h = Math.min(0.34, w * (tex.image.height / tex.image.width));
        photo.scale.set(w, h, 1); paper.scale.set(w + 0.04, h + 0.08, 1); paper.position.y = -0.22;
        mat.map = tex; mat.emissive.set(0xffffff); mat.emissiveMap = tex; mat.emissiveIntensity = 0.55; mat.needsUpdate = true;
      });
      labPrints.push({ group: p, seed: i * 1.7 });
    });
    // A cool task light, lens caps and film canisters on the equipment desk.
    g.add(K.cyl(0.05, 0.07, 0.06, TIN, -0.5, 2.3, 0.55, 12));
    g.add(K.led(0xb8dfff, 0.035, -0.5, 2.25, 0.55));
    labLamp = K.pointLight(0xb8dfff, 1.2, 3.0, -0.5, 2.1, 0.5); g.add(labLamp);
    [0.1, 0.3, 0.5].forEach((x, i) => {
      g.add(K.cyl(0.055, 0.055, 0.16, PLASTIC([0xcca75a, 0x9c627f, 0x638f7b][i]), x, 1.04, 0.45, 16));
      g.add(K.cyl(0.06, 0.06, 0.025, K.MAT.black, x, 1.13, 0.45, 16));
    });
    g.add(K.cyl(0.09, 0.09, 0.025, K.MAT.black, -0.15, 0.975, 0.55, 24));
    const card = K.label('FOCUS / CAPTURE / REVIEW', { w: 0.7, h: 0.09, color: '#c7d5e0', bg: '#17212b', size: 0.45 });
    card.position.set(0.9, 1.03, 0.62); card.rotation.x = -0.35; g.add(card);
  };

  /* ---------- a stall ---------- */
  const stall = ({ x, z, side, name, color, menu = null, banner = null, id = null, bigMenu = null, poster = null, lab = null, signSize = 0.64 }) => {
    const big = bigMenu || poster;   // a lit board on the back wall instead of shelves
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    const stripe = awningTexture(color, '#f0e6c8');
    g.add(K.box(3.0, 0.9, 0.7, DARKWOOD, 0, 0.45, 0.4));
    g.add(K.box(3.1, 0.06, 0.8, WOOD, 0, 0.93, 0.4));
    g.add(K.box(3.0, 0.5, 0.05, PLASTIC(color), 0, 0.42, 0.76));
    g.add(K.box(3.2, 2.7, 0.15, WOOD, 0, 1.35, -0.7));
    if (!big) for (let s = 0; s < 3; s += 1) { g.add(K.box(2.8, 0.03, 0.3, WOOD, 0, 1.1 + s * 0.45, -0.5)); for (let b = 0; b < 7; b += 1) g.add(K.cyl(0.04, 0.04, 0.2 + (b % 3) * 0.05, PLASTIC([0x8a2a1a, 0x2a6a3a, 0xd4a040, 0x3a4a8a][(b + s) % 4]), -1.2 + b * 0.4, 1.22 + s * 0.45, -0.5, 10)); }
    const awning = K.box(3.5, 0.04, 1.8, new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.9, side: THREE.DoubleSide }), 0, 2.4, 0.35); awning.rotation.x = 0.22; g.add(awning);
    const valance = K.box(3.5, 0.18, 0.03, PLASTIC(color), 0, 2.1, 1.22); g.add(valance);
    [-1.65, 1.65].forEach((px) => g.add(K.cyl(0.03, 0.03, 2.2, TIN, px, 1.1, 1.15)));
    const sign = K.neon(name, { w: 2.2, h: 0.42, color, size: signSize }); sign.group.position.set(0, big ? 2.42 : 1.85, 1.24); g.add(sign.group); neons.push(sign); g.userData.sign = sign;
    for (let l = 0; l < 6; l += 1) g.add(K.led(0xffd9a0, 0.018, -1.4 + l * 0.56, 2.0, 0.9));
    const potX = big ? 1.28 : 0.7; const potR = big ? 0.17 : 0.24;
    if (!lab && !bigMenu) {   // the noodle kitchen supplies its own two cooking pans
      g.add(K.cyl(potR, potR * 0.85, 0.3, TIN, potX, 1.1, 0.35, 20)); g.add(K.cyl(potR - 0.02, potR - 0.02, 0.02, K.MAT.black, potX, 1.26, 0.35, 20));
      g.add(K.box(potR * 2.4, 0.1, 0.5, K.MAT.darkSteel, potX, 0.98, 0.35));
    }
    if (!bigMenu && !lab) { for (let b = 0; b < 4; b += 1) g.add(K.cyl(0.08, 0.05, 0.06, PLASTIC(0xe8e0d0), -1.1 + b * 0.28, 0.99, 0.55, 12)); g.add(K.box(0.4, 0.3, 0.3, PLASTIC(0xb3121b), -1.2, 1.1, 0.2)); }
    g.add(K.cyl(0.14, 0.14, 0.04, DARKWOOD, 0.9, 0.45, 1.5, 12)); g.add(K.cyl(0.02, 0.02, 0.43, TIN, 0.9, 0.22, 1.5));
    g.add(K.box(0.5, 0.4, 0.5, WOOD, -1.9, 0.2, 1.1)); g.add(K.box(0.5, 0.4, 0.5, WOOD, -1.9, 0.6, 1.1).rotateY(0.2));
    const lamp = K.pointLight(0xffc890, 3.5, 5.5, 0, 2.0, 0.8); g.add(lamp); stallLights.push(lamp); g.userData.lamp = lamp;
    const hang = new THREE.Mesh(lanternGeo, PAPER(0xff4a2a, 1.3)); hang.position.set(1.5, 1.95, 1.2); g.add(hang); lanterns.push({ mesh: hang, k: 0, seed: Math.random() * 10 });
    if (lab) g.userData.foreground = [awning, valance, sign.group, hang];
    if (big) {
      // a lit board hung on two chains from the awning bar, big enough to read from the alley: the menu, a project's board, or the lab's lightbox (set right, so the prints hang clear of it)
      const bw = bigMenu ? 2.7 : lab ? 2.0 : 1.7; const bh = bigMenu ? 1.3 : lab ? 1.15 : 1.05; const bx = lab ? 0.5 : 0; const topY = 1.85 + bh / 2;
      // the lab's lightbox is painted at a higher resolution and kept matte, since the camera comes right up to it and the lamps above would otherwise glare on it
      const board = K.screen(bw, bh, big, { res: lab ? 1400 : bigMenu ? 760 : 512, glow: color, glowScale: 1.04, intensity: 1.45 });
      if (lab) { board.mesh.material.roughness = 1; board.mesh.material.metalness = 0; board.tex.anisotropy = 8; }
      board.group.position.set(bx, 1.85, -0.55); g.add(board.group); g.userData.board = board;
      g.add(K.box(bw + 0.1, bh + 0.1, 0.06, DARKWOOD, bx, 1.85, -0.59));
      g.add(K.box(bw + 0.1, 0.05, 0.08, WOOD, bx, topY + 0.03, -0.58)); g.add(K.box(bw + 0.1, 0.05, 0.08, WOOD, bx, 1.85 - bh / 2 - 0.03, -0.58));
      const cx0 = bw / 2 - 0.1; const chain = 2.86 - topY - 0.05;
      [bx - cx0, bx + cx0].forEach((cx) => { g.add(K.cyl(0.008, 0.008, chain, TIN, cx, topY + 0.05 + chain / 2, -0.56)); g.add(K.cyl(0.02, 0.02, 0.02, TIN, cx, topY + 0.04, -0.56)); });
      g.add(K.box(3.2, 0.06, 0.1, TIN, 0, 2.86, -0.56));
      const lxs = bigMenu ? [-0.9, 0.9] : lab ? [bx - 0.65, bx + 0.65] : [-0.6, 0.6];
      lxs.forEach((lx) => { g.add(K.cyl(0.08, 0.14, 0.12, TIN, lx, 2.72, 0.1, 16)); g.add(K.led(0xffe0b0, 0.03, lx, 2.66, 0.1)); g.add(K.pointLight(0xffe0b0, 2.2, 2.6, lx, 2.55, 0.0)); });
    } else if (menu) { const board = K.screen(1.3, 0.9, menu, { res: 256, glow: color, glowScale: 1.1, intensity: 1.3 }); board.group.position.set(-0.6, 1.75, -0.6); g.add(board.group); g.userData.board = board; }
    else { const board = K.screen(1.0, 0.7, (ctx, w, h) => { ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = color; ctx.font = `700 ${h * 0.14}px ${K.FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.letterSpacing = '3px'; ctx.fillText(name, w * 0.06, h * 0.14); ctx.fillStyle = '#f0e6c8'; ctx.font = `600 ${h * 0.11}px ${K.FONT}`; ['SMALL  ·  350', 'LARGE  ·  550', 'EXTRA  ·  120', 'TEA  ·  150'].forEach((l, i) => ctx.fillText(l, w * 0.06, h * (0.36 + i * 0.16))); }, { res: 128, glow: color, glowScale: 1.1 }); board.group.position.set(-0.6, 1.75, -0.6); g.add(board.group); }
    if (banner) { const b = K.label(banner, { w: 2.6, h: 0.22, color: '#f0e6c8', bg: '#1a0e08', size: 0.6 }); b.position.set(0, 2.62, 0.95); b.rotation.x = -0.2; g.add(b); }
    // steam over the pot
    if (!lab && !bigMenu) makeSteam(g, potX, 1.3, 0.35, 0.25, 40, 1.0, 0.11, 0.2);
    if (bigMenu) { g.userData.kitchen = dressNoodleBar(g, potX); g.userData.kitchen.foreground.push(awning, valance, sign.group, hang); }
    if (lab) dressPhotoLab(g, lab);
    g.userData.id = id;
    group.add(g);
    return g;
  };
  // A dedicated photo studio: aluminium framing, lightbox wall, camera and softbox.
  const photoStudio = (sh, pr, id) => {
    const g = new THREE.Group(); g.position.set(sh.x, 0, sh.z); g.rotation.y = sh.side < 0 ? Math.PI / 2 : -Math.PI / 2;
    const graphite = new THREE.MeshStandardMaterial({ color: 0x202832, roughness: 0.75, metalness: 0.25 });
    const silver = new THREE.MeshStandardMaterial({ color: 0xaab5c1, roughness: 0.35, metalness: 0.7 });
    g.add(K.box(3.5, 2.95, 0.16, graphite, 0, 1.475, -0.74));
    g.add(K.box(3.5, 0.08, 1.85, graphite, 0, 0.04, 0.1));
    [-1.72, 1.72].forEach((x) => {
      g.add(K.box(0.06, 3.0, 0.07, silver, x, 1.5, 0.8));
      g.add(K.box(0.08, 2.95, 1.55, graphite, x, 1.475, 0.02));
    });
    g.add(K.box(3.5, 0.07, 1.7, graphite, 0, 3.0, 0.05));
    const sign = K.neon('STUDIO 03', { w: 2.5, h: 0.34, color: '#cee8ff', size: 0.7 });
    sign.group.position.set(0, 2.78, 0.86); g.add(sign.group); neons.push(sign);
    const caption = K.label('IMAGE CONVERTER PRO / PHOTO SESSIONS', { w: 2.5, h: 0.12, color: '#a8bdcf', bg: '#141c25', size: 0.45 }); caption.position.set(0, 2.52, 0.85); g.add(caption);
    // A steel equipment desk with equipment drawers, instead of a serving counter.
    g.add(K.box(3.05, 0.83, 0.72, graphite, 0, 0.48, 0.35));
    g.add(K.box(3.15, 0.06, 0.84, silver, 0, 0.93, 0.35));
    [-1.0, 0, 1.0].forEach((x) => {
      g.add(K.box(0.92, 0.56, 0.025, K.MAT.panel, x, 0.51, 0.725));
      g.add(K.box(0.24, 0.018, 0.035, silver, x, 0.72, 0.755));
    });
    const deskLabel = K.label('PHOTO SESSIONS  /  CONTACT SHEETS  /  DIGITAL EXPORT', { w: 2.7, h: 0.09, color: '#c7d5e0', bg: '#17212b', size: 0.5 }); deskLabel.position.set(0, 0.21, 0.75); g.add(deskLabel);
    const board = K.screen(2.0, 1.15, labBoardPainter(pr), { res: 1400, glow: '#8cbfe8', glowScale: 1.03, intensity: 1.2 });
    board.mesh.material.roughness = 1; board.mesh.material.metalness = 0; board.tex.anisotropy = 8;
    board.group.position.set(0.5, 1.85, -0.55); g.add(board.group);
    g.add(K.box(2.1, 1.25, 0.055, silver, 0.5, 1.85, -0.59));
    const lamp = K.pointLight(0xe2edff, 3.5, 5.5, 0, 2.5, 0.8); g.add(lamp); stallLights.push(lamp);
    // Octagonal softbox on a stand, and a camera with a lens on a tripod.
    const equipment = new THREE.Group(); g.add(equipment);
    const stand = (x, z, height) => {
      equipment.add(K.cyl(0.018, 0.022, height, silver, x, height / 2, z, 10));
      [-1, 1].forEach((side) => { const leg = K.cyl(0.012, 0.012, 0.48, silver, x + side * 0.12, 0.22, z, 8); leg.rotation.z = side * 0.6; equipment.add(leg); });
      const rear = K.cyl(0.012, 0.012, 0.48, silver, x, 0.22, z - 0.12, 8); rear.rotation.x = -0.6; equipment.add(rear);
    };
    stand(-1.42, 1.15, 2.18);
    const softbox = K.cyl(0.31, 0.25, 0.15, K.MAT.black, -1.42, 2.18, 1.15, 8); softbox.rotation.x = Math.PI / 2; equipment.add(softbox);
    const diffuser = K.cyl(0.285, 0.285, 0.012, new THREE.MeshBasicMaterial({ color: 0xe1edff }), -1.42, 2.18, 1.235, 8); diffuser.rotation.x = Math.PI / 2; equipment.add(diffuser);
    stand(-0.85, 1.2, 1.42);
    equipment.add(K.box(0.46, 0.3, 0.23, K.MAT.black, -0.85, 1.47, 1.2));
    equipment.add(K.box(0.15, 0.08, 0.14, graphite, -0.85, 1.66, 1.19));
    equipment.add(K.box(0.075, 0.035, 0.07, silver, -0.69, 1.64, 1.2));
    studioLens = K.cyl(0.12, 0.13, 0.24, silver, -0.85, 1.47, 1.4, 32); studioLens.rotation.x = Math.PI / 2; equipment.add(studioLens);
    studioGlass = K.cyl(0.105, 0.105, 0.012, new THREE.MeshStandardMaterial({ color: 0x25465c, roughness: 0.08, metalness: 0.8 }), -0.85, 1.47, 1.525, 32); studioGlass.rotation.x = Math.PI / 2; equipment.add(studioGlass);
    const flash = K.box(0.17, 0.07, 0.04, new THREE.MeshBasicMaterial({ color: 0xe1edff }), -0.85, 1.76, 1.23); equipment.add(flash);
    shutterLight = K.pointLight(0xd6eaff, 0, 4, -0.85, 1.76, 1.4); equipment.add(shutterLight);
    dressPhotoLab(g, LAB_PRINTS);
    g.userData = { sign, board, lamp, id, foreground: [equipment] };
    group.add(g); return g;
  };
  const menuPainter = (ctx, w, h) => {
    ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; for (let i = 0; i < 900; i += 1) ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    ctx.strokeStyle = '#d4a040'; ctx.lineWidth = 6; ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(212,160,64,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(26, 26, w - 52, h - 52);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillStyle = '#d4a040'; ctx.font = `800 ${h * 0.085}px ${K.FONT}`; ctx.letterSpacing = '8px';
    ctx.fillText('MY SKILLS', w / 2, h * 0.1);
    ctx.fillStyle = '#8a94a8'; ctx.font = `600 ${h * 0.036}px ${K.FONT}`; ctx.letterSpacing = '4px';
    ctx.fillText('SAMATHRI ABHAYAPALA \u00b7 AI FULL-STACK DEVELOPER \u00b7 EVERYTHING COOKED TO ORDER', w / 2, h * 0.17);
    ctx.textAlign = 'left';
    COURSES.forEach((dish, i) => {
      const x = w * (i % 2 === 0 ? 0.065 : 0.54); const y = h * (i < 2 ? 0.3 : 0.62);
      ctx.fillStyle = dish.css; ctx.font = `800 ${h * 0.064}px ${K.FONT}`; ctx.letterSpacing = '3px';
      ctx.fillText(`0${i + 1}  ${dish.name.toUpperCase()}`, x, y, w * 0.4);
      ctx.fillStyle = '#d4a040'; ctx.font = `700 ${h * 0.033}px ${K.FONT}`; ctx.letterSpacing = '2px';
      ctx.fillText(dish.category.toUpperCase() + (dish.cook === 'wok' ? ' / WOK-FIRED' : ' / BROTH BOWL'), x, y + h * 0.065, w * 0.4);
      ctx.fillStyle = '#f4ecd8'; ctx.font = `600 ${h * 0.038}px ${K.FONT}`; ctx.letterSpacing = '1px';
      const rows = dish.items.length > 4 ? [dish.items.slice(0, 3), dish.items.slice(3)] : [dish.items];
      rows.forEach((row, j) => ctx.fillText(row.join(' · '), x, y + h * (0.13 + j * 0.06), w * 0.4));
    });
    ctx.textAlign = 'center'; ctx.fillStyle = '#8a94a8'; ctx.font = `600 ${h * 0.032}px ${K.FONT}`;
    ctx.fillText('PICK A DISH · WATCH THE SKILLS GO IN · FRESHLY BUILT', w / 2, h * 0.92);
  };
  const noodles = stall({ x: -3.5, z: -9.2, side: -1, name: 'NOODLES', color: CYAN, bigMenu: menuPainter, id: 'skills' });
  const menuBoard = noodles.userData.board;
  const kitchen = noodles.userData.kitchen;
  noodles.updateMatrixWorld(true);
  // where the page pins its hotspots: over the little menu card on the counter, and over the wok
  const anchors = { order: noodles.localToWorld(new THREE.Vector3(-0.55, 1.2, 0.0)) };
  stall({ x: 3.5, z: -8.0, side: 1, name: 'DUMPLINGS', color: ORANGE });
  stall({ x: -3.5, z: 2.6, side: -1, name: 'TEA HOUSE', color: GREEN });
  let labStall = null;
  SHOPS.forEach((sh, i) => {
    const pr = PROJECTS[i];
    const g = pr.lab
      ? photoStudio(sh, pr, `project:${i}`)
      : stall({ x: sh.x, z: sh.z, side: sh.side, name: pr.name, color: K.hex(pr.color), poster: shopBoardPainter(pr), id: `project:${i}` });
    projectStalls.push({ g, sign: g.userData.sign, lamp: g.userData.lamp, board: g.userData.board, k: 0, s: sh });
    if (pr.lab) labStall = g;
  });
  // the lightbox repaints as each of its frames arrives; the page pins the "how it works" hotspot to the camera on its tripod
  labImages.forEach((im) => { im.addEventListener('load', () => { if (labStall) labStall.userData.board.redraw(0); }); im.src = im.dataset.src; });
  if (labStall) { labStall.updateMatrixWorld(true); anchors.lab = labStall.localToWorld(new THREE.Vector3(-0.85, 1.5, 1.4)); }
  const focusLight = K.pointLight(0xffb060, 0, 6, 0, 2.5, -17); group.add(focusLight);   // over the shop we stand at

  /* ---------- wall neon ---------- */
  const wallNeon = (text, color, x, y, z, vertical = false) => {
    const n = K.neon(text, { w: vertical ? 0.5 : 2.0, h: vertical ? 2.0 : 0.5, color, size: vertical ? 0.14 : 0.62 });
    if (vertical) { n.tubes.material.map = K.canvasTexture(128, 512, (ctx, w, h) => { ctx.font = `800 ${w * 0.62}px ${K.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = color; ctx.shadowBlur = 18; ctx.fillStyle = color; [...text].forEach((ch, i) => ctx.fillText(ch, w / 2, h * (0.12 + i * (0.76 / Math.max(1, text.length - 1))))); ctx.shadowBlur = 0; ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.8; [...text].forEach((ch, i) => ctx.fillText(ch, w / 2, h * (0.12 + i * (0.76 / Math.max(1, text.length - 1))))); }); }
    n.group.position.set(x, y, z); n.group.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
    group.add(n.group); neons.push(n);
    group.add(K.box(0.06, 0.06, vertical ? 0.4 : 0.06, TIN, x + (x < 0 ? 0.3 : -0.3), y + (vertical ? 1.1 : 0.4), z));
  };
  wallNeon('24H', ORANGE, -4.1, 3.6, 0.5);
  wallNeon('OPEN', GREEN, 4.1, 4.8, -4.5);
  wallNeon('KARAOKE', PINK, -4.1, 5.5, -12, true);
  wallNeon('LIVE', CYAN, 4.1, 3.4, -11);
  wallNeon('HOTEL', ORANGE, 4.1, 6.2, -19, true);
  wallNeon('TEA', GREEN, -4.1, 4.6, -6);
  wallNeon('NOODLE', PINK, -4.1, 6.4, -25, true);
  wallNeon('BAR', CYAN, 4.1, 3.8, -25.5);

  /* ---------- the gate ---------- */
  [-3.1, 3.1].forEach((x) => { group.add(K.cyl(0.14, 0.16, 4.6, PLASTIC(0x8a1c1c), x, 2.3, 4.6)); group.add(K.box(0.5, 0.1, 0.5, TIN, x, 0.05, 4.6)); });
  group.add(K.box(6.8, 0.35, 0.35, PLASTIC(0x8a1c1c), 0, 4.65, 4.6));
  group.add(K.box(7.2, 0.12, 0.6, TIN, 0, 4.95, 4.6));
  const gateSign = K.neon('SAMATHRI ABHAYAPALA', { w: 5.2, h: 0.78, color: PINK, size: 0.7 }); gateSign.group.position.set(0, 3.95, 4.65); group.add(gateSign.group); neons.push(gateSign);
  const gateSub = K.neon('AI FULL-STACK DEVELOPER \u00b7 PROMPT CODE ENGINEER', { w: 4.4, h: 0.38, color: CYAN, size: 0.6 }); gateSub.group.position.set(0, 3.15, 4.68);
  [-2.3, 2.3].forEach((x) => group.add(K.cyl(0.02, 0.02, 0.5, TIN, x, 4.3, 4.65))); group.add(gateSub.group); neons.push(gateSub);
  group.add(K.pointLight(0xff3fa8, 4, 8, 0, 5.2, 5.2));

  /* ---------- the end of the alley: wall, vending machine, the phone kiosk ---------- */
  group.add(K.box(9, 11, 0.6, CONCRETE, 0, 5.5, -32.3));
  const endSign = K.neon('OPEN 24H', { w: 3.2, h: 0.7, color: ORANGE, size: 0.66 }); endSign.group.position.set(-1.2, 4.2, -31.9); group.add(endSign.group); neons.push(endSign);
  const endSign2 = K.neon('CALL ME', { w: 1.8, h: 0.42, color: GREEN, size: 0.66 }); endSign2.group.position.set(1.9, 3.3, -31.9); group.add(endSign2.group); neons.push(endSign2);
  // vending machine
  group.add(K.box(0.95, 1.9, 0.75, PLASTIC(0x1a2a4a), -2.2, 0.95, -31.5));
  const vend = K.screen(0.7, 1.2, (ctx, w, h) => { ctx.fillStyle = '#0a1830'; ctx.fillRect(0, 0, w, h); for (let r = 0; r < 4; r += 1) for (let c = 0; c < 3; c += 1) { ctx.fillStyle = ['#ff4a2a', '#5fe9ff', '#ffd166', '#7cf29a', '#ff3fa8', '#f0e6c8'][(r * 3 + c) % 6]; ctx.fillRect(w * (0.1 + c * 0.3), h * (0.08 + r * 0.22), w * 0.2, h * 0.16); } ctx.fillStyle = '#f0e6c8'; ctx.font = `700 ${h * 0.05}px ${K.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('COLD DRINKS · 150', w / 2, h * 0.95); }, { res: 128, glow: CYAN, glowScale: 1.1 });
  vend.group.position.set(-2.2, 1.15, -31.11); group.add(vend.group);
  group.add(K.box(0.6, 0.2, 0.05, K.MAT.black, -2.2, 0.35, -31.11));
  // kiosk
  const kiosk = new THREE.Group(); kiosk.position.set(1.2, 0, -30.4); kiosk.scale.setScalar(0.78); group.add(kiosk);
  kiosk.add(K.box(1.0, 0.1, 1.0, TIN, 0, 0.05, 0));
  [[-0.46, -0.46], [0.46, -0.46], [-0.46, 0.46], [0.46, 0.46]].forEach(([x, z]) => kiosk.add(K.box(0.08, 2.4, 0.08, PLASTIC(0x1a5a6a), x, 1.25, z)));
  kiosk.add(K.box(1.05, 0.14, 1.05, PLASTIC(0x1a5a6a), 0, 2.5, 0));
  const kg = new THREE.MeshPhysicalMaterial({ color: 0x9fd8ff, roughness: 0.05, transparent: true, opacity: 0.16, side: THREE.DoubleSide });
  kiosk.add(K.plane(0.9, 2.2, kg, 0, 1.25, -0.46)); kiosk.add(K.plane(0.9, 2.2, kg, -0.46, 1.25, 0).rotateY(Math.PI / 2)); kiosk.add(K.plane(0.9, 2.2, kg, 0.46, 1.25, 0).rotateY(-Math.PI / 2));
  kiosk.add(K.box(0.28, 0.38, 0.1, PLASTIC(0x0e2a3a), 0, 1.45, -0.4));
  kiosk.add(K.box(0.06, 0.24, 0.05, K.MAT.black, -0.08, 1.5, -0.33));
  kiosk.add(K.box(0.14, 0.14, 0.02, PLASTIC(0x9fd8ff), 0.06, 1.5, -0.34));
  kiosk.add(K.cyl(0.004, 0.004, 0.3, K.MAT.black, -0.1, 1.25, -0.33).rotateX(0.3));
  const kioskLed = K.led(0xff4d4d, 0.014, 0.1, 1.72, -0.34); kiosk.add(kioskLed);
  const kioskLight = K.pointLight(0x9fd8ff, 3, 3.5, 0, 2.2, 0); kiosk.add(kioskLight);
  const kioskSign = K.neon('PHONE', { w: 1.0, h: 0.34, color: CYAN, size: 0.66 }); kioskSign.group.position.set(0, 2.78, 0.2); kiosk.add(kioskSign.group); neons.push(kioskSign);
  group.add(K.box(1.4, 0.06, 0.4, WOOD, -0.6, 0.45, -29.6)); [[-1.2, -29.5], [0, -29.5]].forEach(([x, z]) => group.add(K.box(0.05, 0.45, 0.4, TIN, x, 0.22, z)));
  group.add(K.plant(0.9, { x: 2.6, z: -29.6 }));

  /* ---------- rain and sky ---------- */
  const rain = (() => {
    const n = 1400; const pos = new Float32Array(n * 6); const spd = new Float32Array(n * 2);
    for (let i = 0; i < n; i += 1) { const x = (Math.random() - 0.5) * 8; const z = (Math.random() - 0.5) * 24; const y = Math.random() * 12; const len = 0.25 + Math.random() * 0.35; const s = 7 + Math.random() * 5; pos.set([x, y, z, x, y - len, z], i * 6); spd[i * 2] = s; spd[i * 2 + 1] = s; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSpeed', new THREE.BufferAttribute(spd, 1));
    const uniforms = { uT: { value: 0 }, uCamZ: { value: 0 }, uK: { value: 1 } };
    const mat = new THREE.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'uniform float uT, uCamZ; attribute float aSpeed; varying float vA; void main(){ vec3 p = position; p.y = mod(p.y - uT * aSpeed, 12.0); p.z += uCamZ - 6.0; vA = 0.5 + 0.5 * fract(p.x * 7.3); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
      fragmentShader: 'uniform float uK; varying float vA; void main(){ gl_FragColor = vec4(0.65, 0.78, 0.95, 0.16 * vA * uK); }' });
    const lines = new THREE.LineSegments(g, mat); lines.frustumCulled = false; group.add(lines);
    return { uniforms, lines };
  })();
  group.add(new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0x090b14 })).translateY(12).translateZ(-45));

  /* ---------- behaviour ---------- */
  let hover = null; let ringK = 0; let ringing = false; let activeProject = -1;
  let cooking = null; let plated = false; let cookNarrow = false; let cookStation = 0; let lastT = 0;   // an order on the go: { dish, t0, ings, total, onStep, onDone }
  let rainK = 1; let rainTarget = 1;   // how hard it rains, 0 to 1: follows the weather
  const cam = { w: 0, eye: new THREE.Vector3(), look: new THREE.Vector3() };   // the close-up over the bench while an order cooks
  const vTarget = new THREE.Vector3();
  const pour = (k, color, at) => {
    for (let i = 0; i < k.bits.length; i += 1) { const m = k.bits[i]; m.visible = true; m.material.color.set(color); m.position.set(at.x + (Math.random() - 0.5) * 0.08, 1.42, at.z + (Math.random() - 0.5) * 0.08); m.userData.vy = 0.2 + Math.random() * 0.3; m.userData.vx = (Math.random() - 0.5) * 0.3; m.userData.vz = (Math.random() - 0.5) * 0.3; m.userData.floor = 1.12 + Math.random() * 0.04; }
  };
  const resetKitchen = () => {
    const k = kitchen; if (!k) return;
    Object.values(k.bowls).forEach((b) => { b.group.position.copy(b.home); b.group.rotation.z = 0; });
    k.bits.forEach((m) => { m.visible = false; }); k.drop.visible = false;
    [k.wok, k.pot].forEach((pan) => { pan.flames.forEach((f) => f.scale.setScalar(1)); pan.fire.userData.boost = 1; pan.mesh.rotation.z = 0; pan.fry.position.y = 1.12; });
    [k.wok.steam, k.pot.steam].forEach((st) => { st.pts.material.opacity = st.base; st.pts.material.size = st.size0; });
  };
  const cookCamera = (narrow = cookNarrow) => {
    cookNarrow = narrow; kitchen.g.updateMatrixWorld(true);
    kitchen.foreground.forEach(node => { node.visible = false; });
    kitchen.cookLight.position.x = 0.5 + cookStation; kitchen.cookLight.intensity = 3.5;
    kitchen.g.localToWorld(narrow ? cam.eye.set(0.2 + cookStation, 1.95, 2.7) : cam.eye.set(0.25 + cookStation, 1.95, 2.05));
    kitchen.g.localToWorld(narrow ? cam.look.set(0.2 + cookStation, 0.35, -0.1) : cam.look.set(0.55 + cookStation, 1.0, -0.08));
  };
  const labCamera = (view, narrow = false) => {
    if (!labStall) return;
    labStall.updateMatrixWorld(true);
    // nothing is hidden for the zoom to the screen: hiding the bench lights made every material recompile, a freeze of seconds on the first roll
    labPrints.forEach((p) => { p.group.visible = true; }); labStall.userData.foreground.forEach((node) => { node.visible = true; });
    if (view === 'bench') {
      labStall.localToWorld(narrow ? cam.eye.set(-0.7, 2.0, 3.7) : cam.eye.set(-0.05, 1.95, 4.15));
      labStall.localToWorld(narrow ? cam.look.set(-0.7, 0.2, 0.25) : cam.look.set(-0.05, 1.85, 0.1));
    } else {
      labStall.localToWorld(narrow ? cam.eye.set(0.5, 1.65, 4.3) : cam.eye.set(1.08, 1.82, 2.15));
      labStall.localToWorld(narrow ? cam.look.set(0.5, 0.3, -0.55) : cam.look.set(1.08, 1.8, -0.55));
    }
  };
  const clearCapture = () => {
    captureJob = null;
    if (studioLens) studioLens.position.z = 1.4;
    if (studioGlass) studioGlass.position.z = 1.525;
    if (shutterLight) shutterLight.intensity = 0;
  };

  return {
    group, menuBoard, anchors, cam, labCamera, cookCamera,
    update(t, dt) {
      const e = 1 - Math.exp(-6 * dt); lastT = t;
      for (let i = 0; i < neons.length; i += 1) neons[i].flicker(t * (0.7 + (i % 5) * 0.13) + i);
      for (let i = 0; i < lanterns.length; i += 1) { const l = lanterns[i]; l.mesh.rotation.z = Math.sin(t * 0.9 + l.seed) * 0.06; l.mesh.rotation.x = Math.sin(t * 0.7 + l.seed * 2) * 0.05; }
      for (let i = 0; i < projectStalls.length; i += 1) {
        const l = projectStalls[i]; const want = activeProject === i ? 1 : 0; l.k += (want - l.k) * e;
        l.lamp.intensity = 3.5 + 4.5 * l.k; l.sign.setPower(0.8 + 0.45 * l.k);
        l.board.setPower((0.9 + 0.7 * l.k) * (l.g === labStall && labView.on ? 0.7 : 1));   // a frame on show is lit more gently, so its highlights do not clip
        if (activeProject === i) { focusLight.position.set(l.s.x * 0.5, 2.5, l.s.z); focusLight.color.set(PROJECTS[i].color); }
      }
      focusLight.intensity = activeProject >= 0 ? 6 * projectStalls[activeProject].k : 0;
      for (let i = 0; i < steams.length; i += 1) { const s = steams[i]; for (let j = 0; j < s.n; j += 1) { s.arr[j * 3 + 1] += dt * 0.35; s.arr[j * 3] += Math.sin(t * 2 + j) * dt * 0.05; if (s.arr[j * 3 + 1] > s.y1) { s.arr[j * 3 + 1] = s.y0; s.arr[j * 3] = s.x0 + (Math.random() - 0.5) * s.spread; s.arr[j * 3 + 2] = s.z0 + (Math.random() - 0.5) * s.spread; } } s.pts.geometry.attributes.position.needsUpdate = true; }
      for (let i = 0; i < fires.length; i += 1) fires[i].intensity = (1.2 + 0.9 * (0.5 + 0.5 * Math.sin(t * 21 + i * 3)) * (0.6 + 0.4 * Math.sin(t * 6.1 + i))) * (fires[i].userData.boost || 1);
      for (let i = 0; i < labPrints.length; i += 1) { const p = labPrints[i]; p.group.rotation.z = Math.sin(t * 0.9 + p.seed) * 0.035; p.group.rotation.x = Math.sin(t * 0.6 + p.seed) * 0.02; }
      // A steady task light keeps the studio equipment visible.
      if (labLamp) labLamp.intensity = labView.on ? 1.8 : 1.2;
      if (labView.img && labStall && labView.a < 1) { labView.a = Math.min(1, labView.a + dt / 0.7); labStall.userData.board.redraw(t); }   // counted in frames, so a paused tab never leaves it half developed
      // a film on the lightbox: repaint at the film's own rate while it runs
      if (labView.img && labView.img.tagName === 'VIDEO' && labStall && !labView.hold && !labView.img.paused && t >= labView.due) { labView.due = t + 1 / 24; labStall.userData.board.redraw(t); }
      const nowMs = performance.now(); const real = Math.min(0.4, (nowMs - (labView.clockMs || nowMs)) / 1000); labView.clockMs = nowMs;
      if (labView.lead > 0 && labStall) { labView.lead = Math.max(0, labView.lead - real); if (labView.img) labStall.userData.board.redraw(t); if (labView.lead === 0) { const go = labView.onLead; labView.onLead = null; if (go) go(); } }
      if (captureJob) {
        const job = captureJob; job.elapsed += real;
        const u = job.elapsed; const stage = u < 1.0 ? 0 : u < 1.35 ? 1 : 2;
        if (stage !== job.stage) {
          job.stage = stage;
          job.onStep?.(stage, ['Finding focus. Hold the frame…', 'Shutter released. Shot captured.', 'Rolling the film…'][stage]);
        }
        const focus = u < 1.0 ? Math.sin(u / 1.0 * Math.PI) * 0.06 : 0;
        studioLens.position.z = 1.4 + focus; studioGlass.position.z = 1.525 + focus;
        shutterLight.intensity = u >= 1.0 && u < 1.35 ? 3 * Math.sin((u - 1.0) / 0.35 * Math.PI) : 0;
        if (u >= 1.8) { clearCapture(); job.onDone?.(); }
      }
      if (cooking) {
        // an order: the camera comes in over the bench, each ingredient bowl is picked up and tipped into the pan,
        // the noodles go in, the fire flares, a stir, a burst of steam, then the bowl pops up on the counter
        const k = kitchen; const c = cooking; c.elapsed = c.reduced ? c.total : Math.min(c.total, c.elapsed + dt); const u = c.elapsed; const onWok = c.dish.cook === 'wok'; const at = onWok ? k.wok : k.pot;
        const bump = (a, b) => (u < a || u > b ? 0 : Math.sin((Math.PI * (u - a)) / (b - a)));
        cam.w = c.reduced ? 1 : Math.min(1, cam.w + dt * 1.3);
        const T0 = COOK_TIMING.prep; const STEP = COOK_TIMING.ingredient;
        c.ings.forEach((ing, i) => {
          const sN = (u - (T0 + i * STEP)) / STEP; const bowl = k.bowls[ing.name]; const b = bowl.group;
          if (c.reduced || sN <= 0 || sN >= 1) { b.position.copy(bowl.home); b.rotation.z = 0; return; }
          vTarget.set(at.x + 0.08, 1.4, at.z + 0.02);
          if (!ing.announced) { ing.announced = true; c.onCue?.({ phase: 'adding', index: i }); if (c.onStep) c.onStep(`Adding ${ing.name} · ingredient ${i + 1} of ${c.ings.length}`); }
          if (sN < 0.45) { const f = K.smooth(sN / 0.45); b.position.lerpVectors(bowl.home, vTarget, f); b.position.y += Math.sin(f * Math.PI) * 0.22; b.rotation.z = 0; }
          else if (sN < 0.7) { b.position.copy(vTarget); b.rotation.z = -1.3 * Math.sin(((sN - 0.45) / 0.25) * Math.PI); if (!ing.poured && sN > 0.5) { ing.poured = true; pour(k, ing.color, at); if (c.onStep) c.onStep(`Adding ${ing.name}\u2026`); } }
          else { const f = K.smooth((sN - 0.7) / 0.3); b.position.lerpVectors(vTarget, bowl.home, f); b.position.y += Math.sin(f * Math.PI) * 0.15; b.rotation.z = 0; }
        });
        for (let i = 0; i < k.bits.length; i += 1) { const m = k.bits[i]; if (!m.visible) continue; m.userData.vy -= dt * 4; m.position.y += m.userData.vy * dt; m.position.x += m.userData.vx * dt; m.position.z += m.userData.vz * dt; m.rotation.x += dt * 6; if (m.position.y < m.userData.floor) m.visible = false; }
        const tn = T0 + c.ings.length * STEP;   // the noodles go in
        if (!c.noodlesSaid && u > tn) { c.noodlesSaid = true; c.onCue?.({ phase: 'sizzle', index: c.ings.length }); if (c.onStep) c.onStep(onWok ? 'Noodles into the wok, high heat\u2026' : 'Noodles into the pot, let it simmer\u2026'); }
        const heat = c.reduced ? 0 : bump(tn, tn + 2.6);
        at.flames.forEach((f, i) => f.scale.setScalar(1 + 2.2 * heat * (0.8 + 0.2 * Math.sin(t * 30 + i))));
        at.fire.userData.boost = 1 + 3 * heat;
        if (!c.reduced && u > tn && u < tn + 0.6) { const f = (u - tn) / 0.6; k.drop.visible = true; k.drop.position.set(at.x, 1.9 - 0.75 * f * f, at.z); k.drop.rotation.y = f * 3; } else k.drop.visible = false;
        if (u >= tn + 0.6 && u < tn + 2.2) { at.fry.rotation.y += dt * 6; at.fry.position.y = 1.12 + (!c.reduced ? Math.abs(Math.sin((u - tn - 0.6) * Math.PI * 2)) * 0.3 : 0); at.mesh.rotation.z = !c.reduced ? Math.sin((u - tn) * 9) * 0.14 : 0; }
        else { at.fry.position.y = 1.12; at.mesh.rotation.z *= 0.9; }
        const puff = bump(tn + 0.5, tn + 2.6);
        at.steam.pts.material.opacity = at.steam.base + 0.3 * puff; at.steam.pts.material.size = at.steam.size0 * (1 + 0.9 * puff);
        if (u >= tn + 2.2) {
          if (!c.servedSaid) { c.servedSaid = true; c.onCue?.({ phase: 'plating' }); if (c.onStep) c.onStep('Plating up\u2026'); }
          const f = Math.min(1, (u - (tn + 2.2)) / 0.5); const sc = f < 0.6 ? (f / 0.6) * 1.15 : 1.15 - 0.15 * ((f - 0.6) / 0.4);
          k.served.group.visible = true; k.served.group.scale.setScalar(Math.max(0.001, sc * 1.45)); k.served.group.position.z = 0.28 + K.smooth(f) * 0.4; if (k.tag) k.tag.visible = true;
        }
        if (u >= c.total) { const done = c.onDone; cooking = null; plated = true; resetKitchen(); if (done) done(); }

      } else if (plated) cam.w = Math.min(1, cam.w + dt * 1.3);
      else if (labView.on) cam.w = Math.min(1, cam.w + dt * 1.1);   // the contact sheet: close on the lab's lightbox
      else if (cam.w > 0) cam.w = Math.max(0, cam.w - dt * 1.5);
      rain.uniforms.uT.value = t;
      // the weather: the rain eases in or out, the puddles fade and the asphalt dries
      rainK += (rainTarget - rainK) * (1 - Math.exp(-1.2 * dt));
      rain.uniforms.uK.value = rainK; rain.lines.visible = rainK > 0.01;
      puddleMat.opacity = 0.3 + 0.6 * rainK; groundMat.roughness = 0.7 - 0.42 * rainK; groundMat.metalness = 0.15 + 0.3 * rainK;
      ringK += ((ringing ? 1 : 0) - ringK) * e;
      kioskLed.material.emissiveIntensity = 0.3 + ringK * (Math.sin(t * 14) > 0 ? 3 : 0.3);
      kioskLight.intensity = 3 + 4 * ringK * (0.6 + 0.4 * Math.sin(t * 9));
    },
    setHover(id) { hover = id; },
    setActiveProject(i) { activeProject = i; },
    setCameraZ(z) { rain.uniforms.uCamZ.value = z; },
    setRain(k, immediate = false) { rainTarget = Math.min(1, Math.max(0, k)); if (immediate) rainK = rainTarget; },
    get rain() { return rainK; },
    ring(on) { ringing = !!on; },
    cook(i, { narrow = false, reduced = false, onCue = null, onStep = null, onDone = null } = {}) {
      const dish = COURSES[i]; const k = kitchen;
      plated = false; cookStation = dish.cook === 'pot' ? 0.73 : 0; resetKitchen();
      k.served.group.position.x = 0.55 + cookStation;
      k.served.group.visible = false; k.served.group.scale.setScalar(0.001);
      k.served.broth.visible = !!dish.broth; if (dish.broth) k.served.broth.material.color.set(dish.broth);
      k.served.noodle.material.color.set(dish.noodle);
      if (dish.broth) k.pot.soup.material.color.set(dish.broth);
      if (k.tag) { k.g.remove(k.tag); k.tag.material.map.dispose(); k.tag.material.dispose(); k.tag.geometry.dispose(); }
      k.tag = K.label('ORDER UP \u00b7 ' + dish.name.toUpperCase(), { w: 0.44, h: 0.1, color: '#2b1d12', bg: '#efe3c6', size: 0.5 });
      k.tag.position.set(k.served.group.position.x, 1.42, 0.68); k.tag.visible = false; k.g.add(k.tag);
      const ings = dish.items.map((name) => ({ name, color: dish.color, poured: false }));
      const total = COOK_TIMING.prep + ings.length * COOK_TIMING.ingredient + COOK_TIMING.finish;
      k.g.updateMatrixWorld(true);
      cookCamera(narrow);
      cooking = { dish, elapsed: 0, reduced, ings, total, onCue, onStep, onDone, noodlesSaid: false, servedSaid: false };
      return total;
    },
    abortCook() {
      cooking = null; plated = false; resetKitchen();
      kitchen.foreground.forEach(node => { node.visible = true; }); kitchen.cookLight.intensity = 0;
      kitchen.served.group.visible = false; if (kitchen.tag) kitchen.tag.visible = false;
    },
    capturePhoto({ narrow = false, reduced = false, onStep = null, onDone = null } = {}) {
      clearCapture(); labView.img = null; labStall.userData.board.redraw(0); labCamera('bench', narrow);
      if (reduced) { onDone?.(); return; }
      captureJob = { elapsed: 0, stage: -1, onStep, onDone };
    },
    abortCapture: clearCapture,
    // the contact sheet: the camera comes in on the lab's lightbox (set to the left of the frame on a wide screen so the
    // note fits beside it; straight on and higher on a phone so the note fits below), and the lightbox shows one frame
    labMode(on, { narrow = false } = {}) {
      if (!labStall) return;
      labView.on = on;
      if (on) {
        labView.img = null; labStall.userData.board.redraw(0); labCamera('bench', narrow);
      } else { clearCapture(); labPrints.forEach((p) => { p.group.visible = true; }); labStall.userData.foreground.forEach((node) => { node.visible = true; }); labView.img = null; labStall.userData.board.redraw(0); }
    },
    labFrame(img, { no = '', title = '', total = labView.total, instant = false, tag = '', clock = '', lead = 0, onLead = null } = {}) {
      if (!labStall) return;
      labView.img = img; labView.no = no; labView.title = title; labView.total = total; labView.a = instant ? 1 : 0; labView.tag = tag; labView.clock = clock; labView.due = 0; labView.lead = lead; labView.lead0 = lead; labView.onLead = onLead; labView.hold = false;
      labStall.userData.board.redraw(lastT);
    },
    // the film's caption and clock, as it plays
    labCaption({ title = labView.title, clock = labView.clock } = {}) { labView.title = title; labView.clock = clock; if (labStall && labView.img && (labView.img.paused || labView.img.tagName !== 'VIDEO')) labStall.userData.board.redraw(lastT); },
    // the beat while the camera zooms to the screen, before the film takes over the view. The film is never painted on the
    // lightbox itself: the first such paint stalls the page for seconds
    labLead(seconds, onLead = null) { labView.lead = seconds; labView.lead0 = seconds; labView.onLead = onLead; },
    // the film has left the lightbox for the full view: stop repainting the lightbox under it
    labHold(on) { labView.hold = on; },
    // the roll under the pointer, shown on the lightbox; null puts the lightbox back to its own board
    labPick(pick) { labView.pick = pick; if (labStall && !labView.img) labStall.userData.board.redraw(lastT); },
    labTotal(n) { labView.total = n; if (labStall && !labView.img) labStall.userData.board.redraw(0); },
  };
}
