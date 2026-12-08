/* ============================================================================
   NOCTURNE — CONCERT 3D INTERACTIF (THREE.JS WEBGL + QUARTET AUDIO)
   Remplace intégralement jazz-stage.js à la racine du repo GitHub.
============================================================================ */
(() => {
  const LS_KEY = 'nocturne_jazz_3d_prefs_v2';

  const MUSICIANS_META = {
    band: {
      id: 'band',
      label: 'Le Quartet — Concert Jazz Club',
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
      label: 'Piano Jazz — Solo',
      short: 'Piano',
      tags: ['piano jazz', 'jazz piano', 'solo piano'],
      fallbackStreams: [
        { name: 'Radio Swiss Jazz', url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' }
      ]
    },
    trumpet: {
      id: 'trumpet',
      label: 'Trompette Jazz — Solo',
      short: 'Trompette',
      tags: ['trumpet', 'cool jazz', 'bebop'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' }
      ]
    },
    bass: {
      id: 'bass',
      label: 'Contrebasse Jazz — Solo',
      short: 'Contrebasse',
      tags: ['acoustic jazz', 'jazz trio', 'jazz'],
      fallbackStreams: [
        { name: 'SomaFM Sonic Universe', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' }
      ]
    },
    drums: {
      id: 'drums',
      label: 'Batterie Swing — Solo',
      short: 'Batterie',
      tags: ['swing', 'bebop', 'jazz'],
      fallbackStreams: [
        { name: 'TSF Jazz (Paris)', url: 'https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3' }
      ]
    }
  };

  function loadPrefs() {
    try {
      return {
        mode: 'auto', // 'auto' | 'radio' | 'studio'
        volume: 0.72,
        youtube: { band: '', piano: '', trumpet: '', bass: '', drums: '' },
        ...JSON.parse(localStorage.getItem(LS_KEY) || '{}')
      };
    } catch {
      return { mode: 'auto', volume: 0.72, youtube: { band: '', piano: '', trumpet: '', bass: '', drums: '' } };
    }
  }
  let prefs = loadPrefs();
  const savePrefs = () => localStorage.setItem(LS_KEY, JSON.stringify(prefs));

  /* ==========================================================================
     1. STYLES UI DU CLUB 3D
  ========================================================================== */
  const style = document.createElement('style');
  style.textContent = `
    .nocturne-stage-section {
      position: relative;
      z-index: 5;
      max-width: 1440px;
      margin: 28px auto 88px;
      padding: 0 20px;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
    }

    .nocturne-stage-section.floating {
      position: fixed;
      right: 18px;
      bottom: 74px;
      width: min(560px, calc(100vw - 36px));
      margin: 0;
      padding: 0;
      z-index: 60;
    }

    .stage-frame {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      background: #080507;
      border: 1px solid rgba(201, 164, 97, 0.36);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(150, 28, 55, 0.22) inset;
    }

    .stage-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      min-height: 280px;
      background: radial-gradient(circle at 50% 35%, #230d15, #070406 80%);
      overflow: hidden;
      cursor: pointer;
      user-select: none;
    }

    #stage3dCanvas {
      display: block;
      width: 100%;
      height: 100%;
    }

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
      background: rgba(11, 7, 10, 0.78);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(201, 164, 97, 0.36);
      color: #f2e8d5;
      font-size: 0.75rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .stage-chip:hover {
      border-color: #e6c98f;
      background: rgba(40, 15, 24, 0.92);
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
      animation: stagePulse3d 1.4s infinite;
    }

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
      padding: 5px 14px;
      border-radius: 999px;
      background: rgba(12, 7, 10, 0.86);
      border: 1px solid rgba(230, 201, 143, 0.55);
      color: #f6e7c8;
      font-size: 0.74rem;
      letter-spacing: 0.06em;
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
      transition: height 0.1s ease;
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
      background: rgba(24, 15, 20, 0.92);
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
      width: 82px;
      accent-color: #c9a461;
      cursor: pointer;
    }

    .stage-drawer {
      display: none;
      padding: 16px 18px;
      background: #120b0f;
      border-top: 1px solid rgba(201, 164, 97, 0.2);
    }

    .stage-drawer.open { display: block; }

    .drawer-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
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

    #nocturneYtHost {
      position: fixed;
      width: 1px;
      height: 1px;
      bottom: 0;
      left: 0;
      opacity: 0.001;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  /* ==========================================================================
     2. DOM CONTAINER EN BAS DE PAGE
  ========================================================================== */
  const section = document.createElement('section');
  section.className = 'nocturne-stage-section';
  section.id = 'nocturneJazzStage';
  section.innerHTML = `
    <div class="stage-frame">
      <div class="stage-viewport" id="stageViewport">
        <canvas id="stage3dCanvas"></canvas>

        <div class="stage-top-overlay">
          <button type="button" class="stage-chip" id="stageBandChip">
            <span class="stage-live-dot" id="stageLiveDot"></span>
            <span id="stageChipText">Clique sur la scène (Quartet) ou directement sur un musicien 3D</span>
          </button>
          <div style="display:flex;gap:6px;pointer-events:auto;">
            <button type="button" class="stage-chip" id="stageCamBtn" title="Changer d'angle de caméra">🎥 Caméra Auto</button>
            <button type="button" class="stage-chip" id="stageFloatToggle" title="Épingler en bas à droite">↙ Flottant</button>
          </div>
        </div>

        <div class="stage-hover-tip" id="stageHoverTip"></div>
      </div>

      <div class="stage-controls">
        <div class="stage-now-playing">
          <div class="stage-eq" id="stageEq"><span></span><span></span><span></span><span></span><span></span></div>
          <div>
            <div class="stage-track-title" id="stageTrackTitle">Nocturne Jazz Club 3D</div>
            <div class="stage-track-sub" id="stageTrackSub">Initialisation de la scène 3D...</div>
          </div>
        </div>

        <div class="stage-btn-group">
          <button type="button" class="st-btn" data-pick="band">Quartet</button>
          <button type="button" class="st-btn" data-pick="piano">Piano</button>
          <button type="button" class="st-btn" data-pick="trumpet">Trompette</button>
          <button type="button" class="st-btn" data-pick="bass">Contrebasse</button>
          <button type="button" class="st-btn" data-pick="drums">Batterie</button>
          <button type="button" class="st-btn" id="stPlayPauseBtn">▶</button>
          <button type="button" class="st-btn" id="stNextBtn" title="Changer de radio / tempo">⏭</button>
          <button type="button" class="st-btn" id="stModeBtn" title="Basculer entre Auto, Radio Live et Solo Studio">Mode : Auto</button>
          <input type="range" class="st-vol" id="stVolume" min="0" max="1" step="0.02" value="${prefs.volume}" title="Volume" />
          <button type="button" class="st-btn" id="stDrawerBtn">YouTube</button>
        </div>
      </div>

      <div class="stage-drawer" id="stageDrawer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="font-size:0.78rem;color:#c8b89f;">
            <strong>Playlists YouTube personnalisées (optionnel)</strong> — Colle une URL vidéo ou playlist YouTube par instrument.
          </div>
          <button type="button" class="st-btn active" id="stSaveYtBtn">Enregistrer</button>
        </div>
        <div class="drawer-grid">
          <div class="drawer-field"><label>Quartet (Jazz général)</label><input id="yt_band" placeholder="https://youtube.com/..." value="${prefs.youtube.band || ''}" /></div>
          <div class="drawer-field"><label>Piano</label><input id="yt_piano" placeholder="Lien YouTube Piano" value="${prefs.youtube.piano || ''}" /></div>
          <div class="drawer-field"><label>Trompette</label><input id="yt_trumpet" placeholder="Lien YouTube Trompette" value="${prefs.youtube.trumpet || ''}" /></div>
          <div class="drawer-field"><label>Contrebasse</label><input id="yt_bass" placeholder="Lien YouTube Contrebasse" value="${prefs.youtube.bass || ''}" /></div>
          <div class="drawer-field"><label>Batterie</label><input id="yt_drums" placeholder="Lien YouTube Batterie" value="${prefs.youtube.drums || ''}" /></div>
        </div>
      </div>
    </div>
    <div id="nocturneYtHost"><div id="nocturneYtPlayer"></div></div>
  `;
  document.body.appendChild(section);

  /* ==========================================================================
     3. BUS DE SYNCHRONISATION AUDIO -> ANIMATION 3D
  ========================================================================== */
  const motionBus = {
    pianoHit: 0,
    pianoKeys: [4, 7, 10],
    trumpetBlow: 0,
    trumpetPitch: 0.5,
    bassPluck: 0,
    bassFret: 0.5,
    kickHit: 0,
    snareHit: 0,
    rideHit: 0,
    hihatHit: 0,
    energy: 0,
    beatPhase: 0
  };

  /* ==========================================================================
     4. MOTEUR STUDIO JAZZ QUARTET (NOTE-PAR-NOTE SYNC AVEC LA 3D)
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
      this.bpm = 114;
      this.chords = [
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

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.22;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.24;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1800;

      delay.connect(lp); lp.connect(fb); fb.connect(delay);
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.28;
      this.reverbSend.connect(delay);
      delay.connect(this.master);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }

    setVolume(v) {
      if (this.master) this.master.gain.setTargetAtTime(v * 0.85, this.ctx.currentTime, 0.05);
    }

    midiToHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    playBass(midi, t, dur = 0.46) {
      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'triangle'; sub.type = 'sine';
      osc.frequency.setValueAtTime(this.midiToHz(midi), t);
      sub.frequency.setValueAtTime(this.midiToHz(midi), t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(540, t);
      flt.frequency.exponentialRampToValueAtTime(200, t + dur);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.42, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(flt); sub.connect(flt); flt.connect(gain); gain.connect(this.master);
      osc.start(t); sub.start(t); osc.stop(t + dur + 0.05); sub.stop(t + dur + 0.05);

      motionBus.bassPluck = 1;
      motionBus.bassFret = Math.min(1, Math.max(0, (midi - 36) / 20));
    }

    playPianoChord(notes, t, dur = 0.85) {
      notes.forEach((m, idx) => {
        const start = t + idx * 0.016;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc1.type = 'triangle'; osc2.type = 'sine';
        osc1.frequency.setValueAtTime(this.midiToHz(m), start);
        osc2.frequency.setValueAtTime(this.midiToHz(m) * 2, start);
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(1750, start);
        flt.frequency.exponentialRampToValueAtTime(550, start + dur);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc1.connect(flt); osc2.connect(flt); flt.connect(gain);
        gain.connect(this.master); gain.connect(this.reverbSend);
        osc1.start(start); osc2.start(start);
        osc1.stop(start + dur + 0.06); osc2.stop(start + dur + 0.06);
      });

      motionBus.pianoHit = 1;
      motionBus.pianoKeys = notes.map(m => Math.abs(m - 48) % 18);
    }

    playTrumpet(midi, t, dur = 0.58) {
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const mute = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(this.midiToHz(midi), t);
      lfo.frequency.value = 5.4; lfoGain.gain.value = 3.0;
      lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
      mute.type = 'bandpass'; mute.frequency.setValueAtTime(1280, t); mute.Q.value = 2.4;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.17, t + 0.07);
      gain.gain.setValueAtTime(0.14, t + Math.max(0.08, dur - 0.12));
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(mute); mute.connect(gain);
      gain.connect(this.master); gain.connect(this.reverbSend);
      osc.start(t); lfo.start(t); osc.stop(t + dur + 0.06); lfo.stop(t + dur + 0.06);

      motionBus.trumpetBlow = 1;
      motionBus.trumpetPitch = Math.min(1, Math.max(0, (midi - 60) / 18));
    }

    playDrumHit(kind, t) {
      if (kind === 'kick') {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.frequency.setValueAtTime(112, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(0.28, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(g); g.connect(this.master);
        osc.start(t); osc.stop(t + 0.2);
        motionBus.kickHit = 1;
        return;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      if (kind === 'ride') {
        flt.type = 'highpass'; flt.frequency.value = 6400;
        g.gain.setValueAtTime(0.075, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        motionBus.rideHit = 1;
      } else if (kind === 'hihat') {
        flt.type = 'bandpass'; flt.frequency.value = 8200; flt.Q.value = 1.8;
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        motionBus.hihatHit = 1;
      } else {
        flt.type = 'bandpass'; flt.frequency.value = 2600; flt.Q.value = 1.1;
        g.gain.setValueAtTime(0.068, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        motionBus.snareHit = 1;
      }

      src.connect(flt); flt.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.25);
    }

    tick() {
      if (!this.running) return;
      const now = this.ctx.currentTime + 0.03;
      const beatSec = 60 / this.bpm;
      const barIdx = Math.floor(this.step / 4) % this.chords.length;
      const beat = this.step % 4;
      const chord = this.chords[barIdx];
      const role = this.activeRole;

      if (role === 'band' || role === 'bass') {
        this.playBass(chord.bass[beat], now, beatSec * 0.92);
        if (role === 'bass' && beat === 3 && Math.random() < 0.45) {
          setTimeout(() => { if (this.running) this.playBass(chord.bass[3] - 1, this.ctx.currentTime + 0.01, beatSec * 0.3); }, beatSec * 660);
        }
      }

      if (role === 'band' || role === 'piano') {
        if (beat === 0 || (beat === 2 && Math.random() < 0.7)) {
          this.playPianoChord(chord.piano, now, beatSec * 1.45);
        } else if (beat === 1 && Math.random() < 0.4) {
          setTimeout(() => { if (this.running) this.playPianoChord(chord.piano, this.ctx.currentTime + 0.01, beatSec * 0.55); }, beatSec * 660);
        }
        if (role === 'piano' && Math.random() < 0.65) {
          const mel = chord.scale[Math.floor(Math.random() * chord.scale.length)];
          this.playPianoChord([mel + 12], now, beatSec * 0.65);
        }
      }

      if (role === 'band' || role === 'drums') {
        this.playDrumHit('ride', now);
        if (beat === 1 || beat === 3) {
          this.playDrumHit('hihat', now);
          setTimeout(() => { if (this.running) this.playDrumHit('ride', this.ctx.currentTime + 0.01); }, beatSec * 660);
        }
        if (beat === 0) this.playDrumHit('kick', now);
        if ((beat === 2 || beat === 3) && Math.random() < (role === 'drums' ? 0.75 : 0.38)) {
          setTimeout(() => { if (this.running) this.playDrumHit('snare', this.ctx.currentTime + 0.01); }, beatSec * 330);
        }
      }

      if (role === 'band' || role === 'trumpet') {
        const density = role === 'trumpet' ? 0.76 : 0.52;
        if (Math.random() < density) {
          const note = chord.scale[Math.floor(Math.random() * chord.scale.length)];
          const dur = beatSec * (Math.random() < 0.4 ? 1.35 : 0.62);
          this.playTrumpet(note, now, dur);
        }
      }

      this.step++;
      this.timer = setTimeout(() => this.tick(), beatSec * 1000);
    }

    start(role) {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.activeRole = role;
      if (!this.running) { this.running = true; this.tick(); }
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
     5. RADIO LIVE + YOUTUBE BACKENDS
  ========================================================================== */
  const radioAudio = new Audio();
  radioAudio.crossOrigin = 'anonymous';
  radioAudio.preload = 'none';
  radioAudio.volume = prefs.volume;

  const radioCache = {};
  const radioIndex = { band: 0, piano: 0, trumpet: 0, bass: 0, drums: 0 };

  async function fetchStationsFor(role) {
    if (radioCache[role]?.length) return radioCache[role];
    const mirrors = ['https://de1.api.radio-browser.info', 'https://fr1.api.radio-browser.info'];
    const tag = MUSICIANS_META[role].tags[0];
    for (const host of mirrors) {
      try {
        const res = await fetch(`${host}/json/stations/bytag/${encodeURIComponent(tag)}?limit=16&order=clickcount&reverse=true&hidebroken=true`);
        if (!res.ok) continue;
        const rows = await res.json();
        const httpsOnly = rows
          .filter(s => s.url_resolved && s.url_resolved.startsWith('https://') && !s.url_resolved.endsWith('.m3u8'))
          .map(s => ({ name: s.name.trim(), url: s.url_resolved }));
        if (httpsOnly.length) {
          radioCache[role] = [...httpsOnly, ...MUSICIANS_META[role].fallbackStreams];
          return radioCache[role];
        }
      } catch { /* next mirror */ }
    }
    radioCache[role] = MUSICIANS_META[role].fallbackStreams;
    return radioCache[role];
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
            onReady: () => {
              ytReady = true;
              ytPlayer.setVolume(Math.round(prefs.volume * 100));
              resolve(ytPlayer);
            }
          }
        });
      };
      if (window.YT && window.YT.Player && !ytPlayer) window.onYouTubeIframeAPIReady();
    });
  }

  /* ==========================================================================
     6. ÉTAT GLOBAL DE LECTURE
  ========================================================================== */
  let currentRole = null; // 'band' | 'piano' | 'trumpet' | 'bass' | 'drums'
  let isPlaying = false;
  let activeBackend = 'none';
  let currentSourceLabel = '';
  let cameraMode = 'auto'; // 'auto' | 'wide' | 'orbit'

  function stopAllAudio() {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    studio.stop();
    if (ytPlayer && ytReady) { try { ytPlayer.pauseVideo(); } catch {} }
    activeBackend = 'none';
  }

  async function playRole(role, advanceStation = false) {
    currentRole = role;
    isPlaying = true;
    stopAllAudio();
    updateUI('Connexion au club...');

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
        currentSourceLabel = `YouTube · ${MUSICIANS_META[role].label}`;
        updateUI(currentSourceLabel);
        return;
      } catch {}
    }

    const useStudio =
      prefs.mode === 'studio' ||
      (prefs.mode === 'auto' && (role === 'trumpet' || role === 'bass' || role === 'drums'));

    if (useStudio) {
      if (advanceStation) studio.bpm = 96 + Math.floor(Math.random() * 34);
      studio.start(role);
      activeBackend = 'studio';
      currentSourceLabel = `Solo Live 3D Studio · ${MUSICIANS_META[role].label} (${studio.bpm} BPM)`;
      updateUI(currentSourceLabel);
      return;
    }

    const stations = await fetchStationsFor(role);
    if (advanceStation) radioIndex[role] = (radioIndex[role] + 1) % stations.length;

    let attempts = 0;
    const tryNext = async () => {
      if (!isPlaying || currentRole !== role) return;
      if (attempts >= Math.min(4, stations.length)) {
        studio.start(role);
        activeBackend = 'studio';
        currentSourceLabel = `Concert Live Studio · ${MUSICIANS_META[role].label}`;
        updateUI(currentSourceLabel);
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
    updateUI('En pause — clique sur le Quartet ou un musicien 3D');
  }

  function updateUI(subText) {
    section.querySelectorAll('[data-pick]').forEach(btn => {
      btn.classList.toggle('active', isPlaying && btn.dataset.pick === currentRole);
    });
    document.getElementById('stageLiveDot').classList.toggle('on', isPlaying);
    document.getElementById('stPlayPauseBtn').textContent = isPlaying ? '⏸' : '▶';
    document.getElementById('stageTrackTitle').textContent = currentRole ? MUSICIANS_META[currentRole].label : 'Nocturne Jazz Club 3D';
    document.getElementById('stageTrackSub').textContent = subText || currentSourceLabel || 'Prêt pour le concert';
    document.getElementById('stageChipText').textContent = isPlaying
      ? `En direct : ${MUSICIANS_META[currentRole].label}`
      : 'Clique sur la scène (Quartet) ou sur un musicien 3D';
    const modeLabels = { auto: 'Mode : Auto', radio: 'Mode : Radio', studio: 'Mode : Solo Studio' };
    document.getElementById('stModeBtn').textContent = modeLabels[prefs.mode] || 'Mode : Auto';
  }

  /* ==========================================================================
     7. SCÈNE 3D TEMPS RÉEL (THREE.JS) — VRAIS MUSICIENS ARTICULÉS & MARCHE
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
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090407);
    scene.fog = new THREE.FogExp2(0x0c0508, 0.052);

    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
    camera.position.set(0, 2.55, 7.6);
    const camTarget = new THREE.Vector3(0, 1.15, 0);
    const desiredCamPos = new THREE.Vector3(0, 2.55, 7.6);
    const desiredLookAt = new THREE.Vector3(0, 1.15, 0);

    function resize() {
      const w = Math.max(1, viewport.clientWidth);
      const h = Math.max(1, viewport.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(viewport);
    resize();

    /* --- TEXTURES PROCÉDURALES (PARQUET, EMBLÈME CLUB) --- */
    function makeWoodTexture() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const g = c.getContext('2d');
      g.fillStyle = '#3b1f12';
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 16; i++) {
        const y = i * 32;
        g.fillStyle = i % 2 === 0 ? '#492616' : '#351a0f';
        g.fillRect(0, y, 512, 30);
        g.fillStyle = 'rgba(0,0,0,0.35)';
        g.fillRect(0, y + 30, 512, 2);
        for (let k = 0; k < 28; k++) {
          g.fillStyle = `rgba(255,190,120,${0.02 + Math.random() * 0.04})`;
          g.fillRect(Math.random() * 512, y + Math.random() * 28, 30 + Math.random() * 90, 1.5);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(4, 3);
      return tex;
    }

    function makeBunnyEmblemTexture(bgHex, fgHex) {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      if (bgHex) {
        g.fillStyle = bgHex;
        g.fillRect(0, 0, 256, 256);
      }
      g.fillStyle = fgHex;
      g.save();
      g.translate(128, 134);
      // Oreilles stylisées
      g.beginPath(); g.ellipse(-18, -56, 13, 44, -0.22, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(16, -54, 13, 42, 0.28, 0, Math.PI * 2); g.fill();
      // Tête
      g.beginPath(); g.ellipse(4, 4, 34, 28, 0.15, 0, Math.PI * 2); g.fill();
      // Œil découpé
      g.fillStyle = bgHex || '#3d0714';
      g.beginPath(); g.arc(16, -2, 4.5, 0, Math.PI * 2); g.fill();
      // Nœud papillon
      g.fillStyle = fgHex;
      g.beginPath();
      g.moveTo(-22, 42); g.lineTo(0, 34); g.lineTo(-22, 26); g.closePath();
      g.moveTo(22, 42); g.lineTo(0, 34); g.lineTo(22, 26); g.closePath();
      g.fill();
      g.beginPath(); g.arc(0, 34, 5, 0, Math.PI * 2); g.fill();
      g.restore();
      return new THREE.CanvasTexture(c);
    }

    /* --- DÉCOR DU CLUB DE JAZZ --- */
    const stageFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.5, 0.35, 48),
      new THREE.MeshStandardMaterial({ map: makeWoodTexture(), roughness: 0.28, metalness: 0.1 })
    );
    stageFloor.position.set(0, -0.175, -0.2);
    stageFloor.receiveShadow = true;
    scene.add(stageFloor);

    // Bordure dorée en laiton de la scène
    const stageRim = new THREE.Mesh(
      new THREE.TorusGeometry(7.22, 0.035, 10, 64, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xd4a957, roughness: 0.25, metalness: 0.88 })
    );
    stageRim.rotation.x = Math.PI / 2;
    stageRim.position.set(0, 0.01, -0.2);
    scene.add(stageRim);

    // Rideaux de velours rouge bordeaux plissés en arc
    const curtainMat = new THREE.MeshStandardMaterial({ color: 0x4b0818, roughness: 0.88, metalness: 0.05 });
    const curtainGroup = new THREE.Group();
    for (let i = 0; i < 34; i++) {
      const a = Math.PI * 0.08 + (i / 33) * Math.PI * 0.84;
      const r = 6.2;
      const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, 5.4, 14), curtainMat);
      pleat.position.set(Math.cos(a) * r, 2.55, -Math.sin(a) * r + 2.3);
      pleat.receiveShadow = true;
      curtainGroup.add(pleat);
    }
    scene.add(curtainGroup);

    // Emblème discret sur le rideau droit
    const curtainLogo = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 1.15),
      new THREE.MeshBasicMaterial({ map: makeBunnyEmblemTexture(null, '#d9ba7a'), transparent: true, opacity: 0.42 })
    );
    curtainLogo.position.set(3.25, 2.75, -2.95);
    curtainLogo.rotation.y = -0.35;
    scene.add(curtainLogo);

    // Table bistro marbre + martini + lampe laiton (premier plan droite)
    const tableGroup = new THREE.Group();
    tableGroup.position.set(4.15, 0, 2.65);
    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.05, 28),
      new THREE.MeshStandardMaterial({ color: 0x161214, roughness: 0.16, metalness: 0.2 })
    );
    tableTop.position.y = 0.86;
    const tableStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.06, 0.86, 12),
      new THREE.MeshStandardMaterial({ color: 0xc9a461, roughness: 0.3, metalness: 0.85 })
    );
    tableStem.position.y = 0.43;
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.34, 16), tableStem.material);
    lampBase.position.set(0.22, 1.05, -0.08);
    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.19, 0.17, 20, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xd8b162, roughness: 0.25, metalness: 0.85, side: THREE.DoubleSide })
    );
    lampShade.position.set(0.22, 1.24, -0.08);
    const lampGlow = new THREE.PointLight(0xffb454, 2.4, 4.5);
    lampGlow.position.set(0.22, 1.15, -0.08);
    // Verre à martini rouge
    const martiniCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.09, 0.11, 16),
      new THREE.MeshStandardMaterial({ color: 0xa81832, roughness: 0.1, metalness: 0.15, transparent: true, opacity: 0.85 })
    );
    martiniCone.rotation.x = Math.PI;
    martiniCone.position.set(-0.2, 1.04, 0.1);
    const martiniStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.14, 8),
      new THREE.MeshStandardMaterial({ color: 0xe6e0d8, roughness: 0.1, transparent: true, opacity: 0.7 })
    );
    martiniStem.position.set(-0.2, 0.94, 0.1);
    tableGroup.add(tableTop, tableStem, lampBase, lampShade, lampGlow, martiniCone, martiniStem);
    scene.add(tableGroup);

    /* --- LUMIÈRES & FAISCEAUX VOLUMÉTRIQUES --- */
    scene.add(new THREE.AmbientLight(0x3a2026, 0.95));
    const warmFill = new THREE.PointLight(0xd6894a, 1.6, 16);
    warmFill.position.set(0, 3.6, 4.2);
    scene.add(warmFill);

    const spotLights = {};
    const spotBeams = {};
    const spotCoords = {
      piano: [-2.85, 0.1],
      trumpet: [-0.25, 1.15],
      bass: [1.7, 0.35],
      drums: [3.35, -0.75]
    };

    for (const [id, [sx, sz]] of Object.entries(spotCoords)) {
      const light = new THREE.SpotLight(0xffcb7d, 16, 15, Math.PI / 5.5, 0.65, 1.3);
      light.position.set(sx, 5.4, sz + 0.6);
      light.target.position.set(sx, 0.6, sz);
      light.castShadow = true;
      light.shadow.mapSize.set(512, 512);
      scene.add(light, light.target);
      spotLights[id] = light;

      const beamGeo = new THREE.ConeGeometry(1.55, 5.5, 24, 1, true);
      beamGeo.translate(0, -2.75, 0);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xffc978,
        transparent: true,
        opacity: 0.065,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.copy(light.position);
      scene.add(beam);
      spotBeams[id] = beam;
    }

    /* --- PARTICULES DE FUMÉE & POUSSIÈRE DORÉE --- */
    const smokeCount = 120;
    const smokeGeo = new THREE.BufferGeometry();
    const smokePos = new Float32Array(smokeCount * 3);
    for (let i = 0; i < smokeCount; i++) {
      smokePos[i * 3] = (Math.random() - 0.5) * 10;
      smokePos[i * 3 + 1] = Math.random() * 4.2;
      smokePos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
    const smokePoints = new THREE.Points(
      smokeGeo,
      new THREE.PointsMaterial({ color: 0xe8c78d, size: 0.055, transparent: true, opacity: 0.35, depthWrite: false })
    );
    scene.add(smokePoints);

    /* --- FABRIQUE DE MUSICIEN NOIR ARTICULÉ EN 3D --- */
    const matShoe = new THREE.MeshStandardMaterial({ color: 0x0b090b, roughness: 0.18, metalness: 0.3 });
    const matShirt = new THREE.MeshStandardMaterial({ color: 0xf2ece1, roughness: 0.7 });
    const matTie = new THREE.MeshStandardMaterial({ color: 0x160a0e, roughness: 0.55 });
    const matHair = new THREE.MeshStandardMaterial({ color: 0x110c0a, roughness: 0.92 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xe6b95c, roughness: 0.2, metalness: 0.92 });

    function tagGroup(group, musicianId) {
      group.traverse(obj => {
        if (obj.isMesh) {
          obj.userData.musicianId = musicianId;
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    }

    function createMusicianRig({ id, skinHex, suitHex, hasFedora = false, hasGlasses = false }) {
      const matSkin = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.52, metalness: 0.06 });
      const matSuit = new THREE.MeshStandardMaterial({ color: suitHex, roughness: 0.72, metalness: 0.08 });

      const root = new THREE.Group();
      const hips = new THREE.Group();
      hips.position.y = 0.88;
      root.add(hips);

      // Bassin
      const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.2), matSuit);
      hips.add(pelvis);

      // Jambes articulées (hanche -> genou -> chaussure)
      function makeLeg(side) {
        const hipJoint = new THREE.Group();
        hipJoint.position.set(side * 0.1, -0.05, 0);
        const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.3, 6, 12), matSuit);
        thigh.position.y = -0.2;
        hipJoint.add(thigh);

        const kneeJoint = new THREE.Group();
        kneeJoint.position.y = -0.4;
        hipJoint.add(kneeJoint);

        const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.3, 6, 12), matSuit);
        calf.position.y = -0.19;
        kneeJoint.add(calf);

        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.075, 0.22), matShoe);
        shoe.position.set(0, -0.39, 0.055);
        kneeJoint.add(shoe);

        hips.add(hipJoint);
        return { hipJoint, kneeJoint };
      }

      const leftLeg = makeLeg(-1);
      const rightLeg = makeLeg(1);

      // Torse + veste croisée + chemise + cravate
      const torso = new THREE.Group();
      torso.position.y = 0.06;
      hips.add(torso);

      const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.175, 0.56, 14), matSuit);
      jacket.position.y = 0.28;
      jacket.scale.set(1.06, 1, 0.68);
      torso.add(jacket);

      const shirtV = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.02), matShirt);
      shirtV.position.set(0, 0.43, 0.13);
      torso.add(shirtV);

      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.26, 0.025), matTie);
      tie.position.set(0, 0.39, 0.14);
      torso.add(tie);

      const pocketSq = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.015), matShirt);
      pocketSq.position.set(0.1, 0.42, 0.135);
      torso.add(pocketSq);

      // Tête + cou + cheveux + accessoires
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.58, 0);
      torso.add(headGroup);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.1, 10), matSkin);
      neck.position.y = 0.04;
      headGroup.add(neck);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 16), matSkin);
      head.scale.set(0.92, 1.08, 0.96);
      head.position.y = 0.18;
      headGroup.add(head);

      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.129, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), matHair);
      hair.scale.set(0.94, 1.05, 0.98);
      hair.position.set(0, 0.195, -0.012);
      headGroup.add(hair);

      if (hasFedora) {
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.018, 22), matSuit);
        brim.position.set(0, 0.265, 0.01);
        brim.rotation.x = -0.08;
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.128, 0.12, 18), matSuit);
        crown.position.set(0, 0.325, -0.005);
        const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.126, 0.129, 0.025, 18), matTie);
        ribbon.position.set(0, 0.28, -0.005);
        headGroup.add(brim, crown, ribbon);
      }

      if (hasGlasses) {
        const gMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.7, roughness: 0.2 });
        const rimL = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.005, 6, 14), gMat);
        const rimR = rimL.clone();
        rimL.position.set(-0.042, 0.185, 0.118);
        rimR.position.set(0.042, 0.185, 0.118);
        headGroup.add(rimL, rimR);
      }

      // Bras articulés (épaule -> coude -> main)
      function makeArm(side) {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.23, 0.5, 0);
        const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 6, 10), matSuit);
        upper.position.y = -0.14;
        shoulder.add(upper);

        const elbow = new THREE.Group();
        elbow.position.y = -0.28;
        shoulder.add(elbow);

        const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.2, 6, 10), matSuit);
        fore.position.y = -0.12;
        elbow.add(fore);

        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 10), matShirt);
        cuff.position.y = -0.23;
        elbow.add(cuff);

        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), matSkin);
        hand.position.y = -0.27;
        elbow.add(hand);

        torso.add(shoulder);
        return { shoulder, elbow, hand };
      }

      const leftArm = makeArm(-1);
      const rightArm = makeArm(1);

      tagGroup(root, id);
      return { root, hips, torso, headGroup, leftLeg, rightLeg, leftArm, rightArm };
    }

    /* --- 1. PIANISTE + PIANO À QUEUE 3D AUX TOUCHES ANIMÉES --- */
    const pianoRig = createMusicianRig({ id: 'piano', skinHex: 0x4c2c1b, suitHex: 0x1b1719, hasGlasses: true });
    pianoRig.root.position.set(-3.55, 0, 0.15);
    pianoRig.root.rotation.y = Math.PI / 2;
    // Posture assise
    pianoRig.hips.position.y = 0.58;
    pianoRig.leftLeg.hipJoint.rotation.x = -1.45;
    pianoRig.leftLeg.kneeJoint.rotation.x = 1.48;
    pianoRig.rightLeg.hipJoint.rotation.x = -1.42;
    pianoRig.rightLeg.kneeJoint.rotation.x = 1.42;
    scene.add(pianoRig.root);

    const pianoGroup = new THREE.Group();
    pianoGroup.position.set(-2.45, 0, 0.15);
    const pianoGloss = new THREE.MeshStandardMaterial({ color: 0x09080a, roughness: 0.1, metalness: 0.35 });
    const pianoBody = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.34, 1.45), pianoGloss);
    pianoBody.position.set(0.18, 0.86, 0);
    const pianoTail = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.34, 24), pianoGloss);
    pianoTail.position.set(0.85, 0.86, -0.05);
    const pianoLid = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.04, 1.42), pianoGloss);
    pianoLid.position.set(0.24, 1.38, -0.18);
    pianoLid.rotation.x = -0.48;
    const lidStick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.68, 8), matBrass);
    lidStick.position.set(0.6, 1.32, 0.36);
    lidStick.rotation.x = 0.25;
    [[-0.36, -0.58], [-0.36, 0.58], [1.15, -0.1]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.032, 0.72, 10), pianoGloss);
      leg.position.set(lx, 0.36, lz);
      pianoGroup.add(leg);
    });
    // Tabouret
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.72), pianoGloss);
    bench.position.set(-1.12, 0.5, 0);
    [[-0.18, -0.3], [-0.18, 0.3], [0.18, -0.3], [0.18, 0.3]].forEach(([bx, bz]) => {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), pianoGloss);
      bl.position.set(-1.12 + bx, 0.25, bz);
      pianoGroup.add(bl);
    });
    // Clavier 3D interactif (18 touches blanches + touches noires)
    const pianoKeyMeshes = [];
    const keyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.3 });
    const keyBlackMat = new THREE.MeshStandardMaterial({ color: 0x121012, roughness: 0.2 });
    for (let k = 0; k < 18; k++) {
      const km = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.058), keyWhiteMat);
      km.position.set(-0.56, 0.76, -0.56 + k * 0.065);
      pianoGroup.add(km);
      pianoKeyMeshes.push(km);
      if (k % 7 !== 2 && k % 7 !== 6 && k < 17) {
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.045, 0.036), keyBlackMat);
        bk.position.set(-0.52, 0.78, -0.528 + k * 0.065);
        pianoGroup.add(bk);
      }
    }
    pianoGroup.add(pianoBody, pianoTail, pianoLid, lidStick, bench);
    tagGroup(pianoGroup, 'piano');
    scene.add(pianoGroup);

    /* --- 2. TROMPETTISTE + TROMPETTE EN LAITON (MARCHE SUR SCÈNE) --- */
    const trumpetRig = createMusicianRig({ id: 'trumpet', skinHex: 0x3b2013, suitHex: 0x201919, hasFedora: true });
    trumpetRig.root.position.set(-0.25, 0, 1.15);
    scene.add(trumpetRig.root);

    const trumpetInst = new THREE.Group();
    const tTube = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.44, 12), matBrass);
    tTube.rotation.x = Math.PI / 2;
    tTube.position.z = 0.22;
    const tBell = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.16, 18, 1, true), matBrass);
    tBell.rotation.x = -Math.PI / 2;
    tBell.position.z = 0.46;
    const tValves = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.09), matBrass);
    tValves.position.set(0, -0.02, 0.22);
    trumpetInst.add(tTube, tBell, tValves);
    trumpetInst.position.set(0, 0.135, 0.13);
    tagGroup(trumpetInst, 'trumpet');
    trumpetRig.headGroup.add(trumpetInst);

    /* --- 3. CONTREBASSISTE + CONTREBASSE 3D (CORDES VIBRANTES) --- */
    const bassRig = createMusicianRig({ id: 'bass', skinHex: 0x56321e, suitHex: 0x262120 });
    bassRig.root.position.set(1.72, 0, 0.35);
    bassRig.root.rotation.y = -0.28;
    scene.add(bassRig.root);

    const doubleBass = new THREE.Group();
    const woodAmber = new THREE.MeshStandardMaterial({ color: 0x8a3d14, roughness: 0.28, metalness: 0.14 });
    const ebony = new THREE.MeshStandardMaterial({ color: 0x140d0a, roughness: 0.55 });
    const lowerBout = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), woodAmber);
    lowerBout.scale.set(1.0, 1.15, 0.44);
    lowerBout.position.y = 0.62;
    const upperBout = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), woodAmber);
    upperBout.scale.set(0.98, 1.05, 0.44);
    upperBout.position.y = 1.02;
    const neckBass = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.88, 0.04), ebony);
    neckBass.position.set(0, 1.48, 0.09);
    const scrollBass = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), woodAmber);
    scrollBass.position.set(0, 1.94, 0.08);
    const endPin = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.34, 8), matBrass);
    endPin.position.y = 0.17;
    const bassStrings = [];
    for (let s = 0; s < 4; s++) {
      const str = new THREE.Mesh(
        new THREE.CylinderGeometry(0.003, 0.003, 1.25, 6),
        new THREE.MeshBasicMaterial({ color: 0xecd2a0 })
      );
      str.position.set(-0.024 + s * 0.016, 1.22, 0.14);
      doubleBass.add(str);
      bassStrings.push(str);
    }
    doubleBass.add(lowerBout, upperBout, neckBass, scrollBass, endPin);
    doubleBass.position.set(-0.26, 0, 0.28);
    doubleBass.rotation.set(-0.14, 0.32, -0.1);
    tagGroup(doubleBass, 'bass');
    bassRig.root.add(doubleBass);

    /* --- 4. BATTEUR + BATTERIE JAZZ 3D + BAGUETTES & CYMBALES --- */
    const drumStage = new THREE.Group();
    drumStage.position.set(3.35, 0, -0.75);
    drumStage.rotation.y = -0.4;
    scene.add(drumStage);

    const riser = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.44, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x26140d, roughness: 0.45 })
    );
    riser.position.y = 0.07;
    drumStage.add(riser);

    const drumRig = createMusicianRig({ id: 'drums', skinHex: 0x472818, suitHex: 0x1d191c });
    drumRig.root.position.set(0, 0.14, -0.45);
    drumRig.hips.position.y = 0.56;
    drumRig.leftLeg.hipJoint.rotation.x = -1.35;
    drumRig.leftLeg.kneeJoint.rotation.x = 1.38;
    drumRig.rightLeg.hipJoint.rotation.x = -1.35;
    drumRig.rightLeg.kneeJoint.rotation.x = 1.38;
    drumStage.add(drumRig.root);

    // Baguettes dans les mains du batteur
    const stickMat = new THREE.MeshStandardMaterial({ color: 0xe3c28d, roughness: 0.5 });
    const stickL = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.38, 6), stickMat);
    stickL.rotation.x = Math.PI / 2; stickL.position.set(0, -0.28, 0.16);
    drumRig.leftArm.elbow.add(stickL);
    const stickR = stickL.clone();
    drumRig.rightArm.elbow.add(stickR);

    // Grosse caisse avec logo club + caisse claire + toms + cymbales articulées
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd6d1c9, roughness: 0.2, metalness: 0.9 });
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x7a172c, roughness: 0.3, metalness: 0.35 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d8, roughness: 0.7 });

    const kickDrum = new THREE.Group();
    kickDrum.position.set(0, 0.54, 0.34);
    const kickCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.46, 26), shellMat);
    kickCyl.rotation.x = Math.PI / 2;
    const kickFront = new THREE.Mesh(
      new THREE.CircleGeometry(0.37, 26),
      new THREE.MeshStandardMaterial({ map: makeBunnyEmblemTexture('#110d10', '#f0e4ce'), roughness: 0.45 })
    );
    kickFront.position.z = 0.235;
    kickDrum.add(kickCyl, kickFront);
    drumStage.add(kickDrum);

    const snare = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.13, 18), chromeMat);
    snare.position.set(-0.28, 0.72, -0.02);
    const snareTop = new THREE.Mesh(new THREE.CircleGeometry(0.18, 18), headMat);
    snareTop.rotation.x = -Math.PI / 2; snareTop.position.set(-0.28, 0.79, -0.02);
    const floorTom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 18), shellMat);
    floorTom.position.set(0.38, 0.56, 0.02);
    const rackTom = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 16), shellMat);
    rackTom.position.set(-0.1, 0.96, 0.24);
    rackTom.rotation.x = 0.35;
    drumStage.add(snare, snareTop, floorTom, rackTom);

    function makeCymbal(x, y, z, radius) {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, y - 0.14, 8), chromeMat);
      stand.position.set(x, (y + 0.14) / 2, z);
      drumStage.add(stand);
      const pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.03, 0.012, 24), matBrass);
      pivot.add(disc);
      drumStage.add(pivot);
      return pivot;
    }

    const hiHat = makeCymbal(-0.56, 1.02, 0.08, 0.18);
    const rideCymbal = makeCymbal(0.54, 1.18, 0.22, 0.27);
    const crashCymbal = makeCymbal(-0.42, 1.34, 0.34, 0.23);
    tagGroup(drumStage, 'drums');

    /* --- RAYCASTING (HOVER & CLIC DIRECT SUR CHAQUE MUSICIEN 3D) --- */
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredId = null;

    function pickMusicianAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      for (const h of hits) {
        if (h.object.userData && h.object.userData.musicianId) {
          return h.object.userData.musicianId;
        }
      }
      return null;
    }

    viewport.addEventListener('pointermove', e => {
      if (e.target.closest('.stage-chip')) {
        hoverTip.classList.remove('visible');
        return;
      }
      const hit = pickMusicianAt(e.clientX, e.clientY);
      hoveredId = hit;
      if (hit) {
        hoverTip.textContent = `Cliquer pour écouter : ${MUSICIANS_META[hit].label}`;
        hoverTip.classList.add('visible');
      } else {
        hoverTip.classList.remove('visible');
      }
    });

    viewport.addEventListener('pointerleave', () => {
      hoveredId = null;
      hoverTip.classList.remove('visible');
    });

    viewport.addEventListener('click', e => {
      if (e.target.closest('.stage-chip')) return;
      const hit = pickMusicianAt(e.clientX, e.clientY);
      const targetRole = hit || 'band';
      if (isPlaying && currentRole === targetRole) pauseStage();
      else playRole(targetRole);
    });

    /* --- ÉTAT DE DÉPLACEMENT & MARCHE SUR SCÈNE --- */
    const walker = {
      trumpetX: -0.25,
      trumpetZ: 1.15,
      trumpetTargetX: -0.25,
      trumpetTargetZ: 1.15,
      trumpetWalkPhase: 0,
      trumpetRetargetAt: 0,
      bassZ: 0.35,
      bassWalkPhase: 0
    };

    const eqBars = Array.from(document.querySelectorAll('#stageEq span'));
    const clock = new THREE.Clock();
    let radioBeatClock = 0;

    updateUI('Prêt — clique sur la scène (Quartet) ou sur un musicien 3D');

    /* --- BOUCLE D'ANIMATION 60 FPS --- */
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;

      // 1. Si Radio / YouTube tourne, on pilote un rythme swing vivant sur motionBus
      if (isPlaying && activeBackend !== 'studio') {
        const prevBeat = Math.floor(radioBeatClock);
        radioBeatClock += dt * 1.92; // ~115 BPM swing
        const curBeat = Math.floor(radioBeatClock);
        if (curBeat !== prevBeat) {
          const b = curBeat % 4;
          motionBus.bassPluck = 1;
          motionBus.bassFret = 0.25 + 0.55 * Math.abs(Math.sin(curBeat * 0.7));
          motionBus.rideHit = 1;
          if (b === 0) motionBus.kickHit = 1;
          if (b === 1 || b === 3) motionBus.hihatHit = 1;
          if (b === 2 || (b === 3 && Math.random() < 0.5)) motionBus.snareHit = 1;
          if (b === 0 || b === 2 || Math.random() < 0.45) {
            motionBus.pianoHit = 1;
            motionBus.pianoKeys = [Math.floor(Math.random() * 6) + 2, Math.floor(Math.random() * 6) + 7, Math.floor(Math.random() * 5) + 12];
          }
          if (Math.random() < 0.68) {
            motionBus.trumpetBlow = 1;
            motionBus.trumpetPitch = 0.2 + Math.random() * 0.75;
          }
        }
        motionBus.energy = 0.55 + 0.35 * Math.abs(Math.sin(t * 5.8));
      } else if (isPlaying && activeBackend === 'studio') {
        motionBus.energy = Math.max(0.32, studio.getLevel() * 2.2);
      } else {
        motionBus.energy *= 0.9;
      }

      // Décroissance fluide des impulsions
      const decay = Math.exp(-dt * 7.5);
      motionBus.pianoHit *= decay;
      motionBus.bassPluck *= decay;
      motionBus.kickHit *= decay;
      motionBus.snareHit *= decay;
      motionBus.rideHit *= decay;
      motionBus.hihatHit *= decay;
      motionBus.trumpetBlow *= Math.exp(-dt * 2.8);

      // Égaliseur UI
      eqBars.forEach((bar, i) => {
        const hPx = isPlaying ? 4 + Math.round((0.35 + 0.65 * Math.abs(Math.sin(t * 8.5 + i * 1.1))) * motionBus.energy * 16) : 3;
        bar.style.height = `${Math.min(20, hPx)}px`;
      });

      const isActive = id => isPlaying && (currentRole === 'band' || currentRole === id);

      /* --- SPOTLIGHTS DYNAMIQUES --- */
      for (const id of ['piano', 'trumpet', 'bass', 'drums']) {
        const active = isActive(id);
        const hovered = hoveredId === id;
        const targetIntensity = active ? (currentRole === id ? 28 : 17) : hovered ? 12 : (isPlaying ? 2.5 : 8.5);
        spotLights[id].intensity += (targetIntensity - spotLights[id].intensity) * dt * 5;
        const targetOpacity = active ? (currentRole === id ? 0.13 : 0.075) : hovered ? 0.06 : 0.02;
        spotBeams[id].material.opacity += (targetOpacity - spotBeams[id].material.opacity) * dt * 5;
      }

      // Le projecteur du trompettiste le suit pendant qu'il marche !
      spotLights.trumpet.target.position.x = trumpetRig.root.position.x;
      spotLights.trumpet.target.position.z = trumpetRig.root.position.z;
      spotBeams.trumpet.position.x = trumpetRig.root.position.x;
      spotBeams.trumpet.position.z = trumpetRig.root.position.z + 0.3;

      /* --- 1. ANIMATION PIANISTE + TOUCHES 3D --- */
      const pianoOn = isActive('piano');
      const pGroove = pianoOn ? Math.sin(t * 4.4) : Math.sin(t * 1.1) * 0.15;
      pianoRig.torso.rotation.x = 0.22 + (pianoOn ? 0.14 + Math.sin(t * 2.2) * 0.08 + motionBus.pianoHit * 0.08 : 0);
      pianoRig.torso.rotation.z = pGroove * (pianoOn ? 0.11 : 0.02);
      pianoRig.headGroup.rotation.x = 0.22 + (pianoOn ? Math.sin(t * 4.4) * 0.14 : 0);
      pianoRig.headGroup.rotation.y = pianoOn ? Math.sin(t * 1.7) * 0.24 : 0;
      pianoRig.leftArm.shoulder.rotation.set(-0.92 + (pianoOn ? Math.sin(t * 7.2) * 0.14 : 0), 0, -0.18 + (pianoOn ? Math.sin(t * 2.6) * 0.18 : 0));
      pianoRig.leftArm.elbow.rotation.set(-0.68 - motionBus.pianoHit * 0.25, 0, 0);
      pianoRig.rightArm.shoulder.rotation.set(-0.92 + (pianoOn ? Math.cos(t * 8.4) * 0.16 : 0), 0, 0.18 + (pianoOn ? Math.cos(t * 3.1) * 0.2 : 0));
      pianoRig.rightArm.elbow.rotation.set(-0.68 - motionBus.pianoHit * 0.28, 0, 0);
      // Pied droit sur la pédale
      pianoRig.rightLeg.kneeJoint.rotation.x = 1.42 + (pianoOn ? Math.sin(t * 3.8) * 0.12 : 0);
      // Enfoncement physique des touches du piano
      pianoKeyMeshes.forEach((km, idx) => {
        const pressed = pianoOn && motionBus.pianoHit > 0.18 && motionBus.pianoKeys.includes(idx);
        const targetY = pressed ? 0.742 : 0.76;
        km.position.y += (targetY - km.position.y) * Math.min(1, dt * 22);
      });

      /* --- 2. ANIMATION TROMPETTISTE (MARCHE RÉELLE + JEU) --- */
      const trOn = isActive('trumpet');
      if (trOn && t > walker.trumpetRetargetAt) {
        walker.trumpetRetargetAt = t + 2.8 + Math.random() * 2.6;
        if (currentRole === 'trumpet') {
          // Solo : avance devant et arpente le centre de la scène
          walker.trumpetTargetX = -0.85 + Math.random() * 1.5;
          walker.trumpetTargetZ = 1.25 + Math.random() * 0.85;
        } else {
          // Quartet : croisière cool autour de sa marque
          walker.trumpetTargetX = -1.05 + Math.random() * 1.65;
          walker.trumpetTargetZ = 0.7 + Math.random() * 0.8;
        }
      } else if (!trOn) {
        walker.trumpetTargetX = -0.25;
        walker.trumpetTargetZ = 1.15;
      }

      const dxT = walker.trumpetTargetX - walker.trumpetX;
      const dzT = walker.trumpetTargetZ - walker.trumpetZ;
      const distT = Math.hypot(dxT, dzT);
      const isWalkingT = distT > 0.04;

      if (isWalkingT) {
        const speed = trOn ? 0.62 : 0.45;
        const step = Math.min(distT, speed * dt);
        walker.trumpetX += (dxT / distT) * step;
        walker.trumpetZ += (dzT / distT) * step;
        walker.trumpetWalkPhase += dt * 5.6;
        const moveYaw = Math.atan2(dxT, dzT) * 0.35;
        trumpetRig.root.rotation.y += (moveYaw - trumpetRig.root.rotation.y) * dt * 3;
      } else {
        const idleYaw = trOn ? Math.sin(t * 0.85) * 0.32 : 0.06;
        trumpetRig.root.rotation.y += (idleYaw - trumpetRig.root.rotation.y) * dt * 2.5;
      }

      trumpetRig.root.position.set(walker.trumpetX, 0, walker.trumpetZ);

      // Cycle de marche (cuisses, genoux, balancement de hanches)
      if (isWalkingT) {
        const s = Math.sin(walker.trumpetWalkPhase);
        trumpetRig.leftLeg.hipJoint.rotation.x = s * 0.36;
        trumpetRig.leftLeg.kneeJoint.rotation.x = Math.max(0, -s) * 0.46;
        trumpetRig.rightLeg.hipJoint.rotation.x = -s * 0.36;
        trumpetRig.rightLeg.kneeJoint.rotation.x = Math.max(0, s) * 0.46;
        trumpetRig.hips.position.y = 0.88 + Math.abs(Math.cos(walker.trumpetWalkPhase)) * 0.032;
      } else {
        const bounce = trOn ? Math.abs(Math.sin(t * 3.8)) * 0.025 : 0;
        trumpetRig.hips.position.y = 0.88 - bounce;
        trumpetRig.leftLeg.hipJoint.rotation.x *= 0.88;
        trumpetRig.rightLeg.hipJoint.rotation.x *= 0.88;
        trumpetRig.leftLeg.kneeJoint.rotation.x = bounce * 4.5;
        trumpetRig.rightLeg.kneeJoint.rotation.x = bounce * 4.5;
      }

      // Posture de jeu trompette (lève le pavillon sur les notes aiguës)
      const blow = trOn ? (0.35 + motionBus.trumpetBlow * 0.65) : 0;
      trumpetRig.torso.rotation.x = trOn ? -0.06 - motionBus.trumpetPitch * 0.14 * blow : 0.02;
      trumpetRig.torso.rotation.z = trOn ? Math.sin(t * 2.1) * 0.09 : 0;
      trumpetRig.headGroup.rotation.x = trOn ? -0.05 - motionBus.trumpetPitch * 0.22 * blow : 0.05;
      trumpetRig.leftArm.shoulder.rotation.set(trOn ? -1.42 : -0.35, 0, trOn ? 0.38 : -0.08);
      trumpetRig.leftArm.elbow.rotation.set(trOn ? -1.18 : -0.35, 0, 0);
      trumpetRig.rightArm.shoulder.rotation.set(trOn ? -1.38 + Math.sin(t * 14) * 0.04 * blow : -0.35, 0, trOn ? -0.36 : 0.08);
      trumpetRig.rightArm.elbow.rotation.set(trOn ? -1.16 : -0.35, 0, 0);
      trumpetInst.visible = true;
      trumpetInst.position.set(0, trOn ? 0.135 : -0.04, trOn ? 0.14 : 0.19);
      trumpetInst.rotation.x = trOn ? -0.06 - motionBus.trumpetPitch * 0.18 : 0.72;

      /* --- 3. ANIMATION CONTREBASSISTE (PAS EN SOLO + PINCE DES CORDES) --- */
      const bassOn = isActive('bass');
      const targetBassZ = (currentRole === 'bass' && isPlaying) ? 0.92 : 0.35;
      const dzB = targetBassZ - walker.bassZ;
      if (Math.abs(dzB) > 0.02) {
        walker.bassZ += Math.sign(dzB) * Math.min(Math.abs(dzB), 0.55 * dt);
        walker.bassWalkPhase += dt * 5.2;
        const sb = Math.sin(walker.bassWalkPhase);
        bassRig.leftLeg.hipJoint.rotation.x = sb * 0.28;
        bassRig.rightLeg.hipJoint.rotation.x = -sb * 0.28;
        bassRig.hips.position.y = 0.88 + Math.abs(Math.cos(walker.bassWalkPhase)) * 0.024;
      } else {
        bassRig.leftLeg.hipJoint.rotation.x *= 0.88;
        bassRig.rightLeg.hipJoint.rotation.x *= 0.88;
        bassRig.hips.position.y = 0.88 - (bassOn ? motionBus.bassPluck * 0.03 : 0);
      }
      bassRig.root.position.z = walker.bassZ;

      bassRig.torso.rotation.z = bassOn ? 0.08 + Math.sin(t * 2.9) * 0.09 : 0.04;
      bassRig.headGroup.rotation.x = bassOn ? 0.14 + motionBus.bassPluck * 0.12 : 0.08;
      // Main gauche glisse sur le manche selon la note
      bassRig.leftArm.shoulder.rotation.set(bassOn ? -1.45 - motionBus.bassFret * 0.28 : -0.8, 0, -0.25);
      bassRig.leftArm.elbow.rotation.set(bassOn ? -0.95 + motionBus.bassFret * 0.25 : -0.6, 0, 0);
      // Main droite pince les cordes
      bassRig.rightArm.shoulder.rotation.set(bassOn ? -0.78 - motionBus.bassPluck * 0.2 : -0.45, 0, -0.32);
      bassRig.rightArm.elbow.rotation.set(bassOn ? -0.85 + motionBus.bassPluck * 0.32 : -0.5, 0, 0);
      bassStrings.forEach((s, idx) => {
        s.position.x = (-0.024 + idx * 0.016) + (bassOn ? Math.sin(t * 58 + idx) * 0.008 * motionBus.bassPluck : 0);
      });

      /* --- 4. ANIMATION BATTEUR (BAGUETTES, CYMBALES, GROSSE CAISSE) --- */
      const drumOn = isActive('drums');
      drumRig.torso.rotation.x = 0.14 + (drumOn ? motionBus.kickHit * 0.08 + Math.sin(t * 4.2) * 0.04 : 0);
      drumRig.headGroup.rotation.x = drumOn ? 0.14 + Math.sin(t * 5.8) * 0.12 : 0.08;
      drumRig.headGroup.rotation.y = drumOn ? Math.sin(t * 2.1) * 0.22 : 0;
      // Bras droit sur cymbale ride
      drumRig.rightArm.shoulder.rotation.set(-0.78 - (drumOn ? motionBus.rideHit * 0.34 : 0), 0, 0.38);
      drumRig.rightArm.elbow.rotation.set(-0.72 + (drumOn ? motionBus.rideHit * 0.42 : 0), 0, 0);
      // Bras gauche sur caisse claire
      drumRig.leftArm.shoulder.rotation.set(-0.75 - (drumOn ? motionBus.snareHit * 0.38 : 0), 0, -0.24);
      drumRig.leftArm.elbow.rotation.set(-0.82 + (drumOn ? motionBus.snareHit * 0.48 : 0), 0, 0);
      // Pieds sur grosse caisse et charleston
      drumRig.rightLeg.kneeJoint.rotation.x = 1.38 + (drumOn ? motionBus.kickHit * 0.2 : 0);
      drumRig.leftLeg.kneeJoint.rotation.x = 1.38 + (drumOn ? motionBus.hihatHit * 0.16 : 0);
      // Réaction physique des fûts et cymbales
      const kickScale = 1 + (drumOn ? motionBus.kickHit * 0.055 : 0);
      kickDrum.scale.set(kickScale, kickScale, 1);
      rideCymbal.rotation.x = drumOn ? Math.sin(t * 18) * 0.14 * motionBus.rideHit : 0;
      rideCymbal.rotation.z = drumOn ? Math.cos(t * 15) * 0.09 * motionBus.rideHit : 0;
      hiHat.position.y = 1.02 + (drumOn ? motionBus.hihatHit * 0.03 : 0);
      crashCymbal.rotation.x = drumOn ? Math.sin(t * 12) * 0.08 * motionBus.kickHit : 0;

      /* --- FUMÉE LENTE DU CLUB --- */
      const posAttr = smokeGeo.attributes.position;
      for (let i = 0; i < smokeCount; i++) {
        let y = posAttr.getY(i) + dt * (0.14 + motionBus.energy * 0.12);
        let x = posAttr.getX(i) + Math.sin(t * 0.6 + i) * dt * 0.08;
        if (y > 4.4) y = 0.2;
        posAttr.setXYZ(i, x, y, posAttr.getZ(i));
      }
      posAttr.needsUpdate = true;

      /* --- CAMÉRA CINÉMATIQUE (ZOOM SOLISTE OU TRAVELLING QUARTET) --- */
      if (cameraMode === 'wide' || !isPlaying || currentRole === 'band') {
        const swayX = Math.sin(t * 0.28) * (cameraMode === 'orbit' ? 2.4 : 0.75);
        const swayY = 2.42 + Math.sin(t * 0.42) * 0.14;
        desiredCamPos.set(swayX, swayY, cameraMode === 'orbit' ? 6.8 : 7.55);
        desiredLookAt.set(0.15, 1.15, 0.05);
      } else if (currentRole === 'piano') {
        desiredCamPos.set(-1.35 + Math.sin(t * 0.5) * 0.35, 2.05, 3.35);
        desiredLookAt.set(-2.95, 1.05, 0.15);
      } else if (currentRole === 'trumpet') {
        desiredCamPos.set(walker.trumpetX + Math.sin(t * 0.55) * 0.65, 1.85, walker.trumpetZ + 3.05);
        desiredLookAt.set(walker.trumpetX, 1.38, walker.trumpetZ);
      } else if (currentRole === 'bass') {
        desiredCamPos.set(1.25 + Math.sin(t * 0.5) * 0.4, 1.85, walker.bassZ + 3.15);
        desiredLookAt.set(1.65, 1.18, walker.bassZ);
      } else if (currentRole === 'drums') {
        desiredCamPos.set(1.95 + Math.sin(t * 0.45) * 0.45, 2.15, 2.15);
        desiredLookAt.set(3.35, 1.05, -0.75);
      }

      camera.position.lerp(desiredCamPos, Math.min(1, dt * 2.8));
      camTarget.lerp(desiredLookAt, Math.min(1, dt * 3.2));
      camera.lookAt(camTarget);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ==========================================================================
     8. CONTRÔLES UI
  ========================================================================== */
  document.getElementById('stageBandChip').addEventListener('click', () => {
    if (isPlaying && currentRole === 'band') pauseStage();
    else playRole('band');
  });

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
  });

  init3DConcert().catch(err => {
    document.getElementById('stageTrackSub').textContent = `Erreur chargement 3D : ${err.message}`;
  });
})();
