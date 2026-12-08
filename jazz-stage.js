/* ============================================================================
   NOCTURNE — CONCERT 3D INTERACTIF MULTI-GROUPES (PARTIE 1/2)
   1. Vide complètement jazz-stage.js
   2. Colle cette Partie 1 tout en haut
   3. Colle la Partie 2 juste en dessous (à la fin de ce bloc)
============================================================================ */
(() => {
  const LS_KEY = 'nocturne_jazz_3d_v3';

  const BANDS = {
    quartet: {
      id: 'quartet',
      name: 'Le Quartet Jazz Club',
      subtitle: 'Quartet classique 1950s · Velours & Laiton',
      studioStyle: 'jazz',
      bpm: 114,
      curtainColor: 0x4e0819,
      fogColor: 0x0b0408,
      accentLight: 0xffcb7d,
      rimColor: 0xff9e44,
      emblem: 'bunny',
      bandTags: ['jazz', 'bebop', 'hard bop', 'cool jazz'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' },
        { name: 'Radio Swiss Jazz', url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' },
        { name: 'SomaFM Sonic Universe', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' }
      ],
      members: [
        {
          slot: 'slot0', name: 'Pianiste', roleLabel: 'Piano Jazz — Solo',
          instrument: 'piano', pos: [-3.55, 0, 0.15], rotY: Math.PI / 2,
          skin: '#4a2b1a', suit: '#1a1518', tie: '#5c0e22', hair: '#120c0a',
          hairStyle: 'short', glasses: 'classic', beard: 'stubble',
          tags: ['piano jazz', 'jazz piano'], fallback: 'https://stream.srg-ssr.ch/m/rsj/mp3_128'
        },
        {
          slot: 'slot1', name: 'Trompettiste', roleLabel: 'Trompette Jazz — Solo',
          instrument: 'trumpet', pos: [-0.25, 0, 1.15], rotY: 0.05,
          skin: '#3b2013', suit: '#221b1a', tie: '#160b0e', hair: '#110b09',
          hairStyle: 'short', fedora: true, beard: 'mustache',
          tags: ['trumpet', 'cool jazz'], fallback: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3'
        },
        {
          slot: 'slot2', name: 'Contrebassiste', roleLabel: 'Contrebasse — Solo',
          instrument: 'bass', pos: [1.72, 0, 0.35], rotY: -0.28,
          skin: '#57331f', suit: '#26201f', tie: '#3a1a22', hair: '#130d0b',
          hairStyle: 'short', beard: 'goatee',
          tags: ['acoustic jazz', 'jazz trio'], fallback: 'https://ice1.somafm.com/sonicuniverse-128-mp3'
        },
        {
          slot: 'slot3', name: 'Batteur', roleLabel: 'Batterie Swing — Solo',
          instrument: 'drums', pos: [3.35, 0, -0.75], rotY: -0.4,
          skin: '#462717', suit: '#1b171b', tie: '#120a0d', hair: '#120c0a',
          hairStyle: 'short', beard: 'mustache',
          tags: ['swing', 'bebop'], fallback: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3'
        }
      ]
    },

    allstars: {
      id: 'allstars',
      name: 'Le Show All-Star',
      subtitle: 'Gilbert Montagné · Adam Rapa · Charlie Kirk · Donald Trump',
      studioStyle: 'show',
      bpm: 122,
      curtainColor: 0x5c0c20,
      fogColor: 0x0d050c,
      accentLight: 0xffd78a,
      rimColor: 0xff6b4a,
      emblem: 'star',
      bandTags: ['funk', 'swing', 'pop', 'jazz'],
      fallbackStreams: [
        { name: 'Radio Swiss Jazz', url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' },
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' },
        { name: 'SomaFM Groove Salad', url: 'https://ice1.somafm.com/groovesalad-128-mp3' }
      ],
      members: [
        {
          slot: 'slot0', name: 'Gilbert Montagné', roleLabel: 'Gilbert Montagné — Piano',
          instrument: 'piano', pos: [-3.55, 0, 0.15], rotY: Math.PI / 2,
          skin: '#ddb495', suit: '#1c1824', tie: '#8c1d38', hair: '#5a4636',
          hairStyle: 'wavy', glasses: 'shades', smile: true,
          tags: ['piano', 'french pop'], fallback: 'https://stream.srg-ssr.ch/m/rsj/mp3_128'
        },
        {
          slot: 'slot1', name: 'Adam Rapa', roleLabel: 'Adam Rapa — Trompette',
          instrument: 'trumpet', pos: [-0.75, 0, 1.15], rotY: 0.12,
          skin: '#e0b79a', suit: '#181a22', tie: '#c9a461', hair: '#2c1f18',
          hairStyle: 'buzz', beard: 'stubble',
          tags: ['trumpet', 'jazz funk'], fallback: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3'
        },
        {
          slot: 'slot2', name: 'Charlie Kirk', roleLabel: 'Charlie Kirk — Chant',
          instrument: 'vocals', pos: [1.15, 0, 1.05], rotY: -0.14,
          skin: '#e6c0a5', suit: '#152036', tie: '#8f1d2c', hair: '#4a3525',
          hairStyle: 'sidepart', beard: 'none',
          tags: ['vocal jazz', 'crooner'], fallback: 'https://stream.srg-ssr.ch/m/rsj/mp3_128'
        },
        {
          slot: 'slot3', name: 'Donald Trump', roleLabel: 'Donald Trump — Violon',
          instrument: 'violin', pos: [3.15, 0, 0.1], rotY: -0.38,
          skin: '#e2a376', suit: '#111a2e', tie: '#c4141c', hair: '#e0bc68',
          hairStyle: 'pompadour', longTie: true, beard: 'none',
          tags: ['violin', 'classical'], fallback: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128'
        }
      ]
    },

    neosoul: {
      id: 'neosoul',
      name: 'Midnight Neo-Soul',
      subtitle: 'Quartet Late Night · Rhodes, Cuivre & Groove',
      studioStyle: 'neosoul',
      bpm: 92,
      curtainColor: 0x260d34,
      fogColor: 0x07050f,
      accentLight: 0x9fc2ff,
      rimColor: 0xb968ff,
      emblem: 'vinyl',
      bandTags: ['soul', 'neo soul', 'lofi', 'smooth jazz'],
      fallbackStreams: [
        { name: 'SomaFM Groove Salad', url: 'https://ice1.somafm.com/groovesalad-128-mp3' },
        { name: 'SomaFM Sonic Universe', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' }
      ],
      members: [
        {
          slot: 'slot0', name: 'Clavier Rhodes', roleLabel: 'Piano & Rhodes — Solo',
          instrument: 'piano', pos: [-3.55, 0, 0.15], rotY: Math.PI / 2,
          skin: '#4f2f1e', suit: '#1b1426', tie: '#a472d4', hair: '#110c0b',
          hairStyle: 'afro', glasses: 'shades', beard: 'goatee',
          tags: ['smooth jazz', 'lofi'], fallback: 'https://ice1.somafm.com/groovesalad-128-mp3'
        },
        {
          slot: 'slot1', name: 'Trompette Velvet', roleLabel: 'Trompette Velours — Solo',
          instrument: 'trumpet', pos: [-0.25, 0, 1.15], rotY: 0.05,
          skin: '#3d2215', suit: '#161b2e', tie: '#d4a957', hair: '#110c0b',
          hairStyle: 'short', fedora: true, beard: 'stubble',
          tags: ['chill jazz', 'nu jazz'], fallback: 'https://ice1.somafm.com/sonicuniverse-128-mp3'
        },
        {
          slot: 'slot2', name: 'Basse Groove', roleLabel: 'Contrebasse Groove — Solo',
          instrument: 'bass', pos: [1.72, 0, 0.35], rotY: -0.28,
          skin: '#5a3622', suit: '#221728', tie: '#8c4da8', hair: '#110c0b',
          hairStyle: 'afro', beard: 'stubble',
          tags: ['neo soul', 'soul'], fallback: 'https://ice1.somafm.com/groovesalad-128-mp3'
        },
        {
          slot: 'slot3', name: 'Batterie Chill', roleLabel: 'Batterie Groove — Solo',
          instrument: 'drums', pos: [3.35, 0, -0.75], rotY: -0.4,
          skin: '#462818', suit: '#161724', tie: '#6b7fd4', hair: '#110c0b',
          hairStyle: 'short', beard: 'mustache',
          tags: ['lofi', 'hiphop jazz'], fallback: 'https://ice1.somafm.com/groovesalad-128-mp3'
        }
      ]
    }
  };

  function loadPrefs() {
    try {
      return {
        bandId: 'quartet',
        mode: 'auto',
        volume: 0.72,
        youtube: {},
        glbModels: {},
        ...JSON.parse(localStorage.getItem(LS_KEY) || '{}')
      };
    } catch {
      return { bandId: 'quartet', mode: 'auto', volume: 0.72, youtube: {}, glbModels: {} };
    }
  }

  let prefs = loadPrefs();
  if (!BANDS[prefs.bandId]) prefs.bandId = 'quartet';
  const savePrefs = () => localStorage.setItem(LS_KEY, JSON.stringify(prefs));

  /* ==========================================================================
     1. STYLES UI
  ========================================================================== */
  const style = document.createElement('style');
  style.textContent = `
    .nocturne-stage-section {
      position: relative;
      z-index: 5;
      max-width: 1440px;
      margin: 28px auto 92px;
      padding: 0 20px;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
    }

    .nocturne-stage-section.floating {
      position: fixed;
      right: 18px;
      bottom: 76px;
      width: min(580px, calc(100vw - 36px));
      margin: 0;
      padding: 0;
      z-index: 60;
    }

    .stage-frame {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      background: #070406;
      border: 1px solid rgba(201, 164, 97, 0.38);
      box-shadow: 0 28px 75px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(150, 28, 55, 0.24) inset;
    }

    .stage-band-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 16px;
      background: linear-gradient(90deg, rgba(22, 11, 17, 0.98), rgba(14, 9, 14, 0.98));
      border-bottom: 1px solid rgba(201, 164, 97, 0.22);
    }

    .band-pills { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

    .band-pill {
      padding: 6px 13px;
      border-radius: 999px;
      border: 1px solid rgba(201, 164, 97, 0.28);
      background: rgba(255, 255, 255, 0.03);
      color: #d6c5ad;
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.22s ease;
      font-family: inherit;
    }

    .band-pill:hover { border-color: #e6c98f; color: #fff; }

    .band-pill.active {
      background: linear-gradient(135deg, #961c37, #5b0f21);
      border-color: #e6c98f;
      color: #fff6e5;
      box-shadow: 0 0 18px rgba(150, 28, 55, 0.45);
    }

    .band-subtitle { font-size: 0.74rem; color: #b7a48e; letter-spacing: 0.03em; }

    .stage-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      min-height: 290px;
      background: #070406;
      overflow: hidden;
      cursor: pointer;
      user-select: none;
    }

    #stage3dCanvas { display: block; width: 100%; height: 100%; }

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
      border: 1px solid rgba(201, 164, 97, 0.36);
      color: #f2e8d5;
      font-size: 0.74rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .stage-chip:hover { border-color: #e6c98f; background: rgba(40, 15, 24, 0.92); }
    .stage-live-dot { width: 8px; height: 8px; border-radius: 50%; background: #8f8072; }
    .stage-live-dot.on { background: #e6c98f; box-shadow: 0 0 10px #e6c98f; animation: stagePulse3d 1.4s infinite; }

    @keyframes stagePulse3d {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.8); }
    }

    .stage-hover-tip {
      position: absolute;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      padding: 6px 15px;
      border-radius: 999px;
      background: rgba(12, 7, 10, 0.88);
      border: 1px solid rgba(230, 201, 143, 0.58);
      color: #f6e7c8;
      font-size: 0.74rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .stage-hover-tip.visible { opacity: 1; }

    .stage-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 18px;
      background: linear-gradient(180deg, rgba(18, 11, 15, 0.97), rgba(10, 7, 10, 0.99));
      border-top: 1px solid rgba(201, 164, 97, 0.24);
    }

    .stage-now-playing { display: flex; align-items: center; gap: 12px; min-width: 220px; flex: 1; }
    .stage-eq { display: flex; align-items: flex-end; gap: 3px; height: 20px; width: 24px; }
    .stage-eq span { flex: 1; height: 4px; border-radius: 2px; background: linear-gradient(180deg, #e6c98f, #961c37); transition: height 0.1s ease; }
    .stage-track-title { font-family: 'Playfair Display', Georgia, serif; font-size: 0.98rem; color: #f2e8d5; line-height: 1.2; }
    .stage-track-sub { font-size: 0.74rem; color: #b5a38e; margin-top: 2px; }
    .stage-btn-group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }

    .st-btn {
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid rgba(201, 164, 97, 0.26);
      background: rgba(24, 15, 20, 0.92);
      color: #f2e8d5;
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .st-btn:hover { border-color: #e6c98f; background: rgba(45, 21, 31, 0.95); }
    .st-btn.active { background: linear-gradient(135deg, #961c37, #5e1022); border-color: #e6c98f; color: #fff; }
    .st-vol { width: 80px; accent-color: #c9a461; cursor: pointer; }

    .stage-drawer { display: none; padding: 16px 18px; background: #120b0f; border-top: 1px solid rgba(201, 164, 97, 0.2); }
    .stage-drawer.open { display: block; }
    .drawer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(215px, 1fr)); gap: 10px; margin-top: 10px; }
    .drawer-field label { display: block; font-size: 0.69rem; text-transform: uppercase; letter-spacing: 0.09em; color: #c8b89f; margin-bottom: 4px; }
    .drawer-field input { width: 100%; padding: 7px 10px; border-radius: 7px; border: 1px solid rgba(201, 164, 97, 0.24); background: #080507; color: #f2e8d5; font-size: 0.77rem; outline: none; }
    .drawer-field input:focus { border-color: #e6c98f; }
    #nocturneYtHost { position: fixed; width: 1px; height: 1px; bottom: 0; left: 0; opacity: 0.001; pointer-events: none; }
  `;
  document.head.appendChild(style);

  /* ==========================================================================
     2. DOM EN BAS DE PAGE
  ========================================================================== */
  const section = document.createElement('section');
  section.className = 'nocturne-stage-section';
  section.id = 'nocturneJazzStage';
  section.innerHTML = `
    <div class="stage-frame">
      <div class="stage-band-bar">
        <div class="band-pills" id="bandPills">
          ${Object.values(BANDS).map(b => `
            <button type="button" class="band-pill ${b.id === prefs.bandId ? 'active' : ''}" data-band="${b.id}">${b.name}</button>
          `).join('')}
        </div>
        <div class="band-subtitle" id="bandSubtitle">${BANDS[prefs.bandId].subtitle}</div>
      </div>

      <div class="stage-viewport" id="stageViewport">
        <canvas id="stage3dCanvas"></canvas>

        <div class="stage-top-overlay">
          <button type="button" class="stage-chip" id="stageBandChip">
            <span class="stage-live-dot" id="stageLiveDot"></span>
            <span id="stageChipText">Clique sur la scène ou directement sur un artiste 3D</span>
          </button>
          <div style="display:flex;gap:6px;pointer-events:auto;">
            <button type="button" class="stage-chip" id="stageCamBtn">🎥 Caméra Auto</button>
            <button type="button" class="stage-chip" id="stageFloatToggle">↙ Flottant</button>
          </div>
        </div>
        <div class="stage-hover-tip" id="stageHoverTip"></div>
      </div>

      <div class="stage-controls">
        <div class="stage-now-playing">
          <div class="stage-eq" id="stageEq"><span></span><span></span><span></span><span></span><span></span></div>
          <div>
            <div class="stage-track-title" id="stageTrackTitle">${BANDS[prefs.bandId].name}</div>
            <div class="stage-track-sub" id="stageTrackSub">Chargement de la scène 3D...</div>
          </div>
        </div>

        <div class="stage-btn-group">
          <span id="memberButtons" style="display:inline-flex;gap:6px;flex-wrap:wrap;"></span>
          <button type="button" class="st-btn" id="stPlayPauseBtn">▶</button>
          <button type="button" class="st-btn" id="stNextBtn" title="Changer de radio / tempo">⏭</button>
          <button type="button" class="st-btn" id="stModeBtn" title="Auto / Radio / Studio Solo">Mode : Auto</button>
          <input type="range" class="st-vol" id="stVolume" min="0" max="1" step="0.02" value="${prefs.volume}" title="Volume" />
          <button type="button" class="st-btn" id="stDrawerBtn">YouTube / 3D</button>
        </div>
      </div>

      <div class="stage-drawer" id="stageDrawer"></div>
    </div>
    <div id="nocturneYtHost"><div id="nocturneYtPlayer"></div></div>
  `;
  document.body.appendChild(section);

  /* ==========================================================================
     3. BUS DE SYNCHRONISATION AUDIO -> 3D
  ========================================================================== */
  const motionBus = {
    pianoHit: 0, pianoKeys: [4, 8, 12],
    trumpetBlow: 0, trumpetPitch: 0.5,
    bassPluck: 0, bassFret: 0.5,
    violinBow: 0, violinPitch: 0.5,
    vocalLevel: 0,
    kickHit: 0, snareHit: 0, rideHit: 0, hihatHit: 0,
    energy: 0
  };

  /* ==========================================================================
     4. MOTEUR STUDIO MULTI-INSTRUMENTS (PIANO, TROMPETTE, BASSE, BATTERIE, VIOLON, CHANT)
  ========================================================================== */
  class MultiBandStudioEngine {
    constructor() {
      this.ctx = null; this.master = null; this.analyser = null;
      this.timer = null; this.step = 0; this.running = false;
      this.activeInstrument = 'band';
      this.bandStyle = 'jazz';
      this.bpm = 114;
      this.noiseBuffer = null;
      this.progressions = {
        jazz: [
          { bass: [38, 41, 45, 43], piano: [53, 57, 60, 64], scale: [62, 64, 65, 67, 69, 72, 74] },
          { bass: [43, 47, 50, 48], piano: [53, 57, 59, 64], scale: [62, 65, 67, 69, 71, 74, 76] },
          { bass: [48, 52, 55, 50], piano: [52, 55, 59, 62], scale: [60, 62, 64, 67, 69, 71, 74] },
          { bass: [45, 43, 41, 40], piano: [52, 55, 58, 61], scale: [61, 64, 67, 69, 70, 73, 76] }
        ],
        show: [
          { bass: [40, 43, 45, 47], piano: [52, 55, 59, 62], scale: [64, 67, 69, 71, 74, 76, 79] },
          { bass: [45, 48, 50, 52], piano: [55, 57, 60, 64], scale: [64, 67, 69, 72, 74, 76, 79] },
          { bass: [42, 45, 47, 50], piano: [54, 57, 60, 64], scale: [62, 64, 66, 69, 71, 74, 76] },
          { bass: [47, 45, 43, 42], piano: [54, 57, 59, 63], scale: [63, 66, 69, 71, 75, 78, 79] }
        ],
        neosoul: [
          { bass: [37, 40, 44, 42], piano: [52, 56, 59, 63], scale: [61, 63, 64, 68, 71, 73, 75] },
          { bass: [42, 44, 47, 45], piano: [54, 57, 61, 64], scale: [61, 64, 66, 68, 71, 73, 76] },
          { bass: [40, 42, 44, 47], piano: [52, 56, 59, 61], scale: [59, 61, 64, 66, 68, 71, 73] },
          { bass: [44, 42, 40, 39], piano: [51, 56, 59, 63], scale: [61, 63, 66, 68, 71, 75, 76] }
        ]
      };
    }

    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = prefs.volume * 0.85;

      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = 0.24;
      const fb = this.ctx.createGain(); fb.gain.value = 0.24;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1850;
      delay.connect(lp); lp.connect(fb); fb.connect(delay);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.28;
      this.reverbSend.connect(delay); delay.connect(this.master);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }

    setVolume(v) { if (this.master) this.master.gain.setTargetAtTime(v * 0.85, this.ctx.currentTime, 0.05); }
    midiToHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    playPiano(notes, t, dur = 0.9) {
      notes.forEach((m, i) => {
        const s = t + i * 0.016;
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
        o1.type = this.bandStyle === 'neosoul' ? 'sine' : 'triangle';
        o2.type = 'sine';
        o1.frequency.setValueAtTime(this.midiToHz(m), s);
        o2.frequency.setValueAtTime(this.midiToHz(m) * 2, s);
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(this.bandStyle === 'neosoul' ? 1200 : 1850, s);
        flt.frequency.exponentialRampToValueAtTime(520, s + dur);
        g.gain.setValueAtTime(0.001, s);
        g.gain.linearRampToValueAtTime(0.11, s + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, s + dur);
        o1.connect(flt); o2.connect(flt); flt.connect(g);
        g.connect(this.master); g.connect(this.reverbSend);
        o1.start(s); o2.start(s); o1.stop(s + dur + 0.05); o2.stop(s + dur + 0.05);
      });
      motionBus.pianoHit = 1;
      motionBus.pianoKeys = notes.map(m => Math.abs(m - 48) % 18);
    }

    playTrumpet(midi, t, dur = 0.56) {
      const o = this.ctx.createOscillator(), lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
      const flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(this.midiToHz(midi), t);
      lfo.frequency.value = 5.4; lg.gain.value = 3.2; lfo.connect(lg); lg.connect(o.frequency);
      flt.type = 'bandpass'; flt.frequency.setValueAtTime(this.bandStyle === 'show' ? 1650 : 1250, t); flt.Q.value = 2.1;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.17, t + 0.06);
      g.gain.setValueAtTime(0.14, t + Math.max(0.08, dur - 0.11));
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(flt); flt.connect(g); g.connect(this.master); g.connect(this.reverbSend);
      o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
      motionBus.trumpetBlow = 1;
      motionBus.trumpetPitch = Math.min(1, Math.max(0, (midi - 60) / 18));
    }

    playViolin(midi, t, dur = 0.72) {
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
      const flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'sawtooth';
      const hz = this.midiToHz(midi + 12);
      o1.frequency.setValueAtTime(hz, t);
      o2.frequency.setValueAtTime(hz * 1.003, t);
      lfo.frequency.value = 6.2; lg.gain.value = 4.5;
      lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
      flt.type = 'bandpass'; flt.frequency.setValueAtTime(2200, t); flt.Q.value = 1.4;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.12);
      g.gain.setValueAtTime(0.10, t + Math.max(0.14, dur - 0.14));
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o1.connect(flt); o2.connect(flt); flt.connect(g);
      g.connect(this.master); g.connect(this.reverbSend);
      o1.start(t); o2.start(t); lfo.start(t);
      o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
      motionBus.violinBow = 1;
      motionBus.violinPitch = Math.min(1, Math.max(0, (midi - 60) / 18));
    }

    playVocalFormant(midi, t, dur = 0.55) {
      const o = this.ctx.createOscillator(), lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
      const f1 = this.ctx.createBiquadFilter(), f2 = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(this.midiToHz(midi - 12), t);
      lfo.frequency.value = 5.1; lg.gain.value = 2.4; lfo.connect(lg); lg.connect(o.frequency);
      const vowels = [[700, 1200], [500, 1900], [450, 900], [600, 1600]];
      const [v1, v2] = vowels[Math.floor(Math.random() * vowels.length)];
      f1.type = 'bandpass'; f1.frequency.setValueAtTime(v1, t); f1.Q.value = 5;
      f2.type = 'bandpass'; f2.frequency.setValueAtTime(v2, t); f2.Q.value = 6;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.24, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g);
      g.connect(this.master); g.connect(this.reverbSend);
      o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
      motionBus.vocalLevel = 1;
    }

    playBass(midi, t, dur = 0.46) {
      const o = this.ctx.createOscillator(), sub = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'triangle'; sub.type = 'sine';
      o.frequency.setValueAtTime(this.midiToHz(midi), t);
      sub.frequency.setValueAtTime(this.midiToHz(midi), t);
      flt.type = 'lowpass'; flt.frequency.setValueAtTime(540, t); flt.frequency.exponentialRampToValueAtTime(200, t + dur);
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.42, t + 0.018); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(flt); sub.connect(flt); flt.connect(g); g.connect(this.master);
      o.start(t); sub.start(t); o.stop(t + dur + 0.05); sub.stop(t + dur + 0.05);
      motionBus.bassPluck = 1;
      motionBus.bassFret = Math.min(1, Math.max(0, (midi - 36) / 20));
    }

    playDrum(kind, t) {
      if (kind === 'kick') {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.frequency.setValueAtTime(112, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.2);
        motionBus.kickHit = 1; return;
      }
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      if (kind === 'ride') {
        flt.type = 'highpass'; flt.frequency.value = 6400;
        g.gain.setValueAtTime(0.075, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        motionBus.rideHit = 1;
      } else if (kind === 'hihat') {
        flt.type = 'bandpass'; flt.frequency.value = 8200; flt.Q.value = 1.8;
        g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        motionBus.hihatHit = 1;
      } else {
        flt.type = 'bandpass'; flt.frequency.value = 2600; flt.Q.value = 1.1;
        g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        motionBus.snareHit = 1;
      }
      src.connect(flt); flt.connect(g); g.connect(this.master); src.start(t); src.stop(t + 0.25);
    }

    tick() {
      if (!this.running) return;
      const now = this.ctx.currentTime + 0.03;
      const beatSec = 60 / this.bpm;
      const prog = this.progressions[this.bandStyle] || this.progressions.jazz;
      const chord = prog[Math.floor(this.step / 4) % prog.length];
      const beat = this.step % 4;
      const bandInstruments = BANDS[prefs.bandId].members.map(m => m.instrument);
      const shouldPlay = inst => this.activeInstrument === inst || (this.activeInstrument === 'band' && bandInstruments.includes(inst));

      if (shouldPlay('bass')) this.playBass(chord.bass[beat], now, beatSec * 0.92);
      if (shouldPlay('piano')) {
        if (beat === 0 || (beat === 2 && Math.random() < 0.72)) this.playPiano(chord.piano, now, beatSec * 1.45);
        if (this.activeInstrument === 'piano' && Math.random() < 0.7) {
          const mel = chord.scale[Math.floor(Math.random() * chord.scale.length)];
          this.playPiano([mel + 12], now, beatSec * 0.65);
        }
      }
      if (shouldPlay('drums')) {
        this.playDrum('ride', now);
        if (beat === 1 || beat === 3) {
          this.playDrum('hihat', now);
          setTimeout(() => { if (this.running) this.playDrum('ride', this.ctx.currentTime + 0.01); }, beatSec * 660);
        }
        if (beat === 0) this.playDrum('kick', now);
        if ((beat === 2 || beat === 3) && Math.random() < 0.5) {
          setTimeout(() => { if (this.running) this.playDrum('snare', this.ctx.currentTime + 0.01); }, beatSec * 330);
        }
      }
      if (shouldPlay('trumpet') && Math.random() < (this.activeInstrument === 'trumpet' ? 0.78 : 0.45)) {
        const note = chord.scale[Math.floor(Math.random() * chord.scale.length)];
        this.playTrumpet(note, now, beatSec * (Math.random() < 0.4 ? 1.3 : 0.62));
      }
      if (shouldPlay('violin') && (beat === 0 || beat === 2 || (this.activeInstrument === 'violin' && Math.random() < 0.65))) {
        const note = chord.scale[Math.floor(Math.random() * chord.scale.length)];
        this.playViolin(note, now, beatSec * 1.25);
      }
      if (shouldPlay('vocals') && Math.random() < (this.activeInstrument === 'vocals' ? 0.75 : 0.42)) {
        const note = chord.scale[Math.floor(Math.random() * chord.scale.length)];
        this.playVocalFormant(note, now, beatSec * 0.85);
      }

      this.step++;
      this.timer = setTimeout(() => this.tick(), beatSec * 1000);
    }

    start(inst, band) {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.activeInstrument = inst;
      this.bandStyle = band.studioStyle;
      this.bpm = band.bpm;
      if (!this.running) { this.running = true; this.tick(); }
    }

    stop() { this.running = false; clearTimeout(this.timer); this.timer = null; }

    getLevel() {
      if (!this.running || !this.analyser) return 0;
      const arr = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteFrequencyData(arr);
      return arr.reduce((a, b) => a + b, 0) / (arr.length * 255);
    }
  }

  const studio = new MultiBandStudioEngine();

  /* ==========================================================================
     5. RADIO LIVE + YOUTUBE BACKEND
  ========================================================================== */
  const radioAudio = new Audio();
  radioAudio.crossOrigin = 'anonymous';
  radioAudio.preload = 'none';
  radioAudio.volume = prefs.volume;
  const radioCache = {};
  const radioIdx = {};

  async function fetchStations(cacheKey, tag, fallbacks) {
    if (radioCache[cacheKey]?.length) return radioCache[cacheKey];
    for (const host of ['https://de1.api.radio-browser.info', 'https://fr1.api.radio-browser.info']) {
      try {
        const res = await fetch(`${host}/json/stations/bytag/${encodeURIComponent(tag)}?limit=14&order=clickcount&reverse=true&hidebroken=true`);
        if (!res.ok) continue;
        const rows = await res.json();
        const httpsOnly = rows
          .filter(s => s.url_resolved && s.url_resolved.startsWith('https://') && !s.url_resolved.endsWith('.m3u8'))
          .map(s => ({ name: s.name.trim(), url: s.url_resolved }));
        if (httpsOnly.length) {
          radioCache[cacheKey] = [...httpsOnly, ...fallbacks];
          return radioCache[cacheKey];
        }
      } catch {}
    }
    radioCache[cacheKey] = fallbacks;
    return radioCache[cacheKey];
  }

  let ytPlayer = null, ytReady = false;
  function parseYoutubeUrl(raw) {
    if (!raw) return null;
    try {
      const u = new URL(raw.trim());
      const list = u.searchParams.get('list');
      const v = u.searchParams.get('v') || (u.hostname.includes('youtu.be') ? u.pathname.slice(1) : null);
      if (list) return { type: 'playlist', id: list };
      if (v) return { type: 'video', id: v };
    } catch {}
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
          height: '1', width: '1',
          playerVars: { autoplay: 1, controls: 0, loop: 1 },
          events: {
            onReady: () => { ytReady = true; ytPlayer.setVolume(Math.round(prefs.volume * 100)); resolve(ytPlayer); }
          }
        });
      };
      if (window.YT && window.YT.Player && !ytPlayer) window.onYouTubeIframeAPIReady();
    });
  }

  /* ==========================================================================
     6. ÉTAT GLOBAL DU CONCERT & INTERFACE
  ========================================================================== */
  let currentSlot = null;
  let isPlaying = false;
  let activeBackend = 'none';
  let currentSourceLabel = '';
  let cameraMode = 'auto';
  let rebuildStageForBand = null;

  function getBand() { return BANDS[prefs.bandId]; }
  function getMember(slot) { return getBand().members.find(m => m.slot === slot); }

  function stopAllAudio() {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    studio.stop();
    if (ytPlayer && ytReady) { try { ytPlayer.pauseVideo(); } catch {} }
    activeBackend = 'none';
  }

  async function playSlot(slot, advance = false) {
    const band = getBand();
    const member = slot === 'band' ? null : getMember(slot);
    currentSlot = slot;
    isPlaying = true;
    stopAllAudio();
    updateUI('Connexion à la scène...');

    const ytKey = `${band.id}:${slot}`;
    const ytParsed = parseYoutubeUrl(prefs.youtube[ytKey]);
    if (ytParsed && prefs.mode !== 'studio') {
      try {
        const player = await ensureYoutubeApi();
        player.setVolume(Math.round(prefs.volume * 100));
        if (ytParsed.type === 'playlist') {
          player.loadPlaylist({ list: ytParsed.id, listType: 'playlist', index: advance ? Math.floor(Math.random() * 10) : 0 });
        } else {
          player.loadVideoById(ytParsed.id);
        }
        activeBackend = 'youtube';
        currentSourceLabel = `YouTube · ${member ? member.roleLabel : band.name}`;
        updateUI(currentSourceLabel);
        return;
      } catch {}
    }

    const inst = member ? member.instrument : 'band';
    const useStudio = prefs.mode === 'studio' || (prefs.mode === 'auto' && slot !== 'band' && inst !== 'piano');

    if (useStudio) {
      studio.start(inst, band);
      if (advance) studio.bpm = Math.max(82, Math.min(138, band.bpm + Math.floor((Math.random() - 0.5) * 24)));
      activeBackend = 'studio';
      currentSourceLabel = `Solo Live 3D Studio · ${member ? member.roleLabel : band.name} (${studio.bpm} BPM)`;
      updateUI(currentSourceLabel);
      return;
    }

    const cacheKey = `${band.id}:${slot}`;
    const tag = member ? member.tags[0] : band.bandTags[0];
    const fallbacks = member ? [{ name: member.roleLabel, url: member.fallback }, ...band.fallbackStreams] : band.fallbackStreams;
    const stations = await fetchStations(cacheKey, tag, fallbacks);
    radioIdx[cacheKey] = (radioIdx[cacheKey] || 0) + (advance ? 1 : 0);

    let attempts = 0;
    const tryNext = async () => {
      if (!isPlaying || currentSlot !== slot) return;
      if (attempts >= Math.min(4, stations.length)) {
        studio.start(inst, band);
        activeBackend = 'studio';
        currentSourceLabel = `Concert Live Studio · ${member ? member.roleLabel : band.name}`;
        updateUI(currentSourceLabel);
        return;
      }
      const st = stations[radioIdx[cacheKey] % stations.length];
      radioIdx[cacheKey]++;
      attempts++;

      radioAudio.src = st.url;
      radioAudio.volume = prefs.volume;
      try {
        await radioAudio.play();
        activeBackend = 'radio';
        currentSourceLabel = `Radio Live · ${st.name}`;
        updateUI(currentSourceLabel);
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
    updateUI('En pause — clique sur le groupe ou sur un artiste 3D');
  }

  function renderMemberButtons() {
    const band = getBand();
    const wrap = document.getElementById('memberButtons');
    wrap.innerHTML = `
      <button type="button" class="st-btn ${isPlaying && currentSlot === 'band' ? 'active' : ''}" data-pick="band">Tout le groupe</button>
      ${band.members.map(m => `
        <button type="button" class="st-btn ${isPlaying && currentSlot === m.slot ? 'active' : ''}" data-pick="${m.slot}">${m.name}</button>
      `).join('')}
    `;
    wrap.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => playSlot(btn.dataset.pick));
    });
  }

  function renderDrawer() {
    const band = getBand();
    const drawer = document.getElementById('stageDrawer');
    const items = [
      { key: `${band.id}:band`, label: `YouTube — ${band.name} (Groupe)` },
      ...band.members.map(m => ({ key: `${band.id}:${m.slot}`, label: `YouTube — ${m.roleLabel}` }))
    ];
    const glbItems = band.members.map(m => ({
      key: `${band.id}:${m.slot}`, label: `Modèle 3D .glb — ${m.name} (optionnel)`
    }));

    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="font-size:0.78rem;color:#c8b89f;">
          <strong>Sources YouTube & Modèles 3D photoréalistes (.glb)</strong> pour <em>${band.name}</em>
        </div>
        <button type="button" class="st-btn active" id="stSaveDrawerBtn">Enregistrer</button>
      </div>
      <div class="drawer-grid">
        ${items.map(it => `
          <div class="drawer-field">
            <label>${it.label}</label>
            <input data-yt="${it.key}" placeholder="https://youtube.com/watch?v=... ou playlist" value="${prefs.youtube[it.key] || ''}" />
          </div>
        `).join('')}
      </div>
      <div class="drawer-grid" style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(201,164,97,0.16);">
        ${glbItems.map(it => `
          <div class="drawer-field">
            <label>${it.label}</label>
            <input data-glb="${it.key}" placeholder="./mon-artiste.glb (URL ou fichier repo)" value="${prefs.glbModels[it.key] || ''}" />
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('stSaveDrawerBtn').addEventListener('click', () => {
      let glbChanged = false;
      drawer.querySelectorAll('[data-yt]').forEach(inp => { prefs.youtube[inp.dataset.yt] = inp.value.trim(); });
      drawer.querySelectorAll('[data-glb]').forEach(inp => {
        const val = inp.value.trim();
        if ((prefs.glbModels[inp.dataset.glb] || '') !== val) glbChanged = true;
        prefs.glbModels[inp.dataset.glb] = val;
      });
      savePrefs();
      drawer.classList.remove('open');
      if (glbChanged && rebuildStageForBand) rebuildStageForBand(prefs.bandId);
      if (isPlaying && currentSlot) playSlot(currentSlot);
    });
  }

  function updateUI(subText) {
    const band = getBand();
    const member = currentSlot && currentSlot !== 'band' ? getMember(currentSlot) : null;
    document.getElementById('bandSubtitle').textContent = band.subtitle;
    document.querySelectorAll('.band-pill').forEach(p => p.classList.toggle('active', p.dataset.band === band.id));
    renderMemberButtons();
    document.getElementById('stageLiveDot').classList.toggle('on', isPlaying);
    document.getElementById('stPlayPauseBtn').textContent = isPlaying ? '⏸' : '▶';
    document.getElementById('stageTrackTitle').textContent = member ? member.roleLabel : band.name;
    document.getElementById('stageTrackSub').textContent = subText || currentSourceLabel || 'Prêt pour le concert';
    document.getElementById('stageChipText').textContent = isPlaying
      ? `En direct : ${member ? member.roleLabel : band.name}`
      : `Clique sur la scène ou sur un artiste (${band.name})`;
    const modeLabels = { auto: 'Mode : Auto', radio: 'Mode : Radio', studio: 'Mode : Solo Studio' };
    document.getElementById('stModeBtn').textContent = modeLabels[prefs.mode] || 'Mode : Auto';
  }
  // ======= FIN PARTIE 1 — COLLER LA PARTIE 2 JUSTE EN DESSOUS =======
 /* ==========================================================================
     7. MOTEUR 3D CINÉMATIQUE THREE.JS (HDRI + GLSL SPOTLIGHTS + VISAGES + INSTRUMENTS)
  ========================================================================== */
  async function init3DConcert() {
    let THREE;
    try {
      THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
    } catch {
      THREE = await import('https://unpkg.com/three@0.160.0/build/three.module.js');
    }

    const viewport = document.getElementById('stageViewport');
    const canvas = document.getElementById('stage3dCanvas');
    const hoverTip = document.getElementById('stageHoverTip');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0408);
    scene.fog = new THREE.FogExp2(0x0b0408, 0.044);

    // Environment Map HDRI studio (reflets réalistes sur laiton, vernis, peau)
    {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x14080d);
      [
        { pos: [0, 7, 2], scale: [10, 4, 1], color: 0xffe2b0 },
        { pos: [-7, 4, 4], scale: [4, 6, 1], color: 0xffb36b },
        { pos: [7, 4, 4], scale: [4, 6, 1], color: 0xff8c66 },
        { pos: [0, 3, -7], scale: [12, 5, 1], color: 0x991b3b },
        { pos: [0, -5, 0], scale: [14, 1, 14], color: 0x3b1f10 }
      ].forEach(p => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(1, 1, 1),
          new THREE.MeshBasicMaterial({ color: p.color })
        );
        m.position.set(...p.pos);
        m.scale.set(...p.scale);
        envScene.add(m);
      });
      scene.environment = pmrem.fromScene(envScene, 0.04).texture;
      pmrem.dispose();
    }

    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 60);
    camera.position.set(0, 2.38, 7.6);
    const camTarget = new THREE.Vector3(0, 1.18, 0);
    const desiredCamPos = new THREE.Vector3(0, 2.38, 7.6);
    const desiredLookAt = new THREE.Vector3(0, 1.18, 0);

    function resize() {
      const w = Math.max(1, viewport.clientWidth);
      const h = Math.max(1, viewport.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(viewport);
    resize();

    /* --- TEXTURES PROCÉDURALES --- */
    function makeWoodFloorTexture() {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
      const g = c.getContext('2d');
      g.fillStyle = '#33190d'; g.fillRect(0, 0, 1024, 1024);
      const ph = 1024 / 24;
      for (let i = 0; i < 24; i++) {
        const y = i * ph;
        g.fillStyle = (i % 3 === 0) ? '#462211' : (i % 3 === 1) ? '#3b1c0e' : '#2f150a';
        g.fillRect(0, y, 1024, ph - 2);
        for (let k = 0; k < 42; k++) {
          g.fillStyle = `rgba(255, 196, 130, ${0.015 + Math.random() * 0.035})`;
          g.fillRect(Math.random() * 1024, y + Math.random() * (ph - 3), 50 + Math.random() * 180, 1.4);
        }
        g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, y + ph - 2, 1024, 2);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3.5, 2.5);
      return tex;
    }

    function makeSoftSmokeTexture() {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
      grad.addColorStop(0, 'rgba(255, 224, 175, 0.36)');
      grad.addColorStop(0.45, 'rgba(220, 175, 130, 0.14)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }

    function makeCymbalTexture() {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(128, 128, 8, 128, 128, 128);
      grad.addColorStop(0, '#f3d284'); grad.addColorStop(0.5, '#cfa047'); grad.addColorStop(1, '#9d7228');
      g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
      for (let r = 14; r < 126; r += 3) {
        g.strokeStyle = `rgba(255,240,200,${r % 6 === 0 ? 0.14 : 0.05})`;
        g.beginPath(); g.arc(128, 128, r, 0, Math.PI * 2); g.stroke();
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function makeSheetMusicTexture() {
      const c = document.createElement('canvas'); c.width = 256; c.height = 192;
      const g = c.getContext('2d'); g.fillStyle = '#efe5cf'; g.fillRect(0, 0, 256, 192);
      g.strokeStyle = '#332b24';
      for (let s = 0; s < 5; s++) {
        const sy = 24 + s * 32;
        for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(18, sy + l * 3.5); g.lineTo(238, sy + l * 3.5); g.stroke(); }
        g.fillStyle = '#1b1512';
        for (let n = 0; n < 12; n++) { g.beginPath(); g.ellipse(28 + n * 17, sy + (n * 5 % 14), 3, 2.2, -0.3, 0, Math.PI * 2); g.fill(); }
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function makeEmblemTexture(kind, bgHex, fgHex) {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      if (bgHex) { g.fillStyle = bgHex; g.fillRect(0, 0, 256, 256); }
      g.fillStyle = fgHex; g.save(); g.translate(128, 132);
      if (kind === 'bunny') {
        g.beginPath(); g.ellipse(-18, -56, 13, 44, -0.22, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(16, -54, 13, 42, 0.28, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(4, 4, 34, 28, 0.15, 0, Math.PI * 2); g.fill();
        g.fillStyle = bgHex || '#3d0714'; g.beginPath(); g.arc(16, -2, 4.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = fgHex;
        g.beginPath();
        g.moveTo(-22, 42); g.lineTo(0, 34); g.lineTo(-22, 26); g.closePath();
        g.moveTo(22, 42); g.lineTo(0, 34); g.lineTo(22, 26); g.closePath();
        g.fill();
      } else if (kind === 'star') {
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 74 : 32;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        g.closePath(); g.fill();
      } else {
        g.strokeStyle = fgHex; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 68, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 48, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill();
      }
      g.restore();
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function makeFaceTexture({ skin, hair, beard = 'none', smile = false }) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const g = c.getContext('2d'); g.fillStyle = skin; g.fillRect(0, 0, 512, 256);

      const cx = 256;
      const cheekGrad = g.createRadialGradient(cx, 128, 12, cx, 128, 95);
      cheekGrad.addColorStop(0, 'rgba(255, 220, 195, 0.16)');
      cheekGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
      cheekGrad.addColorStop(1, 'rgba(15, 5, 5, 0.25)');
      g.fillStyle = cheekGrad; g.fillRect(0, 0, 512, 256);

      [-26, 26].forEach(dx => {
        const ex = cx + dx, ey = 122;
        g.fillStyle = 'rgba(20, 8, 6, 0.18)'; g.beginPath(); g.ellipse(ex, ey - 2, 16, 9, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#efe9e2'; g.beginPath(); g.ellipse(ex, ey, 11, 5.8, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#221510'; g.beginPath(); g.arc(ex, ey, 4.6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#090606'; g.beginPath(); g.arc(ex, ey, 2.3, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(ex + 1.6, ey - 1.5, 1.3, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(15, 7, 5, 0.72)'; g.lineWidth = 2.4;
        g.beginPath(); g.ellipse(ex, ey - 1, 11.5, 5.8, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
        g.fillStyle = hair; g.beginPath(); g.ellipse(ex, ey - 14, 15, 3.6, dx < 0 ? -0.08 : 0.08, 0, Math.PI * 2); g.fill();
      });

      g.fillStyle = 'rgba(20, 8, 5, 0.22)'; g.beginPath(); g.ellipse(cx, 146, 7, 13, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(12, 4, 3, 0.45)';
      g.beginPath(); g.ellipse(cx - 6, 155, 3.2, 1.8, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(cx + 6, 155, 3.2, 1.8, 0, 0, Math.PI * 2); g.fill();

      if (beard === 'stubble') {
        g.fillStyle = 'rgba(15, 10, 8, 0.22)'; g.beginPath(); g.ellipse(cx, 184, 52, 34, 0, 0, Math.PI * 2); g.fill();
      } else if (beard === 'mustache') {
        g.fillStyle = hair; g.beginPath(); g.ellipse(cx, 164, 18, 4.5, 0, 0, Math.PI * 2); g.fill();
      } else if (beard === 'goatee') {
        g.fillStyle = hair;
        g.beginPath(); g.ellipse(cx, 164, 17, 4, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(cx, 190, 15, 10, 0, 0, Math.PI * 2); g.fill();
      }

      g.fillStyle = 'rgba(85, 32, 32, 0.62)';
      if (smile) {
        g.beginPath(); g.arc(cx, 169, 17, 0.1 * Math.PI, 0.9 * Math.PI); g.fill();
        g.fillStyle = '#f3ece2'; g.beginPath(); g.arc(cx, 170, 12, 0.12 * Math.PI, 0.88 * Math.PI); g.fill();
      } else {
        g.beginPath(); g.ellipse(cx, 174, 15, 4.2, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(20, 8, 8, 0.55)'; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(cx - 15, 174); g.lineTo(cx + 15, 174); g.stroke();
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function createVolumetricBeam(colorHex) {
      const geo = new THREE.ConeGeometry(1.75, 5.8, 32, 1, true);
      geo.translate(0, -2.9, 0);
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        uniforms: { uColor: { value: new THREE.Color(colorHex) }, uOpacity: { value: 0.14 } },
        vertexShader: `
          varying vec2 vUv; varying vec3 vNormalView; varying vec3 vViewPos;
          void main() {
            vUv = uv;
            vNormalView = normalize(normalMatrix * normal);
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPos.xyz;
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor; uniform float uOpacity;
          varying vec2 vUv; varying vec3 vNormalView; varying vec3 vViewPos;
          void main() {
            float fresnel = abs(dot(normalize(vNormalView), normalize(vViewPos)));
            float edge = pow(fresnel, 2.35);
            float topSoft = smoothstep(1.0, 0.86, vUv.y);
            float bottomFade = pow(vUv.y, 1.65);
            gl_FragColor = vec4(uColor, edge * topSoft * bottomFade * uOpacity);
          }
        `
      });
      return new THREE.Mesh(geo, mat);
    }

    /* --- DÉCOR PERMANENT --- */
    const stageFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(7.4, 7.7, 0.36, 56),
      new THREE.MeshStandardMaterial({ map: makeWoodFloorTexture(), roughness: 0.22, metalness: 0.12, envMapIntensity: 0.9 })
    );
    stageFloor.position.set(0, -0.18, -0.2); stageFloor.receiveShadow = true; scene.add(stageFloor);

    const matBrass = new THREE.MeshStandardMaterial({ color: 0xe8bc60, roughness: 0.18, metalness: 0.92, envMapIntensity: 1.4 });
    const matChrome = new THREE.MeshStandardMaterial({ color: 0xe0ddd8, roughness: 0.15, metalness: 0.95, envMapIntensity: 1.5 });
    const matShoe = new THREE.MeshStandardMaterial({ color: 0x0d0a0c, roughness: 0.16, metalness: 0.35 });
    const matShirt = new THREE.MeshStandardMaterial({ color: 0xf4eee3, roughness: 0.65 });

    const stageRim = new THREE.Mesh(new THREE.TorusGeometry(7.42, 0.036, 12, 72, Math.PI), matBrass);
    stageRim.rotation.x = Math.PI / 2; stageRim.position.set(0, 0.01, -0.2); scene.add(stageRim);

    const curtainMat = new THREE.MeshStandardMaterial({ color: 0x4e0819, roughness: 0.86, metalness: 0.06 });
    for (let i = 0; i < 38; i++) {
      const a = Math.PI * 0.07 + (i / 37) * Math.PI * 0.86;
      const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 5.6, 14), curtainMat);
      pleat.position.set(Math.cos(a) * 6.35, 2.65, -Math.sin(a) * 6.35 + 2.35);
      pleat.receiveShadow = true; scene.add(pleat);
    }

    const curtainLogoMat = new THREE.MeshBasicMaterial({ map: makeEmblemTexture('bunny', null, '#dfc080'), transparent: true, opacity: 0.48 });
    const curtainLogo = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.18), curtainLogoMat);
    curtainLogo.position.set(3.25, 2.85, -2.95); curtainLogo.rotation.y = -0.35; scene.add(curtainLogo);

    // Table bistro marbre + lampe laiton + cocktail martini
    const bistro = new THREE.Group(); bistro.position.set(4.25, 0, 2.7);
    const bTop = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 32), new THREE.MeshStandardMaterial({ color: 0x161215, roughness: 0.14, metalness: 0.25 }));
    bTop.position.y = 0.86;
    const bStem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.06, 0.86, 14), matBrass); bStem.position.y = 0.43;
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.32, 16), matBrass); lampBase.position.set(0.22, 1.04, -0.06);
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.17, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xdab260, roughness: 0.22, metalness: 0.88, side: THREE.DoubleSide }));
    lampShade.position.set(0.22, 1.24, -0.06);
    const lampBulb = new THREE.PointLight(0xffb454, 2.8, 5); lampBulb.position.set(0.22, 1.15, -0.06);
    const martiniCup = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.11, 18), new THREE.MeshStandardMaterial({ color: 0xa61630, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.86 }));
    martiniCup.rotation.x = Math.PI; martiniCup.position.set(-0.2, 1.04, 0.1);
    const martiniStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0xf4eee8, roughness: 0.08, transparent: true, opacity: 0.7 }));
    martiniStem.position.set(-0.2, 0.94, 0.1);
    bistro.add(bTop, bStem, lampBase, lampShade, lampBulb, martiniCup, martiniStem); scene.add(bistro);

    /* --- ÉCLAIRAGE CINÉMA --- */
    scene.add(new THREE.HemisphereLight(0xffdca8, 0x261015, 0.72));
    const frontKey = new THREE.DirectionalLight(0xffe1b8, 1.05); frontKey.position.set(1.2, 4.4, 6.8); scene.add(frontKey);
    const backRim = new THREE.DirectionalLight(0xffaa52, 1.35); backRim.position.set(0, 4.2, -5.2); scene.add(backRim);

    const slotSpots = {}, slotBeams = {}, slotRims = {};
    ['slot0', 'slot1', 'slot2', 'slot3'].forEach(slot => {
      const spot = new THREE.SpotLight(0xffcb7d, 22, 16, Math.PI / 5.2, 0.72, 1.15);
      spot.castShadow = true; spot.shadow.mapSize.set(512, 512); spot.shadow.bias = -0.0005;
      scene.add(spot, spot.target); slotSpots[slot] = spot;
      const beam = createVolumetricBeam(0xffc978); scene.add(beam); slotBeams[slot] = beam;
      const rim = new THREE.PointLight(0xffaa52, 2.2, 4.5); scene.add(rim); slotRims[slot] = rim;
    });

    /* --- BRUME VOLUMÉTRIQUE --- */
    const hazeCount = 65;
    const hazeGeo = new THREE.BufferGeometry();
    const hazePos = new Float32Array(hazeCount * 3);
    for (let i = 0; i < hazeCount; i++) {
      hazePos[i * 3] = (Math.random() - 0.5) * 9.5;
      hazePos[i * 3 + 1] = 0.4 + Math.random() * 3.6;
      hazePos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    hazeGeo.setAttribute('position', new THREE.BufferAttribute(hazePos, 3));
    scene.add(new THREE.Points(hazeGeo, new THREE.PointsMaterial({
      map: makeSoftSmokeTexture(), size: 0.72, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending
    })));

    /* --- FABRIQUE D'ARTISTES & INSTRUMENTS --- */
    function tagSlot(obj, slot) {
      obj.traverse(c => { if (c.isMesh) { c.userData.slot = slot; c.castShadow = true; c.receiveShadow = true; } });
    }

    function buildSculptedArtist(member) {
      const matSkin = new THREE.MeshStandardMaterial({ color: member.skin, roughness: 0.46, metalness: 0.04, envMapIntensity: 0.7 });
      const matFace = new THREE.MeshStandardMaterial({ map: makeFaceTexture(member), roughness: 0.44, metalness: 0.03, envMapIntensity: 0.75 });
      const matSuit = new THREE.MeshStandardMaterial({ color: member.suit, roughness: 0.68, metalness: 0.1, envMapIntensity: 0.85 });
      const matLapel = new THREE.MeshStandardMaterial({ color: member.suit, roughness: 0.28, metalness: 0.25 });
      const matTie = new THREE.MeshStandardMaterial({ color: member.tie, roughness: 0.42, metalness: 0.15 });
      const matHair = new THREE.MeshStandardMaterial({ color: member.hair, roughness: 0.82, metalness: 0.08 });

      const root = new THREE.Group();
      const hips = new THREE.Group(); hips.position.y = 0.88; root.add(hips);
      const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.11, 8, 14), matSuit);
      pelvis.rotation.z = Math.PI / 2; pelvis.scale.set(0.85, 1, 0.72); hips.add(pelvis);

      function makeLeg(side) {
        const hipJoint = new THREE.Group(); hipJoint.position.set(side * 0.105, -0.04, 0);
        const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.3, 8, 14), matSuit); thigh.position.y = -0.2; hipJoint.add(thigh);
        const kneeJoint = new THREE.Group(); kneeJoint.position.y = -0.4; hipJoint.add(kneeJoint);
        const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.3, 8, 14), matSuit); calf.position.y = -0.19; kneeJoint.add(calf);
        const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.14, 8, 12), matShoe);
        shoe.rotation.x = Math.PI / 2; shoe.scale.set(1.02, 1, 0.78); shoe.position.set(0, -0.395, 0.05); kneeJoint.add(shoe);
        hips.add(hipJoint);
        return { hipJoint, kneeJoint };
      }
      const leftLeg = makeLeg(-1), rightLeg = makeLeg(1);

      const torso = new THREE.Group(); torso.position.y = 0.05; hips.add(torso);
      const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.165, 0.56, 18), matSuit);
      chest.position.y = 0.28; chest.scale.set(1.06, 1, 0.66); torso.add(chest);
      const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.34, 8, 14), matSuit);
      shoulders.rotation.z = Math.PI / 2; shoulders.position.set(0, 0.51, 0); shoulders.scale.set(0.95, 1, 0.88); torso.add(shoulders);

      [-1, 1].forEach(side => {
        const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.27, 0.025), matLapel);
        lapel.position.set(side * 0.058, 0.42, 0.132); lapel.rotation.z = side * -0.22; torso.add(lapel);
      });

      const shirt = new THREE.Mesh(new THREE.ConeGeometry(0.078, 0.26, 4), matShirt);
      shirt.rotation.set(Math.PI, Math.PI / 4, 0); shirt.scale.set(1, 1, 0.22); shirt.position.set(0, 0.43, 0.136); torso.add(shirt);
      const tieLen = member.longTie ? 0.42 : 0.27;
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.036, tieLen, 0.018), matTie);
      tie.position.set(0, 0.51 - tieLen / 2, 0.148); torso.add(tie);
      const pocketSq = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.012), matShirt);
      pocketSq.position.set(0.11, 0.42, 0.14); torso.add(pocketSq);

      const headGroup = new THREE.Group(); headGroup.position.set(0, 0.57, 0); torso.add(headGroup);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.066, 0.11, 12), matSkin); neck.position.y = 0.045; headGroup.add(neck);
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.128, 28, 22), matFace);
      cranium.scale.set(0.92, 1.09, 0.97); cranium.position.y = 0.195; cranium.rotation.y = -Math.PI / 2; headGroup.add(cranium);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.046, 10), matSkin);
      nose.rotation.x = Math.PI / 2.2; nose.position.set(0, 0.185, 0.125); headGroup.add(nose);

      [-1, 1].forEach(side => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), matSkin);
        ear.scale.set(0.55, 1.25, 0.8); ear.position.set(side * 0.118, 0.19, -0.005); headGroup.add(ear);
      });

      if (member.hairStyle === 'pompadour') {
        const base = new THREE.Mesh(new THREE.SphereGeometry(0.132, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), matHair);
        base.position.set(0, 0.21, -0.01);
        const wave = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.14, 8, 14), matHair);
        wave.rotation.z = Math.PI / 2.2; wave.position.set(0.01, 0.315, 0.045);
        headGroup.add(base, wave);
      } else if (member.hairStyle === 'wavy') {
        const base = new THREE.Mesh(new THREE.SphereGeometry(0.142, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), matHair);
        base.position.set(0, 0.215, -0.02);
        const sideL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), matHair); sideL.position.set(-0.105, 0.23, -0.01);
        const sideR = sideL.clone(); sideR.position.x = 0.105;
        headGroup.add(base, sideL, sideR);
      } else if (member.hairStyle === 'afro') {
        const afro = new THREE.Mesh(new THREE.SphereGeometry(0.165, 22, 18), matHair); afro.position.set(0, 0.245, -0.02); headGroup.add(afro);
      } else if (member.hairStyle === 'sidepart') {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.133, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), matHair);
        cap.position.set(0, 0.21, -0.008);
        const quiff = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.045, 0.14), matHair);
        quiff.position.set(-0.015, 0.305, 0.02); quiff.rotation.z = 0.1; headGroup.add(cap, quiff);
      } else if (member.hairStyle !== 'buzz') {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), matHair);
        cap.scale.set(0.94, 1.04, 0.98); cap.position.set(0, 0.21, -0.012); headGroup.add(cap);
      } else {
        const buzz = new THREE.Mesh(new THREE.SphereGeometry(0.129, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), matHair);
        buzz.scale.set(0.93, 1.06, 0.97); buzz.position.set(0, 0.2, -0.01); headGroup.add(buzz);
      }

      if (member.fedora) {
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.016, 28), matSuit);
        brim.position.set(0, 0.285, 0.01); brim.rotation.x = -0.07;
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.132, 0.12, 22), matSuit); crown.position.set(0, 0.345, -0.004);
        const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.133, 0.024, 22), matTie); ribbon.position.set(0, 0.30, -0.004);
        headGroup.add(brim, crown, ribbon);
      }

      if (member.glasses) {
        const isShades = member.glasses === 'shades';
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x101012, roughness: 0.2, metalness: 0.7 });
        const lensMat = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.08, metalness: 0.65, transparent: !isShades, opacity: isShades ? 0.98 : 0.22 });
        [-0.044, 0.044].forEach(gx => {
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.0055, 8, 18), frameMat); rim.position.set(gx, 0.20, 0.122);
          const lens = new THREE.Mesh(new THREE.CircleGeometry(0.031, 16), lensMat); lens.position.set(gx, 0.20, 0.123);
          headGroup.add(rim, lens);
        });
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.006, 0.006), frameMat); bridge.position.set(0, 0.203, 0.124); headGroup.add(bridge);
      }

      function makeArm(side) {
        const shoulder = new THREE.Group(); shoulder.position.set(side * 0.235, 0.50, 0);
        const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.054, 0.22, 8, 12), matSuit); upper.position.y = -0.14; shoulder.add(upper);
        const elbow = new THREE.Group(); elbow.position.y = -0.28; shoulder.add(elbow);
        const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.2, 8, 12), matSuit); fore.position.y = -0.12; elbow.add(fore);
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.032, 12), matShirt); cuff.position.y = -0.23; elbow.add(cuff);
        const hand = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.085, 0.032), matSkin); hand.position.y = -0.28; elbow.add(hand);
        torso.add(shoulder);
        return { shoulder, elbow, hand };
      }
      const leftArm = makeArm(-1), rightArm = makeArm(1);
      return { root, hips, torso, headGroup, leftLeg, rightLeg, leftArm, rightArm };
    }

    function buildGrandPiano() {
      const grp = new THREE.Group();
      const lacquer = new THREE.MeshStandardMaterial({ color: 0x09080b, roughness: 0.08, metalness: 0.35, envMapIntensity: 1.45 });
      const shape = new THREE.Shape();
      shape.moveTo(-0.55, -0.75); shape.lineTo(0.85, -0.75);
      shape.bezierCurveTo(1.55, -0.75, 1.65, 0.05, 1.15, 0.38);
      shape.bezierCurveTo(0.75, 0.65, 0.55, 0.72, -0.55, 0.72); shape.closePath();

      const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 }), lacquer);
      body.rotation.x = Math.PI / 2; body.position.set(0, 1.04, 0); grp.add(body);
      const harp = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false }), matBrass);
      harp.rotation.x = Math.PI / 2; harp.scale.set(0.86, 0.86, 1); harp.position.set(0.05, 1.05, 0); grp.add(harp);
      const lid = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.032, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }), lacquer);
      lid.rotation.x = Math.PI / 2 - 0.52; lid.position.set(0, 1.12, -0.7); grp.add(lid);
      const lidStick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.78, 10), matBrass);
      lidStick.position.set(0.45, 1.38, 0.38); lidStick.rotation.x = 0.28; grp.add(lidStick);

      [[-0.38, -0.58], [-0.38, 0.56], [1.18, -0.22]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.032, 0.74, 14), lacquer); leg.position.set(lx, 0.37, lz);
        const caster = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), matBrass); caster.position.set(lx, 0.03, lz);
        grp.add(leg, caster);
      });
      [-0.08, 0, 0.08].forEach(pz => {
        const ped = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.028), matBrass); ped.position.set(-0.32, 0.09, pz); grp.add(ped);
      });
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.3), new THREE.MeshStandardMaterial({ map: makeSheetMusicTexture(), roughness: 0.85, side: THREE.DoubleSide }));
      sheet.position.set(-0.34, 1.18, 0); sheet.rotation.y = -Math.PI / 2; sheet.rotation.z = -0.18; grp.add(sheet);
      const bench = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.78), lacquer); bench.position.set(-1.12, 0.51, 0); grp.add(bench);
      [[-0.18, -0.32], [-0.18, 0.32], [0.18, -0.32], [0.18, 0.32]].forEach(([bx, bz]) => {
        const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.5, 10), lacquer); bl.position.set(-1.12 + bx, 0.25, bz); grp.add(bl);
      });

      const keys = [];
      const wMat = new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.25 });
      const bMat = new THREE.MeshStandardMaterial({ color: 0x110f12, roughness: 0.18 });
      for (let k = 0; k < 18; k++) {
        const km = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.056), wMat);
        km.position.set(-0.56, 0.76, -0.56 + k * 0.064); grp.add(km); keys.push(km);
        if (k % 7 !== 2 && k % 7 !== 6 && k < 17) {
          const bk = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.044, 0.034), bMat);
          bk.position.set(-0.52, 0.78, -0.528 + k * 0.064); grp.add(bk);
        }
      }
      return { group: grp, keys };
    }

    function buildTrumpet() {
      const g = new THREE.Group();
      const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.44, 12), matBrass);
      lead.rotation.x = Math.PI / 2; lead.position.z = 0.22;
      const lowerLoop = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.28, 10), matBrass);
      lowerLoop.rotation.x = Math.PI / 2; lowerLoop.position.set(0, -0.042, 0.22);
      const pts = [new THREE.Vector2(0.012, 0), new THREE.Vector2(0.016, 0.08), new THREE.Vector2(0.032, 0.15), new THREE.Vector2(0.072, 0.19)];
      const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), matBrass);
      bell.rotation.x = Math.PI / 2; bell.position.z = 0.36;
      [-0.03, 0, 0.03].forEach(z => {
        const v = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 10), matBrass); v.position.set(0, -0.012, 0.22 + z); g.add(v);
      });
      g.add(lead, lowerLoop, bell);
      return g;
    }

    function buildDoubleBass() {
      const grp = new THREE.Group();
      const wood = new THREE.MeshStandardMaterial({ color: 0x8e3e14, roughness: 0.24, metalness: 0.16, envMapIntensity: 1.2 });
      const ebony = new THREE.MeshStandardMaterial({ color: 0x150e0b, roughness: 0.48 });
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.32);
      shape.bezierCurveTo(0.36, 0.32, 0.38, 0.72, 0.2, 0.85);
      shape.bezierCurveTo(0.16, 0.9, 0.29, 1.02, 0.25, 1.2);
      shape.bezierCurveTo(0.22, 1.32, 0.08, 1.36, 0, 1.36);
      shape.bezierCurveTo(-0.08, 1.36, -0.22, 1.32, -0.25, 1.2);
      shape.bezierCurveTo(-0.29, 1.02, -0.16, 0.9, -0.2, 0.85);
      shape.bezierCurveTo(-0.38, 0.72, -0.36, 0.32, 0, 0.32);

      const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 4 }), wood);
      body.position.z = -0.09; grp.add(body);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.88, 0.042), ebony); neck.position.set(0, 1.56, 0.1);
      const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.018, 10, 16), wood); scroll.position.set(0, 2.02, 0.09);
      const endPin = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 8), matChrome); endPin.position.y = 0.18;
      const strings = [];
      for (let s = 0; s < 4; s++) {
        const str = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1.28, 6), new THREE.MeshBasicMaterial({ color: 0xf2d9a8 }));
        str.position.set(-0.021 + s * 0.014, 1.28, 0.135); grp.add(str); strings.push(str);
      }
      grp.add(neck, scroll, endPin);
      return { group: grp, strings };
    }

    function buildViolinAndBow() {
      const violin = new THREE.Group();
      const wood = new THREE.MeshStandardMaterial({ color: 0x9c4212, roughness: 0.22, metalness: 0.18, envMapIntensity: 1.3 });
      const ebony = new THREE.MeshStandardMaterial({ color: 0x140d0a, roughness: 0.45 });
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), wood); b1.scale.set(0.88, 1.15, 0.36); b1.position.y = -0.08;
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), wood); b2.scale.set(0.88, 1.05, 0.36); b2.position.y = 0.06;
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.26, 0.018), ebony); neck.position.set(0, 0.21, 0.024);
      violin.add(b1, b2, neck);

      const bow = new THREE.Group();
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.003, 0.62, 8), wood); stick.rotation.z = Math.PI / 2; stick.position.x = 0.24;
      const hair = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.004, 0.004), matShirt); hair.position.set(0.24, -0.012, 0);
      bow.add(stick, hair);
      return { violin, bow };
    }

    function buildVintageMic() {
      const grp = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 20), matChrome); base.position.y = 0.015;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 1.38, 12), matChrome); pole.position.y = 0.7;
      const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.055, 8, 16), matChrome); head.position.set(0, 1.44, 0);
      grp.add(base, pole, head);
      return grp;
    }

    function buildDrumKit(emblemKind) {
      const grp = new THREE.Group();
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.48, 0.14, 32), new THREE.MeshStandardMaterial({ color: 0x24120c, roughness: 0.42 }));
      riser.position.y = 0.07; grp.add(riser);

      const shellMat = new THREE.MeshStandardMaterial({ color: 0x7c152b, roughness: 0.24, metalness: 0.38, envMapIntensity: 1.2 });
      const headMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d8, roughness: 0.68 });
      const cymMat = new THREE.MeshStandardMaterial({ map: makeCymbalTexture(), roughness: 0.22, metalness: 0.88, envMapIntensity: 1.5 });

      const kickDrum = new THREE.Group(); kickDrum.position.set(0, 0.54, 0.34);
      const kickCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.46, 28), shellMat); kickCyl.rotation.x = Math.PI / 2;
      const kickRim = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.018, 10, 32), matChrome); kickRim.position.z = 0.23;
      const kickFront = new THREE.Mesh(new THREE.CircleGeometry(0.385, 28), new THREE.MeshStandardMaterial({ map: makeEmblemTexture(emblemKind, '#110d10', '#f0e4ce'), roughness: 0.42 }));
      kickFront.position.z = 0.236;
      kickDrum.add(kickCyl, kickRim, kickFront); grp.add(kickDrum);

      const snare = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.13, 20), matChrome); snare.position.set(-0.28, 0.72, -0.02);
      const snareTop = new THREE.Mesh(new THREE.CircleGeometry(0.18, 20), headMat); snareTop.rotation.x = -Math.PI / 2; snareTop.position.set(-0.28, 0.79, -0.02);
      const floorTom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 20), shellMat); floorTom.position.set(0.38, 0.56, 0.02);
      const rackTom = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 18), shellMat); rackTom.position.set(-0.1, 0.97, 0.24); rackTom.rotation.x = 0.35;
      grp.add(snare, snareTop, floorTom, rackTom);

      function makeCymbal(x, y, z, r) {
        const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.018, y - 0.14, 10), matChrome);
        stand.position.set(x, (y + 0.14) / 2, z); grp.add(stand);
        const pivot = new THREE.Group(); pivot.position.set(x, y, z);
        pivot.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.25, r, 0.022, 28), cymMat));
        grp.add(pivot);
        return pivot;
      }
      return { group: grp, kickDrum, hiHat: makeCymbal(-0.56, 1.02, 0.08, 0.18), ride: makeCymbal(0.54, 1.18, 0.22, 0.28), crash: makeCymbal(-0.42, 1.35, 0.34, 0.24) };
    }

    /* --- CONSTRUCTION DYNAMIQUE DU GROUPE ACTIF (+ SUPPORT .GLB) --- */
    const actorsRoot = new THREE.Group(); scene.add(actorsRoot);
    let activeActors = {};

    async function tryAttachCustomGlb(url, container, slot) {
      if (!url) return;
      try {
        const { GLTFLoader } = await import('https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
        new GLTFLoader().load(url, gltf => {
          const model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const scale = 1.72 / Math.max(0.01, box.getSize(new THREE.Vector3()).y);
          model.scale.setScalar(scale); model.position.y = -box.min.y * scale;
          tagSlot(model, slot);
          container.children.forEach(c => { c.visible = false; });
          container.add(model);
        });
      } catch (e) { console.warn('GLB ignoré :', e); }
    }

    function buildBandOnStage(bandId) {
      while (actorsRoot.children.length) actorsRoot.remove(actorsRoot.children[0]);
      activeActors = {};
      const band = BANDS[bandId];

      scene.background.setHex(band.fogColor);
      scene.fog.color.setHex(band.fogColor);
      curtainMat.color.setHex(band.curtainColor);
      backRim.color.setHex(band.rimColor);
      curtainLogoMat.map = makeEmblemTexture(band.emblem, null, '#e3c485');
      curtainLogoMat.needsUpdate = true;

      band.members.forEach(m => {
        const rig = buildSculptedArtist(m);
        const extras = {};
        const walker = { x: m.pos[0], z: m.pos[2], tx: m.pos[0], tz: m.pos[2], phase: 0, retargetAt: 0 };

        if (m.instrument === 'piano') {
          rig.root.position.set(m.pos[0], 0, m.pos[2]); rig.root.rotation.y = m.rotY;
          rig.hips.position.y = 0.58;
          rig.leftLeg.hipJoint.rotation.x = -1.45; rig.leftLeg.kneeJoint.rotation.x = 1.48;
          rig.rightLeg.hipJoint.rotation.x = -1.42; rig.rightLeg.kneeJoint.rotation.x = 1.42;
          const p = buildGrandPiano(); p.group.position.set(m.pos[0] + 1.12, 0, m.pos[2]);
          tagSlot(p.group, m.slot); actorsRoot.add(rig.root, p.group);
          extras.pianoKeys = p.keys;
        } else if (m.instrument === 'trumpet') {
          rig.root.position.set(m.pos[0], 0, m.pos[2]); rig.root.rotation.y = m.rotY;
          const tr = buildTrumpet(); tr.position.set(0, 0.14, 0.14);
          rig.headGroup.add(tr); actorsRoot.add(rig.root); extras.trumpet = tr;
        } else if (m.instrument === 'bass') {
          rig.root.position.set(m.pos[0], 0, m.pos[2]); rig.root.rotation.y = m.rotY;
          const db = buildDoubleBass(); db.group.position.set(-0.27, 0, 0.28); db.group.rotation.set(-0.14, 0.3, -0.09);
          rig.root.add(db.group); actorsRoot.add(rig.root); extras.bassStrings = db.strings;
        } else if (m.instrument === 'drums') {
          const kit = buildDrumKit(band.emblem); kit.group.position.set(m.pos[0], 0, m.pos[2]); kit.group.rotation.y = m.rotY;
          rig.root.position.set(0, 0.14, -0.45); rig.hips.position.y = 0.56;
          rig.leftLeg.hipJoint.rotation.x = -1.35; rig.leftLeg.kneeJoint.rotation.x = 1.38;
          rig.rightLeg.hipJoint.rotation.x = -1.35; rig.rightLeg.kneeJoint.rotation.x = 1.38;
          const stickMat = new THREE.MeshStandardMaterial({ color: 0xe6c792, roughness: 0.45 });
          const sL = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.38, 6), stickMat);
          sL.rotation.x = Math.PI / 2; sL.position.set(0, -0.28, 0.16);
          rig.leftArm.elbow.add(sL); rig.rightArm.elbow.add(sL.clone());
          kit.group.add(rig.root); tagSlot(kit.group, m.slot); actorsRoot.add(kit.group); extras.kit = kit;
        } else if (m.instrument === 'violin') {
          rig.root.position.set(m.pos[0], 0, m.pos[2]); rig.root.rotation.y = m.rotY;
          const { violin, bow } = buildViolinAndBow();
          violin.position.set(-0.14, 0.54, 0.19); violin.rotation.set(1.18, 0.35, -0.42); rig.torso.add(violin);
          bow.position.set(0, -0.28, 0.04); bow.rotation.set(0, -0.35, 0.18); rig.rightArm.elbow.add(bow);
          actorsRoot.add(rig.root); extras.violin = violin; extras.bow = bow;
        } else if (m.instrument === 'vocals') {
          rig.root.position.set(m.pos[0], 0, m.pos[2]); rig.root.rotation.y = m.rotY;
          const mic = buildVintageMic(); mic.position.set(m.pos[0], 0, m.pos[2] + 0.42);
          tagSlot(mic, m.slot); actorsRoot.add(rig.root, mic); extras.mic = mic;
        }

        tagSlot(rig.root, m.slot);
        const spot = slotSpots[m.slot], beam = slotBeams[m.slot], rim = slotRims[m.slot];
        spot.color.setHex(band.accentLight); spot.position.set(m.pos[0], 5.6, m.pos[2] + 1.5); spot.target.position.set(m.pos[0], 1.0, m.pos[2]);
        beam.material.uniforms.uColor.value.setHex(band.accentLight); beam.position.set(m.pos[0], 5.6, m.pos[2] + 0.3);
        rim.color.setHex(band.rimColor); rim.position.set(m.pos[0], 2.1, m.pos[2] - 1.15);

        const glbUrl = prefs.glbModels[`${bandId}:${m.slot}`];
        if (glbUrl) tryAttachCustomGlb(glbUrl, rig.root, m.slot);
        activeActors[m.slot] = { member: m, rig, extras, walker };
      });
    }

    rebuildStageForBand = buildBandOnStage;
    buildBandOnStage(prefs.bandId);

    /* --- RAYCASTING (HOVER & CLIC DIRECT SUR CHAQUE ARTISTE 3D) --- */
    const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
    let hoveredSlot = null;

    function pickSlotAt(cx, cy) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((cy - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(actorsRoot.children, true);
      for (const h of hits) if (h.object.userData?.slot) return h.object.userData.slot;
      return null;
    }

    viewport.addEventListener('pointermove', e => {
      if (e.target.closest('.stage-chip')) { hoverTip.classList.remove('visible'); return; }
      const slot = pickSlotAt(e.clientX, e.clientY); hoveredSlot = slot;
      if (slot && activeActors[slot]) {
        hoverTip.textContent = `Cliquer pour écouter : ${activeActors[slot].member.roleLabel}`;
        hoverTip.classList.add('visible');
      } else hoverTip.classList.remove('visible');
    });
    viewport.addEventListener('pointerleave', () => { hoveredSlot = null; hoverTip.classList.remove('visible'); });
    viewport.addEventListener('click', e => {
      if (e.target.closest('.stage-chip')) return;
      const slot = pickSlotAt(e.clientX, e.clientY) || 'band';
      if (isPlaying && currentSlot === slot) pauseStage();
      else playSlot(slot);
    });

    /* --- BOUCLE D'ANIMATION 60 FPS --- */
    const eqBars = Array.from(document.querySelectorAll('#stageEq span'));
    const clock = new THREE.Clock();
    let radioBeatClock = 0;
    renderDrawer();
    updateUI('Prêt — clique sur la scène ou sur un artiste');

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime, band = getBand();

      if (isPlaying && activeBackend !== 'studio') {
        const prev = Math.floor(radioBeatClock);
        radioBeatClock += dt * (band.bpm / 60);
        const cur = Math.floor(radioBeatClock);
        if (cur !== prev) {
          const b = cur % 4;
          motionBus.bassPluck = 1; motionBus.bassFret = 0.25 + 0.55 * Math.abs(Math.sin(cur * 0.7)); motionBus.rideHit = 1;
          if (b === 0) motionBus.kickHit = 1;
          if (b === 1 || b === 3) motionBus.hihatHit = 1;
          if (b === 2 || Math.random() < 0.4) motionBus.snareHit = 1;
          if (b === 0 || b === 2 || Math.random() < 0.45) {
            motionBus.pianoHit = 1;
            motionBus.pianoKeys = [Math.floor(Math.random() * 6) + 2, Math.floor(Math.random() * 6) + 8, Math.floor(Math.random() * 4) + 13];
          }
          if (Math.random() < 0.68) { motionBus.trumpetBlow = 1; motionBus.trumpetPitch = 0.2 + Math.random() * 0.75; }
          if (b === 0 || b === 2 || Math.random() < 0.5) { motionBus.violinBow = 1; motionBus.violinPitch = 0.2 + Math.random() * 0.75; }
          if (Math.random() < 0.65) motionBus.vocalLevel = 1;
        }
        motionBus.energy = 0.55 + 0.35 * Math.abs(Math.sin(t * 5.6));
      } else if (isPlaying && activeBackend === 'studio') {
        motionBus.energy = Math.max(0.32, studio.getLevel() * 2.2);
      } else motionBus.energy *= 0.9;

      const dec = Math.exp(-dt * 7.2);
      motionBus.pianoHit *= dec; motionBus.bassPluck *= dec; motionBus.kickHit *= dec;
      motionBus.snareHit *= dec; motionBus.rideHit *= dec; motionBus.hihatHit *= dec;
      motionBus.violinBow *= Math.exp(-dt * 3.5); motionBus.vocalLevel *= Math.exp(-dt * 4.2); motionBus.trumpetBlow *= Math.exp(-dt * 2.8);

      eqBars.forEach((bar, i) => {
        const hPx = isPlaying ? 4 + Math.round((0.35 + 0.65 * Math.abs(Math.sin(t * 8.5 + i * 1.1))) * motionBus.energy * 16) : 3;
        bar.style.height = `${Math.min(20, hPx)}px`;
      });

      const isActive = slot => isPlaying && (currentSlot === 'band' || currentSlot === slot);

      for (const [slot, actor] of Object.entries(activeActors)) {
        const { member, rig, extras, walker } = actor;
        const on = isActive(slot), hovered = hoveredSlot === slot;
        const spot = slotSpots[slot], beam = slotBeams[slot], rim = slotRims[slot];
        spot.intensity += ((on ? (currentSlot === slot ? 34 : 20) : hovered ? 16 : (isPlaying ? 4.5 : 13)) - spot.intensity) * dt * 5;
        beam.material.uniforms.uOpacity.value += ((on ? (currentSlot === slot ? 0.2 : 0.11) : hovered ? 0.09 : 0.035) - beam.material.uniforms.uOpacity.value) * dt * 5;
        rim.intensity += ((on ? 3.8 : 1.4) - rim.intensity) * dt * 5;

        if (member.instrument === 'piano') {
          rig.torso.rotation.x = 0.22 + (on ? 0.14 + Math.sin(t * 2.4) * 0.09 + motionBus.pianoHit * 0.07 : 0);
          rig.torso.rotation.z = on ? Math.sin(t * 4.2) * 0.12 : 0;
          rig.headGroup.rotation.x = 0.2 + (on ? Math.sin(t * 4.2) * 0.15 : 0);
          rig.headGroup.rotation.y = on ? Math.sin(t * 1.9) * 0.28 : 0;
          rig.leftArm.shoulder.rotation.set(-0.92 + (on ? Math.sin(t * 7.4) * 0.14 : 0), 0, -0.18 + (on ? Math.sin(t * 2.8) * 0.2 : 0));
          rig.leftArm.elbow.rotation.set(-0.68 - motionBus.pianoHit * 0.26, 0, 0);
          rig.rightArm.shoulder.rotation.set(-0.92 + (on ? Math.cos(t * 8.2) * 0.16 : 0), 0, 0.18 + (on ? Math.cos(t * 3.1) * 0.22 : 0));
          rig.rightArm.elbow.rotation.set(-0.68 - motionBus.pianoHit * 0.28, 0, 0);
          rig.rightLeg.kneeJoint.rotation.x = 1.42 + (on ? Math.sin(t * 3.6) * 0.12 : 0);
          extras.pianoKeys.forEach((km, idx) => {
            const pressed = on && motionBus.pianoHit > 0.18 && motionBus.pianoKeys.includes(idx);
            km.position.y += ((pressed ? 0.742 : 0.76) - km.position.y) * Math.min(1, dt * 22);
          });
        } else if (member.instrument === 'trumpet') {
          if (on && t > walker.retargetAt) {
            walker.retargetAt = t + 2.8 + Math.random() * 2.5;
            walker.tx = member.pos[0] + (Math.random() - 0.5) * (currentSlot === slot ? 1.5 : 1.1);
            walker.tz = member.pos[2] + (currentSlot === slot ? 0.25 + Math.random() * 0.65 : (Math.random() - 0.5) * 0.65);
          } else if (!on) { walker.tx = member.pos[0]; walker.tz = member.pos[2]; }

          const dx = walker.tx - walker.x, dz = walker.tz - walker.z, dist = Math.hypot(dx, dz);
          if (dist > 0.04) {
            const sp = on ? 0.6 : 0.45;
            walker.x += (dx / dist) * Math.min(dist, sp * dt); walker.z += (dz / dist) * Math.min(dist, sp * dt);
            walker.phase += dt * 5.6;
            const s = Math.sin(walker.phase);
            rig.leftLeg.hipJoint.rotation.x = s * 0.36; rig.leftLeg.kneeJoint.rotation.x = Math.max(0, -s) * 0.46;
            rig.rightLeg.hipJoint.rotation.x = -s * 0.36; rig.rightLeg.kneeJoint.rotation.x = Math.max(0, s) * 0.46;
            rig.hips.position.y = 0.88 + Math.abs(Math.cos(walker.phase)) * 0.032;
            rig.root.rotation.y += (Math.atan2(dx, dz) * 0.35 - rig.root.rotation.y) * dt * 3;
          } else {
            const b = on ? Math.abs(Math.sin(t * 3.8)) * 0.024 : 0;
            rig.hips.position.y = 0.88 - b;
            rig.leftLeg.hipJoint.rotation.x *= 0.88; rig.rightLeg.hipJoint.rotation.x *= 0.88;
            rig.leftLeg.kneeJoint.rotation.x = b * 4.2; rig.rightLeg.kneeJoint.rotation.x = b * 4.2;
            rig.root.rotation.y += ((on ? Math.sin(t * 0.85) * 0.3 : member.rotY) - rig.root.rotation.y) * dt * 2.5;
          }
          rig.root.position.set(walker.x, 0, walker.z);
          spot.target.position.set(walker.x, 1.0, walker.z);
          beam.position.set(walker.x, 5.6, walker.z + 0.3);
          rim.position.set(walker.x, 2.1, walker.z - 1.15);

          const blow = on ? (0.35 + motionBus.trumpetBlow * 0.65) : 0;
          rig.torso.rotation.x = on ? -0.06 - motionBus.trumpetPitch * 0.14 * blow : 0.02;
          rig.torso.rotation.z = on ? Math.sin(t * 2.2) * 0.09 : 0;
          rig.headGroup.rotation.x = on ? -0.04 - motionBus.trumpetPitch * 0.22 * blow : 0.05;
          rig.leftArm.shoulder.rotation.set(on ? -1.42 : -0.35, 0, on ? 0.38 : -0.08);
          rig.leftArm.elbow.rotation.set(on ? -1.18 : -0.35, 0, 0);
          rig.rightArm.shoulder.rotation.set(on ? -1.38 + Math.sin(t * 14) * 0.04 * blow : -0.35, 0, on ? -0.36 : 0.08);
          rig.rightArm.elbow.rotation.set(on ? -1.16 : -0.35, 0, 0);
          extras.trumpet.position.set(0, on ? 0.14 : -0.04, on ? 0.14 : 0.19);
          extras.trumpet.rotation.x = on ? -0.06 - motionBus.trumpetPitch * 0.18 : 0.72;
        } else if (member.instrument === 'bass') {
          const targetZ = (currentSlot === slot && isPlaying) ? member.pos[2] + 0.58 : member.pos[2];
          const dz = targetZ - walker.z;
          if (Math.abs(dz) > 0.02) {
            walker.z += Math.sign(dz) * Math.min(Math.abs(dz), 0.55 * dt);
            walker.phase += dt * 5.2;
            const s = Math.sin(walker.phase);
            rig.leftLeg.hipJoint.rotation.x = s * 0.28; rig.rightLeg.hipJoint.rotation.x = -s * 0.28;
            rig.hips.position.y = 0.88 + Math.abs(Math.cos(walker.phase)) * 0.024;
          } else {
            rig.leftLeg.hipJoint.rotation.x *= 0.88; rig.rightLeg.hipJoint.rotation.x *= 0.88;
            rig.hips.position.y = 0.88 - (on ? motionBus.bassPluck * 0.03 : 0);
          }
          rig.root.position.z = walker.z;
          rig.torso.rotation.z = on ? 0.08 + Math.sin(t * 2.9) * 0.09 : 0.04;
          rig.headGroup.rotation.x = on ? 0.14 + motionBus.bassPluck * 0.12 : 0.08;
          rig.leftArm.shoulder.rotation.set(on ? -1.45 - motionBus.bassFret * 0.28 : -0.8, 0, -0.25);
          rig.leftArm.elbow.rotation.set(on ? -0.95 + motionBus.bassFret * 0.25 : -0.6, 0, 0);
          rig.rightArm.shoulder.rotation.set(on ? -0.78 - motionBus.bassPluck * 0.2 : -0.45, 0, -0.32);
          rig.rightArm.elbow.rotation.set(on ? -0.85 + motionBus.bassPluck * 0.32 : -0.5, 0, 0);
          extras.bassStrings.forEach((s, idx) => {
            s.position.x = (-0.021 + idx * 0.014) + (on ? Math.sin(t * 58 + idx) * 0.008 * motionBus.bassPluck : 0);
          });
        } else if (member.instrument === 'drums') {
          rig.torso.rotation.x = 0.14 + (on ? motionBus.kickHit * 0.08 + Math.sin(t * 4.2) * 0.04 : 0);
          rig.headGroup.rotation.x = on ? 0.14 + Math.sin(t * 5.8) * 0.12 : 0.08;
          rig.headGroup.rotation.y = on ? Math.sin(t * 2.1) * 0.22 : 0;
          rig.rightArm.shoulder.rotation.set(-0.78 - (on ? motionBus.rideHit * 0.34 : 0), 0, 0.38);
          rig.rightArm.elbow.rotation.set(-0.72 + (on ? motionBus.rideHit * 0.42 : 0), 0, 0);
          rig.leftArm.shoulder.rotation.set(-0.75 - (on ? motionBus.snareHit * 0.38 : 0), 0, -0.24);
          rig.leftArm.elbow.rotation.set(-0.82 + (on ? motionBus.snareHit * 0.48 : 0), 0, 0);
          rig.rightLeg.kneeJoint.rotation.x = 1.38 + (on ? motionBus.kickHit * 0.2 : 0);
          rig.leftLeg.kneeJoint.rotation.x = 1.38 + (on ? motionBus.hihatHit * 0.16 : 0);
          const ks = 1 + (on ? motionBus.kickHit * 0.055 : 0);
          extras.kit.kickDrum.scale.set(ks, ks, 1);
          extras.kit.ride.rotation.x = on ? Math.sin(t * 18) * 0.14 * motionBus.rideHit : 0;
          extras.kit.hiHat.position.y = 1.02 + (on ? motionBus.hihatHit * 0.03 : 0);
          extras.kit.crash.rotation.x = on ? Math.sin(t * 12) * 0.08 * motionBus.kickHit : 0;
        } else if (member.instrument === 'violin') {
          const bowStroke = on ? Math.sin(t * 5.2) * (0.45 + motionBus.violinBow * 0.55) : 0;
          rig.torso.rotation.z = on ? Math.sin(t * 2.4) * 0.11 : 0.02;
          rig.torso.rotation.x = on ? 0.05 + motionBus.violinPitch * 0.08 : 0;
          rig.headGroup.rotation.z = on ? 0.22 : 0.06;
          rig.headGroup.rotation.y = on ? 0.18 + Math.sin(t * 2.2) * 0.08 : 0;
          rig.leftArm.shoulder.rotation.set(on ? -1.25 : -0.3, 0, on ? 0.35 : -0.05);
          rig.leftArm.elbow.rotation.set(on ? -1.15 - motionBus.violinPitch * 0.18 : -0.3, 0, 0);
          rig.rightArm.shoulder.rotation.set(on ? -0.95 + bowStroke * 0.22 : -0.25, 0, on ? -0.45 - bowStroke * 0.35 : 0.08);
          rig.rightArm.elbow.rotation.set(on ? -1.05 + bowStroke * 0.48 : -0.25, 0, 0);
          rig.hips.position.y = 0.88 - (on ? Math.abs(Math.sin(t * 2.6)) * 0.025 : 0);
        } else if (member.instrument === 'vocals') {
          const v = on ? (0.3 + motionBus.vocalLevel * 0.7) : 0;
          rig.torso.rotation.x = on ? 0.08 + Math.sin(t * 3.1) * 0.08 : 0.02;
          rig.torso.rotation.z = on ? Math.sin(t * 2.0) * 0.1 : 0;
          rig.headGroup.rotation.x = on ? -0.06 + Math.sin(t * 6.5) * 0.12 * v : 0.04;
          rig.headGroup.rotation.y = on ? Math.sin(t * 1.4) * 0.22 : 0;
          rig.leftArm.shoulder.rotation.set(on ? -1.12 : -0.25, 0, on ? 0.25 : -0.08);
          rig.leftArm.elbow.rotation.set(on ? -0.95 : -0.25, 0, 0);
          rig.rightArm.shoulder.rotation.set(on ? -0.65 - v * 0.42 : -0.25, 0, on ? -0.28 - Math.sin(t * 3.8) * 0.22 : 0.08);
          rig.rightArm.elbow.rotation.set(on ? -0.85 + Math.sin(t * 4.5) * 0.28 : -0.25, 0, 0);
          rig.hips.position.y = 0.88 - (on ? Math.abs(Math.sin(t * 3.2)) * 0.025 : 0);
        }
      }

      const posAttr = hazeGeo.attributes.position;
      for (let i = 0; i < hazeCount; i++) {
        let y = posAttr.getY(i) + dt * (0.1 + motionBus.energy * 0.08);
        let x = posAttr.getX(i) + Math.sin(t * 0.45 + i) * dt * 0.07;
        if (y > 4.2) y = 0.35;
        posAttr.setXYZ(i, x, y, posAttr.getZ(i));
      }
      posAttr.needsUpdate = true;

      if (cameraMode === 'wide' || !isPlaying || currentSlot === 'band' || !activeActors[currentSlot]) {
        const swayX = Math.sin(t * 0.26) * (cameraMode === 'orbit' ? 2.5 : 0.72);
        const swayY = 2.34 + Math.sin(t * 0.4) * 0.12;
        desiredCamPos.set(swayX, swayY, cameraMode === 'orbit' ? 6.7 : 7.5);
        desiredLookAt.set(0.08, 1.18, 0.08);
      } else {
        const a = activeActors[currentSlot], px = a.walker.x, pz = a.walker.z;
        if (a.member.instrument === 'piano') {
          desiredCamPos.set(px + 2.15 + Math.sin(t * 0.5) * 0.3, 1.98, pz + 3.05);
          desiredLookAt.set(px + 0.45, 1.08, pz);
        } else if (a.member.instrument === 'drums') {
          desiredCamPos.set(px - 1.35 + Math.sin(t * 0.45) * 0.4, 2.1, pz + 2.85);
          desiredLookAt.set(px, 1.05, pz);
        } else {
          desiredCamPos.set(px + Math.sin(t * 0.55) * 0.55, 1.78, pz + 2.75);
          desiredLookAt.set(px, 1.32, pz);
        }
      }

      camera.position.lerp(desiredCamPos, Math.min(1, dt * 2.8));
      camTarget.lerp(desiredLookAt, Math.min(1, dt * 3.2));
      camera.lookAt(camTarget);
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ==========================================================================
     8. ÉVÉNEMENTS UI (CHANGEMENT DE GROUPE, LECTURE, CAMÉRA)
  ========================================================================== */
  document.querySelectorAll('.band-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.band;
      if (nextId === prefs.bandId) return;
      prefs.bandId = nextId;
      savePrefs();
      if (rebuildStageForBand) rebuildStageForBand(nextId);
      renderDrawer();
      if (isPlaying) playSlot('band');
      else { currentSlot = null; updateUI(`Groupe prêt : ${BANDS[nextId].name}`); }
    });
  });

  document.getElementById('stageBandChip').addEventListener('click', () => {
    if (isPlaying && currentSlot === 'band') pauseStage();
    else playSlot('band');
  });
  document.getElementById('stPlayPauseBtn').addEventListener('click', () => {
    if (isPlaying) pauseStage();
    else playSlot(currentSlot || 'band');
  });
  document.getElementById('stNextBtn').addEventListener('click', () => playSlot(currentSlot || 'band', true));
  document.getElementById('stModeBtn').addEventListener('click', () => {
    const order = ['auto', 'radio', 'studio'];
    prefs.mode = order[(order.indexOf(prefs.mode) + 1) % order.length];
    savePrefs();
    if (isPlaying && currentSlot) playSlot(currentSlot);
    else updateUI();
  });
  document.getElementById('stageCamBtn').addEventListener('click', e => {
    const order = ['auto', 'wide', 'orbit'];
    cameraMode = order[(order.indexOf(cameraMode) + 1) % order.length];
    const labels = { auto: '🎥 Caméra Auto', wide: '🎥 Plan Large', orbit: '🎥 Travelling' };
    e.currentTarget.textContent = labels[cameraMode];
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
  document.getElementById('stageFloatToggle').addEventListener('click', e => {
    const isFloat = section.classList.toggle('floating');
    e.currentTarget.textContent = isFloat ? '⤢ Pleine largeur' : '↙ Flottant';
  });

  init3DConcert().catch(err => {
    document.getElementById('stageTrackSub').textContent = `Erreur 3D : ${err.message}`;
  });
})();
