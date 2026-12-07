/* Nocturne Boost : recompenses, nudges, musique et outils de concentration. */
(() => {
  const KEY = 'nocturne_boost_v1';
  const DEF = { xp: 0, coins: 0, streak: 0, lastDay: '', doneDay: '', rewards: [], seen: {}, spotify: '', radioUrl: '', mits: {}, lastCheck: 0, nudges: true };
  let B;
  try { B = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { B = { ...DEF }; }
  if (!B.lastCheck) B.lastCheck = Date.now();
  const save = () => localStorage.setItem(KEY, JSON.stringify(B));
  const today = () => toISODate(new Date());
  const level = () => Math.floor(Math.sqrt(B.xp / 50)) + 1;
  const esc = s => escapeHtml(s);
  const say = m => { try { toast(m); } catch (e) { console.log(m); } };
  let tab = 'rew';
  const QUOTES = ['Swing valide.', 'Une note de plus dans la partition.', 'Le club applaudit.', 'Tempo tenu.', 'Soren a vu ca.', 'Solo reussi.'];
  const RADIOS = [
    ['Radio Swiss Jazz', 'https://stream.srg-ssr.ch/m/rsj/mp3_128'],
    ['Radio Swiss Classic', 'https://stream.srg-ssr.ch/m/rsc_fr/mp3_128'],
    ['SomaFM Sonic Universe (jazz moderne)', 'https://ice1.somafm.com/sonicuniverse-128-mp3'],
    ['SomaFM Illinois Street Lounge (lounge vintage)', 'https://ice1.somafm.com/illstreet-128-mp3']
  ];
  const QUICK = [['Un episode de serie', 15], ['20 min de Gran Turismo', 25], ['Boisson ou snack plaisir', 10], ['15 min de YouTube', 12]];
  const audio = new Audio();
  audio.onerror = () => say('Flux indisponible : essaie une autre radio ou colle une URL de flux.');

  const css = document.createElement('style');
  css.textContent = `
#nbHud{position:fixed;left:16px;bottom:16px;z-index:60;padding:9px 14px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--gold);color:var(--gold-soft);font-size:.78rem;cursor:pointer;box-shadow:var(--shadow)}
#nbPanel{position:fixed;left:16px;bottom:64px;z-index:60;width:min(380px,calc(100vw - 32px));max-height:70vh;overflow:auto;display:none;padding:16px;border-radius:16px;background:var(--bg-card-solid);border:1px solid var(--border-strong);box-shadow:var(--shadow);font-size:.84rem}
#nbPanel.open{display:block}
.nbtabs{display:flex;gap:6px;margin-bottom:12px}
.nbtabs button{flex:1}
.nbtabs .on{background:var(--bordeaux);border-color:var(--gold)}
.nbrow{display:flex;gap:6px;align-items:center;justify-content:space-between;margin:6px 0}
#nbBanner{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:90;max-width:min(560px,calc(100vw - 24px));display:flex;gap:12px;align-items:center;padding:12px 16px;border-radius:12px;background:var(--bordeaux);border:1px solid var(--gold);color:var(--ivory);box-shadow:var(--shadow)}
#nbBreath{width:110px;height:110px;margin:12px auto;border-radius:50%;display:grid;place-items:center;text-align:center;border:1px solid var(--gold);background:var(--bordeaux-glow);transition:transform 4s ease-in-out}
`;
  document.head.appendChild(css);

  function burst() {
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:120';
    c.width = innerWidth; c.height = innerHeight;
    document.body.appendChild(c);
    const g = c.getContext('2d');
    const cols = ['#c9a461', '#e6c98f', '#961c37', '#f2e8d5'];
    const P = Array.from({ length: 80 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.6, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 11 - 3, r: 2 + Math.random() * 3, col: cols[Math.floor(Math.random() * 4)] }));
    let f = 0;
    (function t() {
      g.clearRect(0, 0, c.width, c.height);
      P.forEach(p => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; g.fillStyle = p.col; g.fillRect(p.x, p.y, p.r, p.r * 1.6); });
      if (++f < 90) requestAnimationFrame(t); else c.remove();
    })();
  }

  function banner(text) {
    let el = document.getElementById('nbBanner');
    if (!el) { el = document.createElement('div'); el.id = 'nbBanner'; document.body.appendChild(el); }
    el.innerHTML = `<span>${text}</span><button class='btn btn-sm btn-gold' data-act='closeBanner'>OK, j'y vais</button>`;
  }
  function ping(title, body) {
    banner(`<strong>${esc(title)}</strong> ${esc(body)}`);
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification(title, { body }); } catch (e) {}
  }

  function hud() {
    let h = document.getElementById('nbHud');
    if (!h) { h = document.createElement('div'); h.id = 'nbHud'; h.dataset.act = 'toggle'; document.body.appendChild(h); }
    h.textContent = `★ Niv ${level()} · ${B.xp} XP · ${B.coins} pieces · serie ${B.streak} j`;
  }

  function gain(xp, coins, msg) {
    const lv0 = level();
    B.xp += xp; B.coins += coins; B.lastCheck = Date.now();
    save(); hud(); burst();
    say(msg + (level() > lv0 ? ` · NIVEAU ${level()} !` : ''));
    if (tab === 'rew') panel();
  }

  function reward(occ) {
    const key = (occ.seriesId || occ.id) + '_' + occ.date;
    if (B.seen[key]) return;
    B.seen[key] = 1;
    const hrs = durationHours(occ.startTime, occ.endTime);
    const base = { obligatoire: 30, important: 20, facultatif: 10 }[occ.priority] || 15;
    let xp = Math.round(base + hrs * 10);
    let coins = Math.max(1, Math.round(xp / 10));
    const t = today();
    if (B.doneDay !== t) {
      B.streak = B.lastDay === addDaysISO(t, -1) ? B.streak + 1 : 1;
      B.lastDay = t; B.doneDay = t;
      coins += Math.min(B.streak, 10);
    }
    let msg = `+${xp} XP · +${coins} pieces`;
    if (Math.random() < 0.2) { coins *= 2; msg = `Coup de chance ! +${xp} XP · +${coins} pieces`; }
    const all = getOccurrences(t, t);
    if (all.length && all.every(o => o.completed) && !B.seen['all_' + t]) {
      B.seen['all_' + t] = 1; xp += 50; coins += 10;
      msg += ' · Journee parfaite : +50 XP bonus';
    }
    gain(xp, coins, msg + ' · ' + QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }

  function tick() {
    if (B.nudges === false) return;
    const now = new Date(), t = today(), nm = now.getHours() * 60 + now.getMinutes();
    const occs = getOccurrences(t, t).filter(o => !o.completed);
    for (const o of occs) {
      const s = timeToMinutes(o.startTime), e = timeToMinutes(o.endTime);
      const id = (o.seriesId || o.id) + '_' + t;
      if (nm >= s - 5 && nm < s && !B.seen['pre_' + id]) {
        B.seen['pre_' + id] = 1;
        ping(`Dans ${s - nm} min :`, `${o.title}. Prepare ton bureau, ouvre le document et lance le minuteur.`);
      } else if (nm >= s + 5 && nm < e && !B.seen['late_' + id]) {
        B.seen['late_' + id] = 1;
        ping(`${o.title} devait commencer a ${o.startTime}.`, 'Regle des 2 minutes : ouvre juste le premier fichier, le reste suivra.');
      } else if (nm >= e && nm < e + 30 && !B.seen['end_' + id]) {
        B.seen['end_' + id] = 1;
        ping(`Creneau termine : ${o.title}.`, 'Coche-la si c est fait, sinon reporte-la maintenant.');
      }
    }
    const slot = Math.floor(nm / 90);
    if (nm >= 540 && nm <= 1320 && occs.length && Date.now() - B.lastCheck > 90 * 60000 && !B.seen['idle_' + t + '_' + slot]) {
      B.seen['idle_' + t + '_' + slot] = 1;
      let r = null; try { r = computeRivalForDay(t); } catch (e) {}
      ping('Ca fait un moment.', r ? `${r.name} a deja valide ${r.blocksDone} bloc(s). Il te reste ${occs.length} tache(s) : une seule suffit pour relancer.` : `Il te reste ${occs.length} tache(s) aujourd'hui.`);
    }
    save();
  }

  function spotifyEmbed(url) {
    try {
      const parts = new URL(url).pathname.split('/').filter(Boolean);
      const i = parts.findIndex(x => ['playlist', 'album', 'track', 'artist', 'show', 'episode'].includes(x));
      if (i < 0 || !parts[i + 1]) return '';
      return `https://open.spotify.com/embed/${parts[i]}/${parts[i + 1]}?utm_source=generator&theme=0`;
    } catch (e) { return ''; }
  }

  let noiseCtx = null, noiseSrc = null, breathIv = null;
  function noise(on) {
    if (noiseSrc) { noiseSrc.stop(); noiseSrc = null; }
    if (!on) return;
    noiseCtx = noiseCtx || new AudioContext();
    const n = noiseCtx.sampleRate * 2;
    const buf = noiseCtx.createBuffer(1, n, noiseCtx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    noiseSrc = noiseCtx.createBufferSource();
    noiseSrc.buffer = buf; noiseSrc.loop = true;
    const gn = noiseCtx.createGain(); gn.gain.value = 0.35;
    noiseSrc.connect(gn); gn.connect(noiseCtx.destination);
    noiseSrc.start();
  }
  function breathe() {
    const el = document.getElementById('nbBreath');
    if (!el) return;
    clearInterval(breathIv);
    const ph = ['Inspire (4s)', 'Retiens (4s)', 'Expire (4s)', 'Retiens (4s)'];
    let i = 0;
    const step = () => {
      if (i >= 16) { clearInterval(breathIv); el.textContent = 'Termine'; el.style.transform = 'scale(1)'; gain(5, 1, 'Respiration terminee : +5 XP'); return; }
      el.textContent = ph[i % 4];
      el.style.transform = (i % 4 === 0 || i % 4 === 1) ? 'scale(1.25)' : 'scale(0.85)';
      i++;
    };
    step(); breathIv = setInterval(step, 4000);
  }

  function panel() {
    let p = document.getElementById('nbPanel');
    if (!p) { p = document.createElement('div'); p.id = 'nbPanel'; document.body.appendChild(p); }
    if (!p.classList.contains('open')) return;
    const tabs = [['rew', 'Recompenses'], ['mus', 'Musique'], ['foc', 'Focus']]
      .map(([k, l]) => `<button class='btn btn-sm ${tab === k ? 'on' : ''}' data-act='tab' data-tab='${k}'>${l}</button>`).join('');
    let body = '';
    if (tab === 'rew') {
      const nextXp = Math.pow(level(), 2) * 50;
      const list = B.rewards.length ? B.rewards.map(r => `<div class='nbrow'><span>${esc(r.name)} (${r.cost})</span><span><button class='btn btn-sm btn-gold' data-act='claim' data-id='${r.id}'>Reclamer</button> <button class='btn btn-sm' data-act='delReward' data-id='${r.id}'>x</button></span></div>`).join('') : `<p class='card-subtitle'>Aucune recompense. Ajoute les tiennes ci-dessous.</p>`;
      const quick = QUICK.map(([n, c]) => `<button class='btn btn-sm' data-act='quick' data-name='${esc(n)}' data-cost='${c}'>${esc(n)} (${c})</button>`).join(' ');
      body = `<div class='nbrow'><b>Niveau ${level()}</b><span>${B.xp} / ${nextXp} XP</span></div>
<div class='bar-track'><div class='bar-fill-you' style='width:${Math.min(100, Math.round(B.xp / nextXp * 100))}%'></div></div>
<div class='nbrow'><b>${B.coins} pieces</b><span>Serie : ${B.streak} j</span></div>
<p class='card-subtitle'>Chaque seance cochee rapporte des XP et des pieces (bonus de serie, 1 chance sur 5 de doubler, +50 XP si la journee est complete). Echange tes pieces contre TES recompenses.</p>
${list}
<div class='nbrow'><input class='input' id='nbRName' placeholder='Ma recompense...'><input class='input' id='nbRCost' type='number' min='1' value='10' style='width:72px'><button class='btn btn-sm btn-primary' data-act='addReward'>+</button></div>
<div style='display:flex;flex-wrap:wrap;gap:6px'>${quick}</div>`;
    } else if (tab === 'mus') {
      const emb = B.spotify ? spotifyEmbed(B.spotify) : '';
      const radios = RADIOS.map(([n, u]) => `<button class='btn btn-sm' style='width:100%;margin:3px 0' data-act='radio' data-url='${u}'>${esc(n)}</button>`).join('');
      body = `<b>Ma playlist Spotify</b>
<div class='nbrow'><input class='input' id='nbSp' placeholder='Lien de ta playlist Spotify' value='${esc(B.spotify)}'><button class='btn btn-sm btn-primary' data-act='spLoad'>Charger</button></div>
${emb ? `<iframe title='Spotify' src='${emb}' width='100%' height='352' style='border:0;border-radius:12px' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>` : ''}
<p class='card-subtitle'>Lecture complete seulement si tu es connecte a Spotify dans ce navigateur, sinon extraits de 30 s.</p>
<hr style='border:none;border-top:1px solid var(--border);margin:12px 0'>
<b>Radios gratuites, sans pub</b>
${radios}
<div class='nbrow'><input class='input' id='nbRadio' placeholder='URL d un flux mp3/aac' value='${esc(B.radioUrl)}'><button class='btn btn-sm' data-act='radioCustom'>Lire</button></div>
<button class='btn btn-sm btn-danger' style='width:100%' data-act='radioStop'>Arreter la radio</button>`;
    } else {
      const t = today();
      const m = B.mits[t] || [{ t: '', d: false }, { t: '', d: false }, { t: '', d: false }];
      const mits = m.map((x, i) => `<div class='nbrow'><input type='checkbox' data-mitdone='${i}' ${x.d ? 'checked' : ''}><input class='input' data-mit='${i}' placeholder='Priorite ${i + 1}' value='${esc(x.t)}'></div>`).join('');
      body = `<b>Mes 3 priorites du jour</b> <span class='card-subtitle'>(+15 XP chacune)</span>
${mits}
<hr style='border:none;border-top:1px solid var(--border);margin:12px 0'>
<div class='nbrow'><b>Bruit brun (masque les distractions)</b><button class='btn btn-sm' data-act='noise'>${noiseSrc ? 'Stop' : 'Lancer'}</button></div>
<div class='nbrow'><b>Respiration 4-4-4-4 (2 min)</b><button class='btn btn-sm' data-act='breath'>Demarrer</button></div>
<div id='nbBreath'>Pret ?</div>
<div class='nbrow'><b>Nudges (rappels)</b><button class='btn btn-sm' data-act='nudges'>${B.nudges === false ? 'Reactiver' : 'Desactiver'}</button></div>
<div class='nbrow'><b>Notifications du navigateur</b><button class='btn btn-sm' data-act='notif'>Activer</button></div>
<p class='card-subtitle'>Astuce : telephone dans une autre piece, un seul onglet ouvert, et 25 min sans changer de tache.</p>`;
    }
    p.innerHTML = `<div class='nbtabs'>${tabs}</div>${body}`;
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-act]');
    if (!a) return;
    const act = a.dataset.act;
    const val = id => (document.getElementById(id) || {}).value || '';
    if (act === 'toggle') { const p = document.getElementById('nbPanel') || (panel(), document.getElementById('nbPanel')); p.classList.toggle('open'); panel(); }
    else if (act === 'tab') { tab = a.dataset.tab; panel(); }
    else if (act === 'closeBanner') { const b = document.getElementById('nbBanner'); if (b) b.remove(); }
    else if (act === 'quick') { B.rewards.push({ id: 'r' + Date.now(), name: a.dataset.name, cost: Number(a.dataset.cost) }); save(); panel(); }
    else if (act === 'addReward') { const n = val('nbRName').trim(), c = Math.max(1, Number(val('nbRCost')) || 10); if (n) { B.rewards.push({ id: 'r' + Date.now(), name: n, cost: c }); save(); panel(); } }
    else if (act === 'delReward') { B.rewards = B.rewards.filter(r => r.id !== a.dataset.id); save(); panel(); }
    else if (act === 'claim') {
      const r = B.rewards.find(x => x.id === a.dataset.id);
      if (!r) return;
      if (B.coins < r.cost) { say(`Il te manque ${r.cost - B.coins} pieces pour : ${r.name}`); return; }
      B.coins -= r.cost; save(); hud(); panel(); burst(); say(`Profite : ${r.name}. Tu l as gagne.`);
    }
    else if (act === 'spLoad') { const u = val('nbSp').trim(); if (u && !spotifyEmbed(u)) { say('Lien Spotify non reconnu (playlist, album ou titre).'); return; } B.spotify = u; save(); panel(); }
    else if (act === 'radio') { audio.src = a.dataset.url; audio.play().catch(() => say('Clique de nouveau pour lancer la lecture.')); }
    else if (act === 'radioCustom') { const u = val('nbRadio').trim(); if (u) { B.radioUrl = u; save(); audio.src = u; audio.play().catch(() => {}); } }
    else if (act === 'radioStop') { audio.pause(); audio.removeAttribute('src'); audio.load(); }
    else if (act === 'noise') { noise(!noiseSrc); panel(); }
    else if (act === 'breath') { breathe(); }
    else if (act === 'nudges') { B.nudges = B.nudges === false; save(); panel(); }
    else if (act === 'notif') { if ('Notification' in window) Notification.requestPermission().then(r => say('Notifications : ' + r)); }
  });

  document.addEventListener('change', e => {
    const t = today();
    const m = B.mits[t] || [{ t: '', d: false }, { t: '', d: false }, { t: '', d: false }];
    if (e.target.dataset.mit !== undefined) { m[e.target.dataset.mit].t = e.target.value; B.mits[t] = m; save(); }
    else if (e.target.dataset.mitdone !== undefined) {
      const i = e.target.dataset.mitdone, was = m[i].d;
      m[i].d = e.target.checked; B.mits[t] = m; save();
      if (!was && m[i].d && m[i].t.trim()) gain(15, 3, 'Priorite accomplie : +15 XP');
    }
  });

  function init() {
    if (typeof toggleTaskCompletion === 'function') {
      const orig = toggleTaskCompletion;
      window.toggleTaskCompletion = function (occ) {
        const wasDone = !!occ.completed;
        const r = orig.apply(this, arguments);
        if (!wasDone) { try { reward(occ); } catch (err) { console.error(err); } }
        return r;
      };
    }
    hud(); panel();
    setTimeout(tick, 3000);
    setInterval(tick, 30000);
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
