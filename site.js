/* How the site behaves. The words are in trip.js and the collages in collages.js. */

const $ = (id) => document.getElementById(id);
const all = (selector, inside = document) => [...inside.querySelectorAll(selector)];
const isLaptop = () => innerWidth >= 560;
const canHover = matchMedia('(hover: hover)').matches;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const image = (path) => `${path}.webp`;

/* ---------- Building the page ---------- */

const placeAt = ({ phone, laptop }) =>
  Object.entries({ phone, laptop })
    .map(([screen, [left, top, width, tilt = 0]]) =>
      `--${screen}-left: ${left}; --${screen}-top: ${top}; --${screen}-width: ${width}; --${screen}-tilt: ${tilt}deg;`)
    .join(' ');

function piece(path, { alt = '', style = '', kind = '', tap = false, data = '' } = {}) {
  const ink = path.startsWith('ink/') ? 'ink' : '';
  const button = tap ? `role="button" tabindex="0" aria-label="${alt}"` : '';
  return `<div class="piece ${ink} ${kind}" style="${style}" ${button} ${data}>
    <img src="${image(path)}" alt="${tap ? '' : alt}" draggable="false"></div>`;
}

function buildOpening() {
  const pieces = OPENING.map((item, i) => piece(item.img, {
    alt: item.face ? `${item.alt}. Tap for a mask` : item.alt,
    style: `${placeAt(item)} --delay: ${0.08 + i * 0.07}s`,
    tap: Boolean(item.face || item.opens),
    data: `data-index="${i}"`,
  }));
  const captions = CAPTIONS.map((c) => `<p class="caption" style="${placeAt(c)}">${c.text}</p>`);
  $('opening').innerHTML = [...pieces, ...captions].join('');
}

const dressLine = ({ when, wear, colors }) => `
  <p>
    <span class="swatches">${when}: ${colors.map((c) => `<i style="background: ${c}"></i>`).join('')}</span>
    ${wear}
  </p>`;

const themeTitle = ({ intro, lettering, name }) =>
  `<p class="theme">${intro}<img src="${image(`ink/${lettering}`)}" alt="${name}"></p>`;

const playlist = ({ title, url, slug, circling }) => `
  <div class="playlist">
    <button class="record" aria-label="Spin ${title}">
      <span class="vinyl"><canvas data-stitch="record"></canvas><img src="paper/label-${slug}.webp" alt=""></span>
      <span class="circling">${circling.map((path, i) => `<img src="${image(path)}" alt="" style="--angle: ${i * 60}deg">`).join('')}</span>
      <img class="sleeve" src="paper/cover-${slug}.webp" alt="">
    </button>
    <p><b>${title}</b><a href="${url}" target="_blank" rel="noopener">play it on Spotify</a></p>
  </div>`;

const playlists = (list) => (list ? `<div class="playlists">${list.map(playlist).join('')}</div>` : '');

const withNames = (note) => note.replace(/{(\w+)}/g, (_, who) => `<button class="name" data-who="${who}">${PEOPLE[who].name}</button>`);

function event({ time, title, note, art, stitch, size, tilt = 0, extra }) {
  const style = `--phone-width: ${size[0]}%; --laptop-height: ${size[1]}px; --tilt: ${tilt}deg`;
  return `
    <li class="event">
      <div><time>${time}</time><h3>${title}</h3><p>${withNames(note)}</p></div>
      <div class="picture">
        ${stitch ? `<canvas data-stitch="${stitch}" style="${style}"></canvas>` : piece(`ink/${art}`, { style })}
        ${extra ? piece(`ink/${extra}`, { kind: 'extra' }) : ''}
      </div>
    </li>`;
}

const feature = (item) => `
  <li class="feature">
    ${piece(`ink/${item.art}`, { style: '--tilt: -3deg' })}
    <div>${themeTitle({ ...item, name: item.theme })}<p>${item.note}</p></div>
    ${playlists(item.playlists)}
  </li>`;

const comingSoon = (text) => `
  <aside class="coming-soon">
    <p>${text}</p>
    <img class="arrow" src="ink/arrow.svg" alt="">
    ${piece('ink/oysters')}
  </aside>`;

function daySection(day) {
  const flips = day.id in MOOD_BOARDS;
  const ticketAlt = `${day.day}, ${day.name}${flips ? '. Tap to flip to the mood board' : ''}`;
  return `
    <div class="border ${day.id}"><canvas data-stitch="border"></canvas></div>
    <section class="day ${day.id}" id="${day.id}">
      <div class="intro">
        <h2>${day.day}</h2>
        ${day.theme ? themeTitle(day.theme) : ''}
        <div class="ticket">
          ${piece(`paper/ticket-${day.id}`, { alt: ticketAlt, tap: flips })}
          ${flips ? '<p class="caption">flip me</p>' : ''}
        </div>
        ${day.dress ? `<div class="dress"><h3>Dress code</h3>${day.dress.map(dressLine).join('')}</div>` : ''}
        ${playlists(day.playlists)}
      </div>
      <div class="plan-side">
        <ol class="plan">${day.plan.map((item) => (item.theme ? feature(item) : event(item))).join('')}</ol>
        ${day.comingSoon ? comingSoon(day.comingSoon) : ''}
      </div>
    </section>`;
}

function buildDays() {
  $('days').innerHTML = `${DAYS.map(daySection).join('')}<div class="border sun"><canvas data-stitch="border"></canvas></div>`;
}

function buildMenu() {
  const days = DAYS.map(({ day, name, plan }) => {
    const rows = plan.filter((item) => item.menu).map((item) => `<dt>${item.time}</dt><dd>${item.menu}</dd>`);
    return `<h3>${day}<br>${name}</h3><dl>${rows.join('')}</dl>`;
  });
  $('menu-days').innerHTML =
    `<img class="bayou" src="ink/menu-bayou-bach.webp" alt="Bayou Bach">${days.join('<img class="spark" src="ink/spark.webp" alt="">')}`;
}

function buildParty() {
  $('party').innerHTML = PARTY.map((item) => {
    if (!item.girl) return piece(item.img, { style: placeAt(item) });
    const isBride = item.girl === 'gowri';
    return piece(isBride ? 'gowri/05' : `girls/${item.girl}a`, {
      alt: `${isBride ? 'Gowri' : 'One of the girls'}. Tap for a new mask`,
      style: placeAt(item),
      tap: true,
      data: `data-girl="${item.girl}"`,
    });
  }).join('');
}

/* ---------- Confetti ---------- */

const CONFETTI_COLORS = ['#B01A24', '#E79AA0', '#E2AE45', '#98A047', '#241816', '#C84E62'];
const CONFETTI_SHAPES = [
  '<circle cx="10" cy="10" r="7" fill="currentColor"/>',
  '<circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/>',
  '<path d="M2 12a8 8 0 0 1 16 0Z" fill="currentColor"/>',
  '<path d="M10 2l8 14H2Z" fill="currentColor"/>',
  '<path d="M1 12q3-7 6 0t6 0t6 0" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  '<path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
];
const STAR = '<img src="ink/star.webp" alt="">';

function confettiShape(i) {
  const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
  return `<svg viewBox="0 0 20 20" style="color: ${color}">${CONFETTI_SHAPES[i % CONFETTI_SHAPES.length]}</svg>`;
}

function confetti(left, top, i) {
  const isStar = i % 3 === 0;
  const size = isStar ? 18 : 11 + (i % 3) * 2;
  const style = `left: ${left}; top: ${top}; width: ${size}px; --tilt: ${((i * 47) % 90) - 45}deg; animation-delay: -${(i * 0.7) % 5}s`;
  return `<span class="confetti" aria-hidden="true" style="${style}">${isStar ? STAR : confettiShape(i)}</span>`;
}

function scatterCollage(collage, spots) {
  const bits = spots[isLaptop() ? 'laptop' : 'phone'];
  collage.insertAdjacentHTML('afterbegin', bits.map(([x, y], i) => confetti(`${x}cqw`, `${y}cqw`, i)).join(''));
}

/* In the days, confetti only sits beside titles, by pictures and in the outer margins */
function scatterDay(day, dayIndex) {
  const box = day.getBoundingClientRect();
  const bits = [];
  const add = (x, y) => bits.push(confetti(`${x}px`, `${y}px`, dayIndex * 2 + bits.length));

  const words = document.createRange();
  words.selectNodeContents(day.querySelector('h2'));
  const title = words.getBoundingClientRect();
  const titleEnd = title.right - box.left;
  const titleTop = title.top - box.top;
  if (box.width - titleEnd > 60) add(titleEnd + 18, titleTop + 18);
  if (box.width - titleEnd > 110) add(titleEnd + 46, titleTop + 52);

  all('.picture', day).forEach((picture, i) => {
    const { left, top, width, height } = picture.getBoundingClientRect();
    const [x, y] = i % 2 ? [width - 10, height * 0.35] : [-8, 8];
    add(left - box.left + x, top - box.top + y);
  });

  if (innerWidth > 1240) {
    for (let i = 0; i < 4; i++) {
      add(-34 + (i % 2) * 18, 120 + (i * (box.height - 200)) / 4);
      add(box.width + 8 + (i % 2) * 16, 60 + (i * (box.height - 160)) / 4);
    }
  }
  day.insertAdjacentHTML('afterbegin', bits.join(''));
}

function scatterConfetti() {
  all('.confetti').forEach((bit) => bit.remove());
  scatterCollage($('top'), OPENING_CONFETTI);
  scatterCollage(document.querySelector('.party'), PARTY_CONFETTI);
  all('.day').forEach(scatterDay);
}

/* A little explosion at a point. Pictures, if given, fly out with the confetti. */
function burst(x, y, pictures = [], count = 14) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const picture = i % 2 === 0 && pictures[(i / 2) % pictures.length];
    const size = picture ? 46 : 9 + Math.random() * 11;
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 90;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    const bit = document.createElement('span');
    bit.className = 'burst';
    bit.style.width = `${size}px`;
    bit.innerHTML = picture ? `<img src="${image(picture)}" alt="">` : i % 5 === 0 ? STAR : confettiShape(i);
    document.body.append(bit);

    const at = (moveX, moveY, turn, scale) =>
      `translate(${x - size / 2 + moveX}px, ${y - size / 2 + moveY}px) rotate(${turn}deg) scale(${scale})`;
    bit.animate([
      { transform: at(0, 0, 0, 0.2), opacity: 1 },
      { transform: at(dx, dy - 20, angle * 60, 1), opacity: 1, offset: 0.55 },
      { transform: at(dx * 1.2, dy + 70, angle * 110, 0.7), opacity: 0 },
    ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2, .8, .4, 1)' }).onfinish = () => bit.remove();
  }
}

/* Keyboard "clicks" have no position, so those burst from the middle of the element */
function burstFrom(element, click, pictures, count) {
  const box = element.getBoundingClientRect();
  burst(click?.clientX || box.x + box.width / 2, click?.clientY || box.y + box.height / 2, pictures, count);
}

/* ---------- Cross-stitch ---------- */

const readPattern = (rows) => rows.map((row) => [...row].map((cell) => (cell === 'x' ? 1 : 0)));

/* The scalloped border between days, with a fleur-de-lis in the middle */
function borderPattern(width) {
  const grid = Array.from({ length: 18 }, () => Array(width).fill(0));
  const fleur = readPattern(STITCHES.fleur);
  const middle = width >> 1;
  const fleurHalf = fleur[0].length >> 1;
  const scallop = 14;
  const curve = (step) => Math.round(13 - 8 * Math.sin((Math.PI * (step + 0.5)) / scallop));

  fleur.forEach((row, y) => row.forEach((cell, x) => { if (cell) grid[y][middle - fleurHalf + x] = 1; }));

  for (let x = 0; x < width; x++) {
    const fromFleur = Math.abs(x - middle) - fleurHalf - 2;
    if (fromFleur < 0) continue;
    const step = fromFleur % scallop;
    const y = curve(step);
    const before = step ? curve(step - 1) : y;
    const joined = before + (before > y ? -1 : 1);
    for (let row = Math.min(y, joined); row <= Math.max(y, joined); row++) grid[row][x] = 1;
    if (step % 2 === 0) grid[16][x] = 1;
    if (step === 6 || step === 8) grid[10][x] = 1;
    if (step === 7) grid[9][x] = grid[11][x] = 1;
  }
  return grid;
}

/* A vinyl record: 1 is black thread, 2 is the day's color */
function recordPattern() {
  const isGroove = (r) => Math.abs(r - 8.6) < 0.8 || Math.abs(r - 13) < 0.55 || Math.abs(r - 17.5) < 0.55;
  return Array.from({ length: 43 }, (_, y) => Array.from({ length: 43 }, (_, x) => {
    const r = Math.hypot(x - 21, y - 21);
    if (r > 21.3 || r < 1.2) return 0;
    if (r < 7.6) return 2;
    return isGroove(r) ? 0 : 1;
  }));
}

function sew(canvas) {
  const name = canvas.dataset.stitch;
  const isBorder = name === 'border';
  const space = canvas.parentElement.clientWidth;
  const dayColor = getComputedStyle(canvas).getPropertyValue('--day').trim();

  let pattern;
  let targetWidth = 520;
  if (isBorder) {
    const cell = innerWidth < 800 ? 4.4 : 5.4;
    const width = Math.ceil(space / cell) | 1;
    pattern = borderPattern(width);
    targetWidth = space * Math.min(2, devicePixelRatio);
    canvas.style.width = `${width * cell}px`;
    canvas.style.marginLeft = `${(space - width * cell) / 2}px`;
  } else if (name === 'record') {
    pattern = recordPattern();
  } else {
    pattern = readPattern(STITCHES[name]);
    if (name === 'lace') targetWidth = 700;
  }

  const columns = pattern[0].length;
  const rows = pattern.length;
  const size = Math.max(5, Math.min(16, Math.round(targetWidth / columns)));
  canvas.width = columns * size;
  canvas.height = rows * size;
  canvas.style.aspectRatio = `${columns} / ${rows}`;

  const stitches = pattern.flatMap((row, y) => row.flatMap((thread, x) => (thread ? [{ x, y, thread }] : [])));
  if (isBorder) {
    stitches.sort((a, b) => Math.abs(a.x - columns / 2) - Math.abs(b.x - columns / 2));
  } else {
    const pair = (s) => s.y >> 1;
    stitches.sort((a, b) => pair(a) - pair(b) || (pair(a) % 2 ? b.x - a.x : a.x - b.x));
  }

  const pen = canvas.getContext('2d');
  pen.lineCap = 'round';
  pen.lineWidth = size * 0.33;
  const inset = size * 0.17;
  const threads = [null, isBorder ? dayColor : '#241816', dayColor];

  const drawStitch = ({ x, y, thread }) => {
    const [left, top] = [x * size + inset, y * size + inset];
    const [right, bottom] = [(x + 1) * size - inset, (y + 1) * size - inset];
    pen.strokeStyle = `color-mix(in srgb, ${threads[thread]} 76%, white)`;
    pen.beginPath(); pen.moveTo(left, bottom); pen.lineTo(right, top); pen.stroke();
    pen.strokeStyle = threads[thread];
    pen.beginPath(); pen.moveTo(left, top); pen.lineTo(right, bottom); pen.stroke();
  };

  let currentRun = 0;
  canvas.stitchIt = () => {
    const run = ++currentRun;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    if (reduceMotion) { stitches.forEach(drawStitch); return; }
    const start = performance.now();
    let done = 0;
    const frame = (now) => {
      if (run !== currentRun) return;
      const goal = Math.min(stitches.length, Math.ceil(((now - start) / 1300) * stitches.length));
      while (done < goal) drawStitch(stitches[done++]);
      if (done < stitches.length) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
}

/* ---------- Dragging and tapping ---------- */

/* Every piece can be dragged and tossed. onTap is optional. */
function makeMovable(element, onTap) {
  let x = 0, y = 0, lastX = 0, lastY = 0, speedX = 0, speedY = 0;
  let travelled = 0, glide = 0, holding = false;

  const move = () => {
    x += speedX;
    y += speedY;
    element.style.setProperty('--dragged-x', `${x}px`);
    element.style.setProperty('--dragged-y', `${y}px`);
  };
  const slide = () => {
    speedX *= 0.82;
    speedY *= 0.82;
    move();
    if (Math.hypot(speedX, speedY) > 0.4) glide = requestAnimationFrame(slide);
  };

  element.addEventListener('pointerdown', (e) => {
    holding = true;
    travelled = speedX = speedY = 0;
    [lastX, lastY] = [e.clientX, e.clientY];
    cancelAnimationFrame(glide);
    element.setPointerCapture(e.pointerId);
    element.classList.add('held');
    element.style.zIndex = ++makeMovable.top;
  });
  element.addEventListener('pointermove', (e) => {
    if (!holding) return;
    const [dx, dy] = [e.clientX - lastX, e.clientY - lastY];
    travelled += Math.hypot(dx, dy);
    if (travelled < 6) return;
    [speedX, speedY, lastX, lastY] = [dx, dy, e.clientX, e.clientY];
    move();
  });
  const letGo = () => {
    if (!holding) return;
    holding = false;
    element.classList.remove('held');
    if (travelled >= 6 && !reduceMotion) slide();
  };
  element.addEventListener('pointerup', letGo);
  element.addEventListener('pointercancel', letGo);

  /* Taps run on click, not pointerup: on phones the click would otherwise land on
     the dialog that just opened and close it again. */
  element.addEventListener('click', (e) => {
    if (travelled < 6) onTap ? onTap(e) : burstFrom(element, e);
  });
  element.addEventListener('keydown', (e) => {
    if (!onTap || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    travelled = 0;
    onTap();
  });
}
makeMovable.top = 10;

/* Tapping the bride or the gator tries on masks, then goes back to bare-faced */
const PIECE_MASKS = ['25', '21', '23', '26', '27', '30', '34', '05', '13', '39'];
function maskCycler(element, [left, top, width, tilt]) {
  let worn = -1;
  return (click) => {
    element.querySelector('.mask')?.remove();
    worn = worn === PIECE_MASKS.length - 1 ? -1 : worn + 1;
    if (worn >= 0) {
      const style = `left: ${left}%; top: ${top}%; width: ${width}%; rotate: ${tilt}deg`;
      element.insertAdjacentHTML('beforeend', `<img class="mask" src="masks/${PIECE_MASKS[worn]}.webp" alt="" style="${style}">`);
    }
    burstFrom(element, click);
  };
}

/* Tapping someone in the bridal party swaps her mask */
const BRIDE_MASKS = ['05', '34', '21', '13', '08', '27', '40', '19', '23', '02'];
function outfitCycler(element, girl) {
  const outfits = girl === 'gowri' ? BRIDE_MASKS.map((mask) => `gowri/${mask}`) : [`girls/${girl}a`, `girls/${girl}b`];
  let worn = 0;
  return (click) => {
    worn = (worn + 1) % outfits.length;
    element.querySelector('img').src = image(outfits[worn]);
    burstFrom(element, click);
  };
}

function setUpPieces() {
  all('.piece').forEach((element) => {
    const { index, girl } = element.dataset;
    const item = index && OPENING[index];
    const day = element.parentElement.matches('.ticket') && DAYS.find((d) => d.id === element.closest('.day').id);
    let onTap;
    if (item?.opens) onTap = () => $(item.opens).showModal();
    else if (item?.face) onTap = maskCycler(element, item.face);
    else if (girl) onTap = outfitCycler(element, girl);
    else if (day && day.id in MOOD_BOARDS) onTap = () => openBoard(day);
    makeMovable(element, onTap);
  });
}

/* ---------- Menu and mood boards ---------- */

/* Up to eight pictures per board: [width, left, top, tilt] */
const BOARD_SPOTS = [
  [40, 2, 4, -7], [36, 34, 0, 4], [34, 65, 7, 9], [42, 8, 48, 5],
  [44, 48, 46, -5], [30, 36, 30, -2], [30, 70, 38, 6], [28, 0, 34, -9],
];

function openBoard(day) {
  const pictures = MOOD_BOARDS[day.id];
  const shown = pictures.length ? pictures : Array(5).fill('paper/note.webp');
  const pinned = shown.slice(0, BOARD_SPOTS.length).map((src, i) => {
    const [width, left, top, tilt] = BOARD_SPOTS[i];
    return `<img src="${src}" alt="" style="width: ${width}%; left: ${left}%; top: ${top}%; rotate: ${tilt}deg">`;
  });
  $('board').setAttribute('aria-label', `${day.day} mood board`);
  $('board').innerHTML = `
    <div class="${day.id}">
      <header><h2>${day.day}</h2><button data-close>Close</button></header>
      ${day.dress.map(dressLine).join('')}
      <div class="pinned">${pinned.join('')}${pictures.length ? '' : '<b>mood board<br>coming soon</b>'}</div>
    </div>`;
  $('board').showModal();
}

function setUpDialogs() {
  $('menu-tab').addEventListener('click', () => $('menu').showModal());
  all('dialog').forEach((dialog) => dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close], .menu-links a')) dialog.close();
  }));
}

/* ---------- Playlists, names and the packing note ---------- */

function setUpPlaylists() {
  all('.playlist').forEach((element) => {
    const record = element.querySelector('.record');
    if (canHover) {
      element.addEventListener('mouseenter', () => element.classList.add('playing'));
      element.addEventListener('mouseleave', () => element.classList.remove('playing'));
    }
    record.addEventListener('click', (e) => {
      const playing = canHover || element.classList.toggle('playing');
      if (playing) burstFrom(record, e);
    });
  });
}

/* Point at a name and her stickers follow the mouse */
function setUpNames() {
  all('.name').forEach((element) => {
    const { girl } = PEOPLE[element.dataset.who];
    const stickers = girl ? [`girls/${girl}a`, `girls/${girl}b`] : ['masks/05', 'masks/34', 'masks/21', 'masks/13'];
    let last = 0;
    element.addEventListener('pointermove', (e) => {
      if (e.timeStamp - last < 170) return;
      last = e.timeStamp;
      burst(e.clientX, e.clientY, stickers, 6);
    });
    element.addEventListener('click', (e) => burstFrom(element, e, stickers));
  });
}

/* Ticks are remembered on each person's own phone. Private browsing can block that, hence the try. */
function setUpPacking() {
  const storageKey = 'gowri-gras-packing';
  let packed = [];
  try { packed = JSON.parse(localStorage.getItem(storageKey)) || []; } catch { /* start with nothing ticked */ }

  $('looks').innerHTML = PACKING.map((look) =>
    `<li><label><input type="checkbox" ${packed.includes(look) ? 'checked' : ''}><span>${look}</span></label></li>`).join('');
  $('looks').addEventListener('change', () => {
    packed = PACKING.filter((_, i) => all('input', $('looks'))[i].checked);
    try { localStorage.setItem(storageKey, JSON.stringify(packed)); } catch { /* ticks last until she leaves */ }
  });

  const setOpen = (open) => {
    $('packing').classList.toggle('open', open);
    $('unfold').setAttribute('aria-expanded', open);
  };
  $('unfold').addEventListener('click', () => setOpen(true));
  $('fold').addEventListener('click', () => {
    setOpen(false);
    $('packing').scrollIntoView();
  });
}

/* ---------- Nav: the swan swims to the day you're reading ---------- */

function setUpNav() {
  const swan = $('swan');
  const links = all('#nav a:not(.logo)');
  let position = 0, target = 0, frame = 0;

  const markCurrentDay = () => {
    const passed = (id) => $(id).getBoundingClientRect().top < innerHeight * 0.4;
    const current = passed('packing') ? null : DAYS.findLast((day) => passed(day.id))?.id;
    links.forEach((link, i) => link.toggleAttribute('aria-current', DAYS[i].id === current));
    swan.classList.toggle('friday', current === 'fri');
  };

  /* Stops along the nav, as [how far down the page, how far across the nav] */
  const stops = () => {
    const width = $('nav').clientWidth;
    const half = swan.offsetWidth / 2;
    const last = links.at(-1);
    const [start, end] = isLaptop()
      ? [links[0].offsetLeft - 40, last.offsetLeft + last.offsetWidth + 40]
      : [half + 4, width - half - 4];
    return [
      [0, start],
      ...DAYS.map((day, i) => [
        $(day.id).getBoundingClientRect().top + scrollY - 110,
        Math.max(half + 20, links[i].offsetLeft + links[i].offsetWidth / 2),
      ]),
      [document.documentElement.scrollHeight - innerHeight, end],
    ];
  };

  const swim = () => {
    const distance = target - position;
    if (Math.abs(distance) > 1.5) swan.classList.toggle('turned', distance < 0);
    position += distance * 0.09;
    swan.style.transform = `translateX(${position}px)`;
    if (Math.abs(distance) > 0.4) {
      frame = requestAnimationFrame(swim);
    } else {
      frame = 0;
      swan.classList.remove('turned');
    }
  };

  const update = () => {
    markCurrentDay();
    const points = stops();
    const next = Math.max(1, points.findIndex(([y]) => y >= scrollY));
    const [[fromY, fromX], [toY, toX]] = [points[next - 1], points[next]];
    const progress = Math.min(1, Math.max(0, (scrollY - fromY) / (toY - fromY || 1)));
    target = fromX + (toX - fromX) * progress - swan.offsetWidth / 2;
    if (reduceMotion) swan.style.transform = `translateX(${target}px)`;
    else if (!frame) frame = requestAnimationFrame(swim);
  };

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  swan.addEventListener('click', (e) => burstFrom(swan, e, [], 12));
  update();
}

/* ---------- Things appear as you scroll to them ---------- */

const onArrival = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  onArrival.unobserve(target);
  if (target.stitchIt) target.stitchIt();
  else target.classList.replace('waiting', 'landing');
}), { rootMargin: '0px 0px -8% 0px' });

function startArrivals() {
  all('canvas').forEach((canvas) => onArrival.observe(canvas));
  if (reduceMotion) return;
  all('#opening .piece').forEach((element) => element.classList.add('landing'));
  all('main .piece').forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('waiting');
    onArrival.observe(element);
  });
}

/* ---------- Front door ---------- */

const DOOR_MASKS = [
  '05', '34', '23', '13', '08', '31', '27', '19', '01', '39', '22', '16', '04', '36', '26', '11', '02', '32', '24', '14',
  '07', '40', '28', '17', '03', '35', '21', '12', '06', '38', '25', '18', '09', '33', '29', '15', '10', '37', '30', '20',
];

function setUpDoor() {
  const page = document.documentElement;
  const behindTheDoor = all('body > nav, body > .menu-tab, body > header, body > main, body > section:not(.gate), body > .border, body > footer');
  let mask = 0;
  let floaters = [];

  const isLocked = () => page.classList.contains('locked');
  const typed = () => $('password').value.toLowerCase().replace(/[^a-z]/g, '');

  /* Faces and envelopes float beside the words on laptops, and between the lines on phones */
  const floaterSpots = () => {
    const flyer = document.querySelector('.flyer').getBoundingClientRect();
    const side = (innerWidth - flyer.width) / 2;
    if (side > 150) {
      const size = Math.min(128, side * 0.4);
      return [0.15, 0.55].flatMap((across, column) => [0, 1, 2, 3].flatMap((row) => {
        const y = (innerHeight * (row + (column ? 0.5 : 0.82))) / 4.3 - size * 0.55;
        return [[side * across, y, size], [innerWidth - side * across - size, y, size]];
      }));
    }
    const lines = all('.flyer h1 span').map((line) => line.getBoundingClientRect());
    const size = Math.min(84, Math.max(56, lines[0].height * 0.76));
    const edge = innerWidth < 460 ? 8 : Math.max(8, side * 0.5 - size / 2);
    const pair = (y) => [[edge, y, size], [innerWidth - edge - size, y, size]];
    const spots = lines.flatMap((line) => pair(line.top + line.height / 2 - size * 0.58));
    if (flyer.top > 70) {
      const y = Math.max(4, flyer.top / 2 - size * 0.58);
      spots.push(...[0.1, 0.5, 0.9].map((across) => [(innerWidth - size) * across, y, size]));
    }
    return [...spots, ...pair(Math.min(innerHeight - size * 1.2 - 6, $('door').getBoundingClientRect().bottom + 4))];
  };

  const placeFloaters = () => {
    const spots = floaterSpots();
    const envelopes = spots.length < 16 ? [2, 5] : [2, 7, 9, 14];
    $('floaters').innerHTML = spots.map(([, , size], i) => {
      const kind = envelopes.includes(i) ? 'envelope' : i % 4 > 1 ? 'mirrored' : '';
      return `<button class="floater ${kind}" tabindex="-1" style="--size: ${size}px"><img src="paper/envelope.webp" alt="" draggable="false"></button>`;
    }).join('');
    floaters = all('.floater').map((element, i) => ({ element, x: spots[i][0], y: spots[i][1], phase: i * 1.7, speed: 0.42 + (i % 5) * 0.07 }));
    wearMask();
    drift(0);
  };

  const drift = (seconds) => floaters.forEach(({ element, x, y, phase, speed }) => {
    const reach = isLaptop() ? 1 : 0.32;
    const dx = Math.sin(seconds * speed + phase) * 16 * reach;
    const dy = Math.cos(seconds * speed * 0.8 + phase * 1.3) * 20 * reach;
    const turn = Math.sin(seconds * speed * 0.7 + phase) * 13;
    element.style.transform = `translate(${x + dx}px, ${y + dy}px) rotate(${turn}deg)`;
  });
  const keepDrifting = (now) => {
    if (!isLocked()) return;
    drift(now / 1000);
    requestAnimationFrame(keepDrifting);
  };

  const wearMask = (animated = false) => {
    all('.floater:not(.envelope) img').forEach((face, i) => {
      const change = () => { face.src = `gowri/${DOOR_MASKS[mask]}.webp`; };
      if (!animated || reduceMotion) { change(); return; }
      setTimeout(() => {
        change();
        face.animate([{ scale: 0.8 }, { scale: 1.12 }, { scale: 1 }], 300);
      }, i * 35);
    });
    document.querySelector('.lfg-mask').src = `masks/${DOOR_MASKS[mask]}.webp`;
    /* Fetch the next one early so the swap is instant */
    const upNext = DOOR_MASKS[(mask + 1) % DOOR_MASKS.length];
    new Image().src = `gowri/${upNext}.webp`;
    new Image().src = `masks/${upNext}.webp`;
  };
  const nextMask = () => {
    mask = (mask + 1) % DOOR_MASKS.length;
    wearMask(true);
  };

  const open = () => {
    $('password').blur();
    page.classList.remove('locked');
    behindTheDoor.forEach((element) => { element.inert = false; });
    scrollTo(0, 0);
    scatterConfetti();
    setTimeout(startArrivals, 350);
    [0.2, 0.5, 0.8].forEach((across, i) => setTimeout(() => {
      burst(innerWidth * across, innerHeight * 0.35, [`masks/${DOOR_MASKS[mask]}`, 'gowri/05', 'gowri/34'], 18);
    }, 500 + i * 140));
  };

  $('door').addEventListener('submit', (e) => {
    e.preventDefault();
    if (typed() === PASSWORD) { open(); return; }
    $('door-message').textContent = typed() ? 'not quite. try again.' : 'type it in first.';
    $('door').classList.add('wrong');
  });
  $('door').addEventListener('animationend', () => $('door').classList.remove('wrong'));

  $('lfg').addEventListener('click', (e) => {
    nextMask();
    burstFrom($('lfg'), e, [`masks/${DOOR_MASKS[mask]}`], 10);
    if (typed() === PASSWORD) setTimeout(open, 350);
  });
  $('floaters').addEventListener('click', (e) => {
    const floater = e.target.closest('.floater');
    if (!floater) return;
    if (floater.classList.contains('envelope')) burstFrom(floater, e);
    else nextMask();
  });

  behindTheDoor.forEach((element) => { element.inert = true; });
  placeFloaters();
  if (!reduceMotion) requestAnimationFrame(keepDrifting);

  /* Measure again once fonts and pictures are in, and whenever the window changes width */
  const settle = () => (isLocked() ? placeFloaters() : scatterConfetti());
  addEventListener('load', settle);
  let width = innerWidth;
  let timer;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (innerWidth === width) return; /* a phone keyboard or address bar, not a real resize */
      width = innerWidth;
      settle();
      all('[data-stitch="border"]').forEach((border) => { sew(border); if (!isLocked()) border.stitchIt(); });
    }, 150);
  });
}

/* ---------- Start ---------- */

history.scrollRestoration = 'manual';
buildOpening();
buildDays();
buildMenu();
buildParty();
all('canvas').forEach(sew);
all('.picture canvas, .lace canvas').forEach((canvas) => canvas.addEventListener('click', (e) => {
  canvas.stitchIt();
  burstFrom(canvas, e);
}));
setUpPieces();
setUpDialogs();
setUpPlaylists();
setUpNames();
setUpPacking();
setUpNav();
setUpDoor();
