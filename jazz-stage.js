/* ============================================================================
   NOCTURNE — SCÈNE JAZZ INTERACTIVE (DROP-IN POUR INDEX.HTML)
   Place jazz-stage.jpg + jazz-stage.js à la racine du repo GitHub.
============================================================================ */
(() => {
  const IMAGE_PATH = './jazz-stage.jpg';
  const LS_KEY = 'nocturne_jazz_stage_prefs_v1';

  const MUSICIANS = {
    band: {
      id: 'band',
      label: 'Le Quartet — Jazz Club',
      short: 'Quartet',
      tags: ['jazz', 'bebop', 'hard bop', 'cool jazz'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' },
        { name: 'Radio Swiss Jazz', url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' },
        { name: 'SomaFM Sonic Universe', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' }
      ]
    },
    piano: {
      id: 'piano',
      label: 'Piano Jazz',
      short: 'Piano',
      box: { left: 4, top: 25, width: 32, height: 63 },
      mask: { cx: 18, cy: 56, rx: 16, ry: 28 },
      fx: { x: 0.20, y: 0.56, color: '#e6c98f', anim: 'pianoGroove' },
      tags: ['piano jazz', 'jazz piano', 'solo piano'],
      fallbackStreams: [
        { name: 'Radio Swiss Jazz', url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' }
      ]
    },
    trumpet: {
      id: 'trumpet',
      label: 'Trompette Jazz',
      short: 'Trompette',
      box: { left: 37, top: 15, width: 18, height: 80 },
      mask: { cx: 46, cy: 52, rx: 11, ry: 38 },
      fx: { x: 0.385, y: 0.285, color: '#f3c669', anim: 'trumpetGroove' },
      tags: ['trumpet', 'cool jazz', 'bebop', 'miles'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' }
      ]
    },
    bass: {
      id: 'bass',
      label: 'Contrebasse Jazz',
      short: 'Contrebasse',
      box: { left: 55, top: 20, width: 14, height: 63 },
      mask: { cx: 62, cy: 50, rx: 9, ry: 31 },
      fx: { x: 0.625, y: 0.50, color: '#d48a4c', anim: 'bassGroove' },
      tags: ['acoustic jazz', 'jazz trio', 'double bass', 'jazz'],
      fallbackStreams: [
        { name: 'SomaFM Sonic Universe', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' }
      ]
    },
    drums: {
      id: 'drums',
      label: 'Batterie Swing',
      short: 'Batterie',
      box: { left: 70, top: 34, width: 22, height: 45 },
      mask: { cx: 81, cy: 55, rx: 13, ry: 22 },
      fx: { x: 0.80, y: 0.49, color: '#d85c74', anim: 'drumsGroove' },
      tags: ['swing', 'bebop', 'jazz funk', 'drums'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' }
      ]
    }
  };

  const SOLO_IDS = ['piano', 'trumpet', 'bass', 'drums'];

  function loadPrefs() {
    try {
      return {
        mode: 'auto', // 'auto' (Quartet/Piano = Radio, Solos = Radio ou Studio), 'radio', 'studio', 'youtube'
        volume: 0.72,
        youtube: { band: '', piano: '', trumpet: '', bass: '', drums: '' },
        ...JSON.parse(localStorage.getItem(LS_KEY) || '{}')
      };
    } catch {
      return { mode: 'auto', volume: 0.72, youtube: { band: '', piano: '', trumpet: '', bass: '', drums: '' } };
    }
  }

  let prefs = loadPrefs();
  function savePrefs() {
    localStorage.setItem(LS_KEY, JSON.stringify(prefs));
  }

  /* ==========================================================================
     1. STYLES SCOPÉS POUR LA SCÈNE BAS DE PAGE
  ========================================================================== */
  const style = document.createElement('style');
  style.textContent = `
    .nocturne-stage-section {
      position: relative;
      z-index: 5;
      max-width: 1440px;
      margin: 28px auto 24px;
      padding: 0 20px;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
    }

    .nocturne-stage-section.floating {
      position: fixed;
      right: 18px;
      bottom: 18px;
      width: min(520px, calc(100vw - 36px));
      margin: 0;
      padding: 0;
      z-index: 60;
    }

    .stage-frame {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      background: #090608;
      border: 1px solid rgba(201, 164, 97, 0.34);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(150, 28, 55, 0.2) inset;
    }

    .stage-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #0b0709;
      overflow: hidden;
      cursor: pointer;
      user-select: none;
    }

    .stage-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: filter 0.6s ease, transform 0.9s ease;
      filter: brightness(0.84) contrast(1.04);
    }

    .stage-viewport.is-playing .stage-bg-img {
      filter: brightness(0.95) contrast(1.06) saturate(1.06);
    }

    .stage-viewport.is-solo .stage-bg-img {
      filter: brightness(0.46) contrast(1.12) saturate(0.85);
    }

    /* Kinetic musician cutout layers (soft radial mask so they groove seamlessly) */
    .musician-motion-layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.45s ease;
      will-change: transform;
    }

    .musician-motion-layer.active {
      opacity: 1;
    }

    .stage-viewport.is-playing .musician-motion-layer.active[data-inst="piano"] {
      transform-origin: 18% 68%;
      animation: pianoGroove 1.38s ease-in-out infinite;
    }
    .stage-viewport.is-playing .musician-motion-layer.active[data-inst="trumpet"] {
      transform-origin: 46% 78%;
      animation: trumpetGroove 1.85s ease-in-out infinite;
    }
    .stage-viewport.is-playing .musician-motion-layer.active[data-inst="bass"] {
      transform-origin: 62% 76%;
      animation: bassGroove 1.12s ease-in-out infinite;
    }
    .stage-viewport.is-playing .musician-motion-layer.active[data-inst="drums"] {
      transform-origin: 81% 66%;
      animation: drumsGroove 0.72s ease-in-out infinite;
    }

    @keyframes pianoGroove {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1.005); }
      25% { transform: translate(3px, 1.5px) rotate(0.9deg) scale(1.012); }
      50% { transform: translate(-1px, -1px) rotate(-0.5deg) scale(1.008); }
      75% { transform: translate(2.5px, 2px) rotate(0.7deg) scale(1.014); }
    }

    @keyframes trumpetGroove {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1.01); }
      30% { transform: translate(-2px, -3px) rotate(-1.35deg) scale(1.022); }
      62% { transform: translate(2.5px, 1px) rotate(1.1deg) scale(1.014); }
      84% { transform: translate(-1px, -2px) rotate(-0.7deg) scale(1.018); }
    }

    @keyframes bassGroove {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1.006); }
      50% { transform: translate(-2.5px, 2px) rotate(-1.15deg) scale(1.015); }
    }

    @keyframes drumsGroove {
      0%, 100% { transform: translate(0px, 0px) scale(1.006); }
      35% { transform: translate(0px, 2.6px) rotate(0.7deg) scale(1.016); }
      70% { transform: translate(-1.5px, -1px) rotate(-0.6deg) scale(1.01); }
    }

    #stageFxCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 3;
    }

    /* Clickable hotspots over each musician */
    .musician-hotspot {
      position: absolute;
      z-index: 4;
      border-radius: 14px;
      border: 1px solid transparent;
      background: transparent;
      cursor: pointer;
      transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
    }

    .musician-hotspot:hover {
      border-color: rgba(230, 201, 143, 0.55);
      background: radial-gradient(circle at center, rgba(201, 164, 97, 0.14), transparent 72%);
      box-shadow: 0 0 28px rgba(201, 164, 97, 0.18) inset;
    }

    .musician-hotspot.active {
      border-color: rgba(230, 201, 143, 0.72);
      box-shadow: 0 0 34px rgba(201, 164, 97, 0.22);
    }

    .hotspot-badge {
      position: absolute;
      left: 50%;
      bottom: 8px;
      transform: translateX(-50%) translateY(4px);
      padding: 4px 11px;
      border-radius: 999px;
      background: rgba(12, 8, 11, 0.86);
      border: 1px solid rgba(201, 164, 97, 0.45);
      color: #f2e8d5;
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: all 0.22s ease;
    }

    .musician-hotspot:hover .hotspot-badge,
    .musician-hotspot.active .hotspot-badge {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .musician-hotspot.active .hotspot-badge {
      background: linear-gradient(135deg, #8f1d38, #580f21);
      border-color: #e6c98f;
      color: #fff6e5;
    }

    /* Top floating badge inside stage */
    .stage-top-overlay {
      position: absolute;
      top: 12px;
      left: 14px;
      right: 14px;
      z-index: 6;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      pointer-events: none;
    }

    .stage-chip {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 13px;
      border-radius: 999px;
      background: rgba(11, 7, 10, 0.76);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(201, 164, 97, 0.34);
      color: #f2e8d5;
      font-size: 0.75rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .stage-chip:hover {
      border-color: #e6c98f;
      background: rgba(34, 15, 22, 0.9);
    }

    .stage-live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #8f8072;
    }

    .stage-live-dot.on {
      background: #e6c98f;
      box-shadow: 0 0 10px #e6c98f;
      animation: stagePulse 1.5s infinite;
    }

    @keyframes stagePulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.8); }
    }

    /* Bottom Control Bar */
    .stage-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 18px;
      background: linear-gradient(180deg, rgba(18, 11, 15, 0.96), rgba(10, 7, 10, 0.99));
      border-top: 1px solid rgba(201, 164, 97, 0.24);
    }

    .stage-now-playing {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 220px;
      flex: 1;
    }

    .stage-eq {
      display: flex;
      align-items: flex-end;
      gap: 3px;
      height: 20px;
      width: 24px;
    }

    .stage-eq span {
      flex: 1;
      height: 4px;
      border-radius: 2px;
      background: linear-gradient(180deg, #e6c98f, #961c37);
      transition: height 0.12s ease;
    }

    .stage-track-title {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 0.98rem;
      color: #f2e8d5;
      line-height: 1.2;
    }

    .stage-track-sub {
      font-size: 0.74rem;
      color: #b5a38e;
      margin-top: 2px;
    }

    .stage-btn-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .st-btn {
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid rgba(201, 164, 97, 0.26);
      background: rgba(24, 15, 20, 0.9);
      color: #f2e8d5;
      font-size: 0.76rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .st-btn:hover { border-color: #e6c98f; background: rgba(45, 21, 31, 0.95); }

    .st-btn.active {
      background: linear-gradient(135deg, #961c37, #5e1022);
      border-color: #e6c98f;
      color: #fff;
    }

    .st-vol {
      width: 84px;
      accent-color: #c9a461;
      cursor: pointer;
    }

    /* YouTube & Source Config Drawer */
    .stage-drawer {
      display: none;
      padding: 16px 18px;
      background: #120b0f;
      border-top: 1px solid rgba(201, 164, 97, 0.2);
    }

    .stage-drawer.open { display: block; }

    .drawer-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
      margin-top: 10px;
    }

    .drawer-field label {
      display: block;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #c8b89f;
      margin-bottom: 4px;
    }

    .drawer-field input {
      width: 100%;
      padding: 7px 10px;
      border-radius: 7px;
      border: 1px solid rgba(201, 164, 97, 0.24);
      background: #080507;
      color: #f2e8d5;
      font-size: 0.78rem;
      outline: none;
    }

    .drawer-field input:focus { border-color: #e6c98f; }

    /* Hidden YouTube IFrame container */
    #nocturneYtHost {
      position: fixed;
      width: 1px;
      height: 1px;
      bottom: 0;
      left: 0;
      opacity: 0.001;
      pointer-events: none;
    }

    @media (max-width: 720px) {
      .nocturne-stage-section { padding: 0 10px; }
      .hotspot-badge { font-size: 0.62rem; padding: 3px 7px; }
    }
  `;
  document.head.appendChild(style);

  /* ==========================================================================
     2. INJECTION DOM EN BAS DE PAGE
  ========================================================================== */
  const section = document.createElement('section');
  section.className = 'nocturne-stage-section';
  section.id = 'nocturneJazzStage';

  const motionLayersHtml = SOLO_IDS.map(id => {
    const m = MUSICIANS[id];
    const maskCss = `radial-gradient(ellipse ${m.mask.rx}% ${m.mask.ry}% at ${m.mask.cx}% ${m.mask.cy}%, #000 54%, transparent 100%)`;
    return `
      <img src="${IMAGE_PATH}" alt="" aria-hidden="true"
           class="musician-motion-layer"
           data-inst="${id}"
           style="-webkit-mask-image:${maskCss};mask-image:${maskCss};" />
    `;
  }).join('');

  const hotspotsHtml = SOLO_IDS.map(id => {
    const m = MUSICIANS[id];
    return `
      <button type="button"
              class="musician-hotspot"
              data-inst="${id}"
              title="Écouter ${m.label}"
              style="left:${m.box.left}%;top:${m.box.top}%;width:${m.box.width}%;height:${m.box.height}%;">
        <span class="hotspot-badge">${m.short}</span>
      </button>
    `;
  }).join('');

  section.innerHTML = `
    <div class="stage-frame">
      <div class="stage-viewport" id="stageViewport" title="Cliquer sur la scène pour lancer tout le Quartet">
        <img src="${IMAGE_PATH}" alt="Quartet de jazz Nocturne Club" class="stage-bg-img" id="stageBgImg" />
        ${motionLayersHtml}
        <canvas id="stageFxCanvas"></canvas>
        ${hotspotsHtml}

        <div class="stage-top-overlay">
          <button type="button" class="stage-chip" id="stageBandChip">
            <span class="stage-live-dot" id="stageLiveDot"></span>
            <span id="stageChipText">Cliquer sur la scène (Quartet) ou sur un musicien</span>
          </button>
          <div style="display:flex;gap:6px;pointer-events:auto;">
            <button type="button" class="stage-chip" id="stageFloatToggle" title="Épingler la scène en bas à droite">↙ Flottant</button>
          </div>
        </div>
      </div>

      <div class="stage-controls">
        <div class="stage-now-playing">
          <div class="stage-eq" id="stageEq"><span></span><span></span><span></span><span></span><span></span></div>
          <div>
            <div class="stage-track-title" id="stageTrackTitle">Nocturne Jazz Club</div>
            <div class="stage-track-sub" id="stageTrackSub">Appuie sur le groupe pour du jazz ou sur un musicien pour son solo</div>
          </div>
        </div>

        <div class="stage-btn-group">
          <button type="button" class="st-btn" data-pick="band">Quartet</button>
          <button type="button" class="st-btn" data-pick="piano">Piano</button>
          <button type="button" class="st-btn" data-pick="trumpet">Trompette</button>
          <button type="button" class="st-btn" data-pick="bass">Contrebasse</button>
          <button type="button" class="st-btn" data-pick="drums">Batterie</button>
          <button type="button" class="st-btn" id="stPlayPauseBtn">▶</button>
          <button type="button" class="st-btn" id="stNextBtn" title="Changer de radio / variation">⏭</button>
          <button type="button" class="st-btn" id="stModeBtn" title="Basculer entre Radio Live et Solo Pur Studio">Mode : Auto</button>
          <input type="range" class="st-vol" id="stVolume" min="0" max="1" step="0.02" value="${prefs.volume}" title="Volume" />
          <button type="button" class="st-btn" id="stDrawerBtn">YouTube</button>
        </div>
      </div>

      <div class="stage-drawer" id="stageDrawer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="font-size:0.78rem;color:#c8b89f;">
            <strong>Playlists YouTube personnalisées (optionnel)</strong> — Colle une URL vidéo ou playlist YouTube pour un instrument (laisse vide pour utiliser la Radio Live / Studio).
          </div>
          <button type="button" class="st-btn active" id="stSaveYtBtn">Enregistrer les liens</button>
        </div>
        <div class="drawer-grid">
          <div class="drawer-field"><label>Quartet (Jazz général)</label><input id="yt_band" placeholder="https://youtube.com/watch?v=... ou playlist" value="${prefs.youtube.band || ''}" /></div>
          <div class="drawer-field"><label>Piano</label><input id="yt_piano" placeholder="Lien YouTube Piano Jazz" value="${prefs.youtube.piano || ''}" /></div>
          <div class="drawer-field"><label>Trompette</label><input id="yt_trumpet" placeholder="Lien YouTube Trompette Jazz" value="${prefs.youtube.trumpet || ''}" /></div>
          <div class="drawer-field"><label>Contrebasse</label><input id="yt_bass" placeholder="Lien YouTube Contrebasse Jazz" value="${prefs.youtube.bass || ''}" /></div>
          <div class="drawer-field"><label>Batterie</label><input id="yt_drums" placeholder="Lien YouTube Batterie Jazz" value="${prefs.youtube.drums || ''}" /></div>
        </div>
      </div>
    </div>
    <div id="nocturneYtHost"><div id="nocturneYtPlayer"></div></div>
  `;

  document.body.appendChild(section);

  /* ==========================================================================
     3. MOTEUR STUDIO JAZZ QUARTET (WEB AUDIO — ISOLATION 100 % PAR INSTRUMENT)
  ========================================================================== */
  class JazzStudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.analyser = null;
      this.timer = null;
      this.step = 0;
      this.activeRole = 'band';
      this.running = false;
      this.bpm = 112;
      this.chords = [
        // Dm9 -> G13 -> Cmaj9 -> A7b9 (Classique club de jazz nocturne)
        { bass: [38, 41, 45, 43], piano: [53, 57, 60, 64], scale: [62, 64, 65, 67, 69, 72, 74] },
        { bass: [43, 47, 50, 48], piano: [53, 57, 59, 64], scale: [62, 65, 67, 69, 71, 74, 76] },
        { bass: [48, 52, 55, 50], piano: [52, 55, 59, 62], scale: [60, 62, 64, 67, 69, 71, 74] },
        { bass: [45, 43, 41, 40], piano: [52, 55, 58, 61], scale: [61, 64, 67, 69, 70, 73, 76] }
      ];
      this.noiseBuffer = null;
    }

    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = prefs.volume * 0.85;

      // Subtle warm club room echo
      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.21;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.22;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      delay.connect(wetFilter);
      wetFilter.connect(fb);
      fb.connect(delay);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.26;
      this.reverbSend.connect(delay);
      delay.connect(this.master);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Noise buffer for brushes & cymbals
      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }

    setVolume(v) {
      if (this.master) this.master.gain.setTargetAtTime(v * 0.85, this.ctx.currentTime, 0.05);
    }

    midiToHz(m) {
      return 440 * Math.pow(2, (m - 69) / 12);
    }

    playBass(midi, t, dur = 0.46) {
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      sub.type = 'sine';
      osc.frequency.setValueAtTime(this.midiToHz(midi), t);
      sub.frequency.setValueAtTime(this.midiToHz(midi), t);

      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(520, t);
      flt.frequency.exponentialRampToValueAtTime(210, t + dur);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.42, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(flt);
      sub.connect(flt);
      flt.connect(gain);
      gain.connect(this.master);
      osc.start(t); sub.start(t);
      osc.stop(t + dur + 0.05); sub.stop(t + dur + 0.05);
    }

    playPianoChord(notes, t, dur = 0.85) {
      notes.forEach((m, idx) => {
        const start = t + idx * 0.018;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc1.type = 'triangle';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(this.midiToHz(m), start);
        osc2.frequency.setValueAtTime(this.midiToHz(m) * 2, start);

        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(1650, start);
        flt.frequency.exponentialRampToValueAtTime(580, start + dur);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc1.connect(flt);
        osc2.connect(flt);
        flt.connect(gain);
        gain.connect(this.master);
        gain.connect(this.reverbSend);
        osc1.start(start); osc2.start(start);
        osc1.stop(start + dur + 0.06); osc2.stop(start + dur + 0.06);
      });
    }

    playTrumpet(midi, t, dur = 0.55) {
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const mute = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(this.midiToHz(midi), t);

      // Gentle jazz vibrato
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 2.8;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      // Harmon-mute resonant filter (Miles Davis style)
      mute.type = 'bandpass';
      mute.frequency.setValueAtTime(1250, t);
      mute.Q.value = 2.4;

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.07);
      gain.gain.setValueAtTime(0.14, t + Math.max(0.08, dur - 0.12));
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(mute);
      mute.connect(gain);
      gain.connect(this.master);
      gain.connect(this.reverbSend);

      osc.start(t); lfo.start(t);
      osc.stop(t + dur + 0.06); lfo.stop(t + dur + 0.06);
    }

    playDrumHit(kind, t) {
      if (kind === 'kick') {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.frequency.setValueAtTime(110, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(0.28, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(g); g.connect(this.master);
        osc.start(t); osc.stop(t + 0.2);
        return;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      if (kind === 'ride') {
        flt.type = 'highpass';
        flt.frequency.value = 6400;
        g.gain.setValueAtTime(0.075, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      } else if (kind === 'hihat') {
        flt.type = 'bandpass';
        flt.frequency.value = 8200;
        flt.Q.value = 1.8;
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      } else {
        // Snare brush ghost note
        flt.type = 'bandpass';
        flt.frequency.value = 2600;
        flt.Q.value = 1.1;
        g.gain.setValueAtTime(0.065, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      }

      src.connect(flt); flt.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.25);
    }

    tick() {
      if (!this.running) return;
      const now = this.ctx.currentTime + 0.04;
      const beatSec = 60 / this.bpm;
      const barIdx = Math.floor(this.step / 4) % this.chords.length;
      const beat = this.step % 4;
      const chord = this.chords[barIdx];
      const role = this.activeRole;

      // Walking Double Bass
      if (role === 'band' || role === 'bass') {
        this.playBass(chord.bass[beat], now, beatSec * 0.92);
        if (role === 'bass' && beat === 3 && Math.random() < 0.45) {
          this.playBass(chord.bass[3] - 1, now + beatSec * 0.66, beatSec * 0.3);
        }
      }

      // Jazz Piano Comping & Melody
      if (role === 'band' || role === 'piano') {
        if (beat === 0 || (beat === 2 && Math.random() < 0.65)) {
          this.playPianoChord(chord.piano, now, beatSec * 1.45);
        } else if (beat === 1 && Math.random() < 0.35) {
          this.playPianoChord(chord.piano, now + beatSec * 0.66, beatSec * 0.55);
        }
        if (role === 'piano' && Math.random() < 0.6) {
          const mel = chord.scale[Math.floor(Math.random() * chord.scale.length)];
          this.playPianoChord([mel + 12], now + (Math.random() < 0.5 ? 0 : beatSec * 0.66), beatSec * 0.65);
        }
      }

      // Swing Drums (Ride pattern + Hi-Hat 2&4 + Brush Snare)
      if (role === 'band' || role === 'drums') {
        this.playDrumHit('ride', now);
        if (beat === 1 || beat === 3) {
          this.playDrumHit('hihat', now);
          this.playDrumHit('ride', now + beatSec * 0.66); // Real jazz triplet swing
        }
        if (beat === 0) this.playDrumHit('kick', now);
        if ((beat === 2 || beat === 3) && Math.random() < (role === 'drums' ? 0.65 : 0.32)) {
          this.playDrumHit('snare', now + beatSec * 0.33);
        }
        if (role === 'drums' && beat === 3 && Math.random() < 0.5) {
          this.playDrumHit('kick', now + beatSec * 0.66);
        }
      }

      // Muted Jazz Trumpet Solo Phrases
      if (role === 'band' || role === 'trumpet') {
        const density = role === 'trumpet' ? 0.72 : 0.48;
        if (Math.random() < density) {
          const note = chord.scale[Math.floor(Math.random() * chord.scale.length)];
          const offset = Math.random() < 0.45 ? beatSec * 0.66 : 0;
          const dur = beatSec * (Math.random() < 0.4 ? 1.35 : 0.62);
          this.playTrumpet(note, now + offset, dur);
        }
      }

      this.step++;
      this.timer = setTimeout(() => this.tick(), beatSec * 1000);
    }

    start(role) {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.activeRole = role;
      if (!this.running) {
        this.running = true;
        this.tick();
      }
    }

    stop() {
      this.running = false;
      clearTimeout(this.timer);
      this.timer = null;
    }

    getLevel() {
      if (!this.running || !this.analyser) return 0;
      const arr = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteFrequencyData(arr);
      return arr.reduce((a, b) => a + b, 0) / (arr.length * 255);
    }
  }

  const studio = new JazzStudioEngine();

  /* ==========================================================================
     4. MOTEUR RADIO LIVE (RADIO BROWSER API HTTPS + FAILOVER AUTOMATIQUE)
  ========================================================================== */
  const radioAudio = new Audio();
  radioAudio.crossOrigin = 'anonymous';
  radioAudio.preload = 'none';
  radioAudio.volume = prefs.volume;

  const radioCache = {};
  const radioIndex = { band: 0, piano: 0, trumpet: 0, bass: 0, drums: 0 };

  async function fetchStationsFor(role) {
    if (radioCache[role]?.length) return radioCache[role];
    const mirrors = [
      'https://de1.api.radio-browser.info',
      'https://fr1.api.radio-browser.info',
      'https://at1.api.radio-browser.info'
    ];
    const tag = MUSICIANS[role].tags[0];

    for (const host of mirrors) {
      try {
        const url = `${host}/json/stations/bytag/${encodeURIComponent(tag)}?limit=18&order=clickcount&reverse=true&hidebroken=true`;
        const res = await fetch(url);
        if (!res.ok) continue;
        const rows = await res.json();
        const httpsOnly = rows
          .filter(s => s.url_resolved && s.url_resolved.startsWith('https://') && !s.url_resolved.endsWith('.m3u8'))
          .map(s => ({ name: s.name.trim(), url: s.url_resolved }));
        if (httpsOnly.length) {
          radioCache[role] = [...httpsOnly, ...MUSICIANS[role].fallbackStreams];
          return radioCache[role];
        }
      } catch { /* try next mirror */ }
    }

    radioCache[role] = MUSICIANS[role].fallbackStreams;
    return radioCache[role];
  }

  /* ==========================================================================
     5. MOTEUR YOUTUBE IFRAME API (SI L'UTILISATEUR COLLE SES PLAYLISTS)
  ========================================================================== */
  let ytPlayer = null;
  let ytReady = false;

  function parseYoutubeUrl(raw) {
    if (!raw) return null;
    try {
      const u = new URL(raw.trim());
      const list = u.searchParams.get('list');
      const v = u.searchParams.get('v') || (u.hostname.includes('youtu.be') ? u.pathname.slice(1) : null);
      if (list) return { type: 'playlist', id: list };
      if (v) return { type: 'video', id: v };
    } catch { /* ignore */ }
    return null;
  }

  function ensureYoutubeApi() {
    return new Promise(resolve => {
      if (ytReady && ytPlayer) return resolve(ytPlayer);
      if (!window.YT) {
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev();
        ytPlayer = new YT.Player('nocturneYtPlayer', {
          height: '1',
          width: '1',
          playerVars: { autoplay: 1, controls: 0, loop: 1 },
          events: {
            onReady: () => {
              ytReady = true;
              ytPlayer.setVolume(Math.round(prefs.volume * 100));
              resolve(ytPlayer);
            }
          }
        });
      };
      if (window.YT && window.YT.Player && !ytPlayer) {
        window.onYouTubeIframeAPIReady();
      }
    });
  }

  /* ==========================================================================
     6. ORCHESTRATEUR DE LECTURE (QUARTET / SOLOS)
  ========================================================================== */
  let currentRole = null; // 'band' | 'piano' | 'trumpet' | 'bass' | 'drums'
  let isPlaying = false;
  let activeBackend = 'none'; // 'radio' | 'studio' | 'youtube'
  let currentSourceLabel = '';

  function stopAllAudio() {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    studio.stop();
    if (ytPlayer && ytReady) {
      try { ytPlayer.pauseVideo(); } catch {}
    }
    activeBackend = 'none';
  }

  async function playRole(role, advanceStation = false) {
    currentRole = role;
    isPlaying = true;
    stopAllAudio();
    updateStageUI('Connexion au club...');

    // 1. Priorité au lien YouTube si l'utilisateur en a configuré un pour cet instrument
    const ytParsed = parseYoutubeUrl(prefs.youtube[role]);
    if (ytParsed && prefs.mode !== 'studio') {
      try {
        const player = await ensureYoutubeApi();
        player.setVolume(Math.round(prefs.volume * 100));
        if (ytParsed.type === 'playlist') {
          player.loadPlaylist({ list: ytParsed.id, listType: 'playlist', index: advanceStation ? Math.floor(Math.random() * 10) : 0 });
        } else {
          player.loadVideoById(ytParsed.id);
        }
        activeBackend = 'youtube';
        currentSourceLabel = `YouTube · ${MUSICIANS[role].label}`;
        updateStageUI(currentSourceLabel);
        return;
      } catch { /* fallback below */ }
    }

    // 2. Mode Studio Pur (isolation 100 % sur l'instrument : parfait pour trompette / contrebasse / batterie solo)
    const shouldUseStudio =
      prefs.mode === 'studio' ||
      (prefs.mode === 'auto' && (role === 'trumpet' || role === 'bass' || role === 'drums'));

    if (shouldUseStudio) {
      if (advanceStation) studio.bpm = 96 + Math.floor(Math.random() * 34);
      studio.start(role);
      activeBackend = 'studio';
      currentSourceLabel = `Solo Live Studio · ${MUSICIANS[role].label} (${studio.bpm} BPM)`;
      updateStageUI(currentSourceLabel);
      return;
    }

    // 3. Mode Radio Live HTTPS (Quartet & Piano par défaut, ou tous si Mode = Radio)
    const stations = await fetchStationsFor(role);
    if (advanceStation) radioIndex[role] = (radioIndex[role] + 1) % stations.length;

    let attempts = 0;
    const tryNext = async () => {
      if (!isPlaying || currentRole !== role) return;
      if (attempts >= Math.min(4, stations.length)) {
        // Failover garanti vers le studio live si toutes les radios bloquent
        studio.start(role);
        activeBackend = 'studio';
        currentSourceLabel = `Session Studio Live · ${MUSICIANS[role].label}`;
        updateStageUI(currentSourceLabel);
        return;
      }
      const st = stations[radioIndex[role] % stations.length];
      radioIndex[role] = (radioIndex[role] + 1) % stations.length;
      attempts++;

      radioAudio.src = st.url;
      radioAudio.volume = prefs.volume;
      try {
        await radioAudio.play();
        activeBackend = 'radio';
        currentSourceLabel = `Radio Live · ${st.name}`;
        updateStageUI(currentSourceLabel);
      } catch {
        tryNext();
      }
    };

    radioAudio.onerror = () => { if (activeBackend === 'radio') tryNext(); };
    await tryNext();
  }

  function pauseStage() {
    isPlaying = false;
    stopAllAudio();
    updateStageUI('En pause — clique sur un musicien ou sur la scène');
  }

  function updateStageUI(subText) {
    const vp = document.getElementById('stageViewport');
    const isSolo = isPlaying && currentRole && currentRole !== 'band';

    vp.classList.toggle('is-playing', isPlaying);
    vp.classList.toggle('is-solo', isSolo);

    // Activate kinetic motion cutouts for playing musician(s)
    section.querySelectorAll('.musician-motion-layer').forEach(layer => {
      const id = layer.dataset.inst;
      const on = isPlaying && (currentRole === 'band' || currentRole === id);
      layer.classList.toggle('active', on);
    });

    // Highlight hotspots & buttons
    section.querySelectorAll('.musician-hotspot').forEach(btn => {
      const id = btn.dataset.inst;
      btn.classList.toggle('active', isPlaying && (currentRole === id));
    });

    section.querySelectorAll('[data-pick]').forEach(btn => {
      btn.classList.toggle('active', isPlaying && btn.dataset.pick === currentRole);
    });

    document.getElementById('stageLiveDot').classList.toggle('on', isPlaying);
    document.getElementById('stPlayPauseBtn').textContent = isPlaying ? '⏸' : '▶';
    document.getElementById('stageTrackTitle').textContent = currentRole ? MUSICIANS[currentRole].label : 'Nocturne Jazz Club';
    document.getElementById('stageTrackSub').textContent = subText || currentSourceLabel || 'Prêt à jouer';
    document.getElementById('stageChipText').textContent = isPlaying
      ? `En direct : ${MUSICIANS[currentRole].label}`
      : 'Cliquer sur la scène (Quartet) ou sur un musicien';

    const modeLabels = { auto: 'Mode : Auto', radio: 'Mode : Radio', studio: 'Mode : Solo Studio' };
    document.getElementById('stModeBtn').textContent = modeLabels[prefs.mode] || 'Mode : Auto';
  }

  /* ==========================================================================
     7. ANIMATIONS CANVAS LIVE (PROJECTEURS, NOTES, ONDES, FUMÉE DE CLUB)
  ========================================================================== */
  const fxCanvas = document.getElementById('stageFxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  const particles = [];
  const ripples = [];
  const NOTE_GLYPHS = ['♪', '♫', '♩'];

  function resizeFx() {
    const rect = fxCanvas.getBoundingClientRect();
    fxCanvas.width = Math.max(1, Math.round(rect.width * devicePixelRatio));
    fxCanvas.height = Math.max(1, Math.round(rect.height * devicePixelRatio));
  }
  window.addEventListener('resize', resizeFx);
  setTimeout(resizeFx, 80);

  function spawnMusicParticle(instId, w, h) {
    const fx = MUSICIANS[instId].fx;
    particles.push({
      x: fx.x * w + (Math.random() - 0.5) * w * 0.04,
      y: fx.y * h + (Math.random() - 0.5) * h * 0.03,
      vx: (Math.random() - 0.5) * 0.7,
      vy: -(0.55 + Math.random() * 0.9),
      life: 1,
      size: 11 + Math.random() * 10,
      glyph: NOTE_GLYPHS[Math.floor(Math.random() * NOTE_GLYPHS.length)],
      color: fx.color
    });
    if (Math.random() < 0.45) {
      ripples.push({
        x: fx.x * w,
        y: fx.y * h,
        r: 4,
        maxR: Math.min(w, h) * 0.14,
        life: 1,
        color: fx.color
      });
    }
  }

  const eqBars = Array.from(document.querySelectorAll('#stageEq span'));
  let lastSpawn = 0;

  function drawStageFx(t) {
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    fxCtx.clearRect(0, 0, w, h);

    // Beat energy (real analyser in Studio mode, smooth swing pulse in Radio/YouTube mode)
    const energy = isPlaying
      ? (activeBackend === 'studio' ? Math.max(0.28, studio.getLevel() * 2.2) : 0.45 + 0.35 * Math.abs(Math.sin(t * 0.0052)))
      : 0;

    // Equalizer bars update
    eqBars.forEach((bar, i) => {
      const hPx = isPlaying ? 4 + Math.round((0.35 + 0.65 * Math.abs(Math.sin(t * 0.008 + i * 1.1))) * energy * 16) : 3;
      bar.style.height = `${Math.min(20, hPx)}px`;
    });

    if (isPlaying && currentRole) {
      const activeList = currentRole === 'band' ? SOLO_IDS : [currentRole];

      // Volumetric golden spotlight cones locked onto active musician(s)
      fxCtx.save();
      fxCtx.globalCompositeOperation = 'screen';
      for (const id of activeList) {
        const m = MUSICIANS[id];
        const tx = (m.box.left + m.box.width / 2) / 100 * w;
        const ty = (m.box.top + m.box.height * 0.6) / 100 * h;
        const topX = tx + Math.sin(t * 0.001 + tx) * w * 0.01;

        const beamGrad = fxCtx.createLinearGradient(topX, 0, tx, ty + h * 0.28);
        beamGrad.addColorStop(0, `rgba(245, 210, 130, ${currentRole === 'band' ? 0.13 : 0.28})`);
        beamGrad.addColorStop(0.65, `rgba(210, 140, 70, ${currentRole === 'band' ? 0.06 : 0.14})`);
        beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        fxCtx.fillStyle = beamGrad;
        fxCtx.beginPath();
        fxCtx.moveTo(topX - w * 0.025, 0);
        fxCtx.lineTo(topX + w * 0.025, 0);
        fxCtx.lineTo(tx + w * 0.13, ty + h * 0.28);
        fxCtx.lineTo(tx - w * 0.13, ty + h * 0.28);
        fxCtx.closePath();
        fxCtx.fill();

        // Warm instrument glow pulse
        const fx = m.fx;
        const glowR = Math.min(w, h) * (0.065 + energy * 0.045);
        const g = fxCtx.createRadialGradient(fx.x * w, fx.y * h, 1, fx.x * w, fx.y * h, glowR);
        g.addColorStop(0, `${fx.color}55`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        fxCtx.fillStyle = g;
        fxCtx.beginPath();
        fxCtx.arc(fx.x * w, fx.y * h, glowR, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();

      // Spawn floating notes & acoustic rings from active instrument(s)
      if (t - lastSpawn > (currentRole === 'band' ? 280 : 340)) {
        lastSpawn = t;
        const pick = activeList[Math.floor(Math.random() * activeList.length)];
        spawnMusicParticle(pick, w, h);
      }
    }

    // Draw acoustic ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.r += (r.maxR - r.r) * 0.055;
      r.life -= 0.018;
      if (r.life <= 0) { ripples.splice(i, 1); continue; }
      fxCtx.strokeStyle = r.color;
      fxCtx.globalAlpha = r.life * 0.45;
      fxCtx.lineWidth = 1.6 * devicePixelRatio;
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      fxCtx.stroke();
    }

    // Draw floating jazz notes
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx + Math.sin(t * 0.004 + i) * 0.4;
      p.y += p.vy * devicePixelRatio * 0.6;
      p.life -= 0.011;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      fxCtx.globalAlpha = Math.min(1, p.life * 1.2) * 0.85;
      fxCtx.fillStyle = p.color;
      fxCtx.font = `${Math.round(p.size * devicePixelRatio)}px Georgia, serif`;
      fxCtx.fillText(p.glyph, p.x, p.y);
    }
    fxCtx.globalAlpha = 1;

    requestAnimationFrame(drawStageFx);
  }
  requestAnimationFrame(drawStageFx);

  /* ==========================================================================
     8. ÉVÉNEMENTS UTILISATEUR
  ========================================================================== */
  // Clic sur la scène (hors musicien) -> Quartet Jazz Général
  document.getElementById('stageViewport').addEventListener('click', e => {
    if (e.target.closest('.musician-hotspot') || e.target.closest('.stage-chip')) return;
    if (isPlaying && currentRole === 'band') pauseStage();
    else playRole('band');
  });

  document.getElementById('stageBandChip').addEventListener('click', () => {
    if (isPlaying && currentRole === 'band') pauseStage();
    else playRole('band');
  });

  // Clic sur chaque musicien -> son instrument
  section.querySelectorAll('.musician-hotspot').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.inst;
      if (isPlaying && currentRole === id) pauseStage();
      else playRole(id);
    });
  });

  // Boutons de contrôle en bas
  section.querySelectorAll('[data-pick]').forEach(btn => {
    btn.addEventListener('click', () => playRole(btn.dataset.pick));
  });

  document.getElementById('stPlayPauseBtn').addEventListener('click', () => {
    if (isPlaying) pauseStage();
    else playRole(currentRole || 'band');
  });

  document.getElementById('stNextBtn').addEventListener('click', () => {
    playRole(currentRole || 'band', true);
  });

  document.getElementById('stModeBtn').addEventListener('click', () => {
    const order = ['auto', 'radio', 'studio'];
    prefs.mode = order[(order.indexOf(prefs.mode) + 1) % order.length];
    savePrefs();
    if (isPlaying && currentRole) playRole(currentRole);
    else updateStageUI();
  });

  document.getElementById('stVolume').addEventListener('input', e => {
    prefs.volume = Number(e.target.value);
    radioAudio.volume = prefs.volume;
    studio.setVolume(prefs.volume);
    if (ytPlayer && ytReady) { try { ytPlayer.setVolume(Math.round(prefs.volume * 100)); } catch {} }
    savePrefs();
  });

  document.getElementById('stDrawerBtn').addEventListener('click', () => {
    document.getElementById('stageDrawer').classList.toggle('open');
  });

  document.getElementById('stSaveYtBtn').addEventListener('click', () => {
    ['band', 'piano', 'trumpet', 'bass', 'drums'].forEach(id => {
      prefs.youtube[id] = document.getElementById(`yt_${id}`).value.trim();
    });
    savePrefs();
    document.getElementById('stageDrawer').classList.remove('open');
    if (isPlaying && currentRole) playRole(currentRole);
  });

  document.getElementById('stageFloatToggle').addEventListener('click', e => {
    const isFloat = section.classList.toggle('floating');
    e.currentTarget.textContent = isFloat ? '⤢ Pleine largeur' : '↙ Flottant';
    setTimeout(resizeFx, 50);
  });

  updateStageUI();
})();
