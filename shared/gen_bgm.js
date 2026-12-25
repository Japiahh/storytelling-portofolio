// =========================================================================
// SHARED PROCEDURAL GENERATIVE BGM ENGINE (100% Web Audio API · Creative Coding)
// Zero external copyrighted samples · Zero AI-generated audio
//   - Warm Stereo Algorithmic Hall Convolution Reverb (lowpass-damped, zero metallic ring)
//   - Multi-harmonic Felt Rhodes / Electric Piano with subtle key-thump & pianist chord roll
//   - Woody Plucked Upright Double Bass with resonant body filter
//   - Silky Swung Jazz Brushes & Expressive Muted Noir Horn Lead
//   - Narrative-reactive moods (noir / dossier / tension / silent)
// =========================================================================
(function (global) {
  "use strict";

  // Helper: MIDI note number -> frequency in Hz
  function midiToHz(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  // Generate a lush, warm stereo hall impulse response (smoothed with 1-pole lowpass so it never rings metallic!)
  function createWarmHallIR(actx, durationSec = 2.4, decay = 2.8, damp = 0.72) {
    const sr = actx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const buf = actx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      let lp2 = 0;
      const preDelay = Math.floor(sr * (0.016 + ch * 0.005));
      for (let i = 0; i < len; i++) {
        if (i < preDelay) {
          data[i] = 0;
          continue;
        }
        const u = (i - preDelay) / (len - preDelay);
        const env = Math.pow(1 - u, decay);
        const white = Math.random() * 2 - 1;
        // Progressive high-frequency absorption as the tail decays (like real wood/curtains in a noir room!)
        const alpha = Math.max(0.05, (1 - damp) * (1 - u * 0.65));
        lp = lp + alpha * (white - lp);
        lp2 = lp2 + (alpha * 0.85) * (lp - lp2);
        data[i] = lp2 * env * 1.45;
      }
    }
    return buf;
  }

  // Shared pre-built white & pink noise buffers for brushes, felt hammer thumps & breath
  function createSynthNoise(actx) {
    const sr = actx.sampleRate;
    const len = sr * 3;
    const white = actx.createBuffer(1, len, sr);
    const pink = actx.createBuffer(1, len, sr);
    const wd = white.getChannelData(0);
    const pd = pink.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      wd[i] = w;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.09;
      b6 = w * 0.115926;
    }
    return { white, pink };
  }

  // =========================================================================
  // CHAPTER 1: "MIDNIGHT DOSSIER" — WARM SMOKY NOIR DETECTIVE JAZZ (64 BPM)
  //   - 12/8 triplet swing grid (authentic jazz feel: "ding... ding-a-ding...")
  //   - 8-bar D Minor / Dorian smoky jazz ballad cycle with tritone turnaround
  //   - Real-time narrative moods: "noir" | "dossier" | "tension" | "silent"
  // =========================================================================
  function createCh1NoirJazzBGM(actx, destNode) {
    if (!actx || !destNode) return null;

    const noise = createSynthNoise(actx);

    // Master BGM bus -> gentle tape-warmth lowpass -> destNode (officeGain in ch1.js)
    const bgmMaster = actx.createGain();
    bgmMaster.gain.setValueAtTime(0.0001, actx.currentTime);
    bgmMaster.gain.linearRampToValueAtTime(0.86, actx.currentTime + 1.4);

    const toneFilter = actx.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.setValueAtTime(3400, actx.currentTime);
    toneFilter.Q.value = 0.55;

    bgmMaster.connect(toneFilter).connect(destNode);

    // Warm Stereo Hall Reverb Send
    const reverbSend = actx.createGain();
    reverbSend.gain.value = 0.42;
    const convolver = actx.createConvolver();
    convolver.buffer = createWarmHallIR(actx, 2.35, 2.75, 0.74);
    const revLp = actx.createBiquadFilter();
    revLp.type = "lowpass";
    revLp.frequency.value = 2300;
    const revOut = actx.createGain();
    revOut.gain.value = 0.85;
    reverbSend.connect(convolver).connect(revLp).connect(revOut).connect(bgmMaster);

    const dryBus = actx.createGain();
    dryBus.gain.value = 0.92;
    dryBus.connect(bgmMaster);

    // Optional stereo panner helper (graceful fallback on older WebKit)
    function makePan(panVal) {
      if (typeof actx.createStereoPanner === "function") {
        const p = actx.createStereoPanner();
        p.pan.value = Math.max(-0.8, Math.min(0.8, panVal));
        return p;
      }
      return actx.createGain();
    }

    // 1. WARM SMOKY RHODES / FELT ELECTRIC PIANO NOTE
    function playRhodesNote(midi, time, durSec, vel = 0.7, pan = 0, sendAmt = 0.48) {
      const freq = midiToHz(midi);
      const v = Math.max(0.05, Math.min(1.0, vel));

      const noteGain = actx.createGain();
      noteGain.gain.setValueAtTime(0.0001, time);
      noteGain.gain.linearRampToValueAtTime(0.085 * v, time + 0.014);
      noteGain.gain.exponentialRampToValueAtTime(0.042 * v, time + Math.min(0.65, durSec * 0.45));
      noteGain.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const noteLp = actx.createBiquadFilter();
      noteLp.type = "lowpass";
      noteLp.frequency.setValueAtTime(1450 + v * 1300, time);
      noteLp.frequency.exponentialRampToValueAtTime(520 + v * 280, time + durSec * 0.85);
      noteLp.Q.value = 0.65;

      const panner = makePan(pan);
      noteLp.connect(noteGain).connect(panner);
      panner.connect(dryBus);
      if (sendAmt > 0) {
        const s = actx.createGain();
        s.gain.value = sendAmt;
        panner.connect(s).connect(reverbSend);
      }

      // Fundamental warm sine + gently detuned stereo warmth twin
      const osc1 = actx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, time);
      osc1.connect(noteLp);

      const osc2 = actx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq, time);
      osc2.detune.setValueAtTime(2.6 + (Math.random() - 0.5) * 1.4, time);
      const o2g = actx.createGain();
      o2g.gain.setValueAtTime(0.26, time);
      o2g.gain.exponentialRampToValueAtTime(0.07, time + durSec * 0.7);
      osc2.connect(o2g).connect(noteLp);

      // Classic Rhodes glassy bell-tine overtone (3x harmonic, short delicate decay)
      const tine = actx.createOscillator();
      tine.type = "sine";
      tine.frequency.setValueAtTime(freq * 3.0, time);
      const tineG = actx.createGain();
      tineG.gain.setValueAtTime(0.0001, time);
      tineG.gain.linearRampToValueAtTime(0.11 * v, time + 0.005);
      tineG.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);
      tine.connect(tineG).connect(noteLp);

      // Subtle felt key-thump transient (gives organic tactile piano feel)
      const thump = actx.createBufferSource();
      thump.buffer = noise.pink;
      const thumpLp = actx.createBiquadFilter();
      thumpLp.type = "lowpass";
      thumpLp.frequency.value = 340;
      const thumpG = actx.createGain();
      thumpG.gain.setValueAtTime(0.0001, time);
      thumpG.gain.linearRampToValueAtTime(0.032 * v, time + 0.004);
      thumpG.gain.exponentialRampToValueAtTime(0.0001, time + 0.032);
      thump.connect(thumpLp).connect(thumpG).connect(noteLp);

      const stopT = time + durSec + 0.06;
      osc1.start(time);
      osc2.start(time);
      tine.start(time);
      thump.start(time, Math.random() * 1.5, 0.045);

      osc1.stop(stopT);
      osc2.stop(stopT);
      tine.stop(time + 0.32);
    }

    // Play a softly rolled Rhodes jazz chord (staggered like a human pianist's left+right hands!)
    function playRhodesChord(midis, time, durSec, vel = 0.68, rollSec = 0.022) {
      const count = midis.length;
      midis.forEach((m, idx) => {
        const jitter = (Math.random() - 0.5) * 0.008;
        const tNote = Math.max(actx.currentTime, time + idx * rollSec + jitter);
        const pan = count > 1 ? -0.26 + (idx / (count - 1)) * 0.52 : 0;
        const voiceVel = vel * (idx === count - 1 ? 0.95 : 0.78 + Math.random() * 0.14);
        playRhodesNote(m, tNote, durSec, voiceVel, pan, 0.55);
      });
    }

    // 2. WOODY PLUCKED ACOUSTIC UPRIGHT DOUBLE BASS
    function playUprightBass(midi, time, durSec, vel = 0.8) {
      const freq = midiToHz(midi);
      const v = Math.max(0.1, Math.min(1.0, vel));

      const filter = actx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520 + v * 220, time);
      filter.frequency.exponentialRampToValueAtTime(165, time + Math.min(0.45, durSec * 0.65));
      filter.Q.value = 1.45; // Subtle wooden double-bass body resonance

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.24 * v, time + 0.016);
      env.gain.exponentialRampToValueAtTime(0.11 * v, time + durSec * 0.45);
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan(-0.12);
      filter.connect(env).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.16;
      panner.connect(revS).connect(reverbSend);

      // Warm fundamental + woody 2nd harmonic
      const o1 = actx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq * 1.008, time); // Tiny acoustic string pitch-settle
      o1.frequency.exponentialRampToValueAtTime(freq, time + 0.045);
      o1.connect(filter);

      const o2 = actx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq * 2, time);
      const o2g = actx.createGain();
      o2g.gain.setValueAtTime(0.28, time);
      o2g.gain.exponentialRampToValueAtTime(0.04, time + 0.35);
      o2.connect(o2g).connect(filter);

      // Subtle finger-pluck string transient
      const pluck = actx.createBufferSource();
      pluck.buffer = noise.white;
      const pluckBp = actx.createBiquadFilter();
      pluckBp.type = "bandpass";
      pluckBp.frequency.value = 780;
      pluckBp.Q.value = 1.6;
      const pluckG = actx.createGain();
      pluckG.gain.setValueAtTime(0.0001, time);
      pluckG.gain.linearRampToValueAtTime(0.055 * v, time + 0.005);
      pluckG.gain.exponentialRampToValueAtTime(0.0001, time + 0.028);
      pluck.connect(pluckBp).connect(pluckG).connect(panner);

      const stopT = time + durSec + 0.05;
      o1.start(time);
      o2.start(time);
      pluck.start(time, Math.random() * 1.8, 0.04);
      o1.stop(stopT);
      o2.stop(stopT);
    }

    // 3. SILKY JAZZ BRUSH RIDE & SNARE SWIRL
    function playBrushTick(time, accent = 0.65, isSwirl = false) {
      const src = actx.createBufferSource();
      src.buffer = isSwirl ? noise.pink : noise.white;

      const bp = actx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(isSwirl ? 1850 : 4100 + Math.random() * 450, time);
      bp.Q.value = isSwirl ? 0.9 : 1.7;

      const dur = isSwirl ? 0.34 : 0.075;
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime((isSwirl ? 0.044 : 0.028) * accent, time + (isSwirl ? 0.08 : 0.006));
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      const panner = makePan(isSwirl ? -0.22 : 0.28);
      src.connect(bp).connect(g).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.25;
      panner.connect(revS).connect(reverbSend);

      src.start(time, Math.random() * 1.8, dur + 0.03);
    }

    // 4. SPARSE EXPRESSIVE MUTED NOIR LEAD (Warm Harmon-Muted Trumpet / Breathy Jazz Lead)
    function playMutedNoirLead(midi, time, durSec, vel = 0.52) {
      const freq = midiToHz(midi);
      const v = Math.max(0.1, Math.min(1.0, vel));

      // Gentle brass formant bandpass + warm lowpass
      const bp = actx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(Math.min(1800, freq * 2.1), time);
      bp.frequency.linearRampToValueAtTime(Math.min(1550, freq * 1.75), time + durSec * 0.7);
      bp.Q.value = 1.15;

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2100;

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.078 * v, time + 0.095);
      env.gain.setValueAtTime(0.072 * v, time + Math.max(0.12, durSec * 0.62));
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan(0.16);
      bp.connect(lp).connect(env).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.72;
      panner.connect(revS).connect(reverbSend);

      const osc = actx.createOscillator();
      osc.type = "triangle";
      // Subtle expressive noir jazz pitch scoop from slightly flat into pitch
      osc.frequency.setValueAtTime(freq * 0.988, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.075);

      // Soft warm sine body layer
      const body = actx.createOscillator();
      body.type = "sine";
      body.frequency.setValueAtTime(freq, time);
      const bodyG = actx.createGain();
      bodyG.gain.value = 0.55;
      body.connect(bodyG).connect(lp);

      // Delayed slow jazz vibrato (swells gently AFTER attack)
      const vib = actx.createOscillator();
      vib.frequency.value = 4.7;
      const vibG = actx.createGain();
      vibG.gain.setValueAtTime(0.0001, time);
      vibG.gain.linearRampToValueAtTime(freq * 0.0042, time + Math.min(0.45, durSec * 0.4));
      vib.connect(vibG).connect(osc.frequency);
      vibG.connect(body.frequency);

      // Whisper of soft breath air
      const breath = actx.createBufferSource();
      breath.buffer = noise.pink;
      const breathBp = actx.createBiquadFilter();
      breathBp.type = "bandpass";
      breathBp.frequency.value = 1400;
      breathBp.Q.value = 1.4;
      const breathG = actx.createGain();
      breathG.gain.setValueAtTime(0.0001, time);
      breathG.gain.linearRampToValueAtTime(0.014 * v, time + 0.08);
      breathG.gain.exponentialRampToValueAtTime(0.0001, time + durSec * 0.85);
      breath.connect(breathBp).connect(breathG).connect(panner);

      osc.connect(bp);

      const stopT = time + durSec + 0.08;
      osc.start(time);
      body.start(time);
      vib.start(time);
      breath.start(time, Math.random() * 1.6, durSec);

      osc.stop(stopT);
      body.stop(stopT);
      vib.stop(stopT);
    }

    // 8-bar Smoky D-Minor / Dorian Noir Jazz Ballad Progression
    const NOIR_BARS = [
      // Bar 0: Dm9
      { chord: [50, 53, 57, 60, 64], bass1: 38, bass3: 45, pickup: 43, lead: [{ step: 3, m: 69, dur: 1.55 }, { step: 8, m: 67, dur: 0.75 }, { step: 10, m: 65, dur: 0.65 }] },
      // Bar 1: G13
      { chord: [53, 57, 59, 64],     bass1: 43, bass3: 38, pickup: 41, lead: [{ step: 0, m: 64, dur: 1.90 }] },
      // Bar 2: Cmaj9
      { chord: [52, 55, 59, 62],     bass1: 36, bass3: 43, pickup: 44, lead: [] },
      // Bar 3: A7b9 (classic noir tension turnaround)
      { chord: [55, 58, 61, 64],     bass1: 45, bass3: 40, pickup: 39, lead: [{ step: 5, m: 64, dur: 0.62 }, { step: 7, m: 65, dur: 0.68 }, { step: 9, m: 61, dur: 1.15 }] },
      // Bar 4: Dm9
      { chord: [50, 53, 57, 60, 64], bass1: 38, bass3: 41, pickup: 42, lead: [{ step: 2, m: 62, dur: 1.80 }] },
      // Bar 5: Gm9
      { chord: [53, 57, 58, 62],     bass1: 43, bass3: 46, pickup: 45, lead: [{ step: 6, m: 70, dur: 1.05 }, { step: 9, m: 69, dur: 0.90 }] },
      // Bar 6: Em7b5
      { chord: [55, 58, 62, 65],     bass1: 40, bass3: 46, pickup: 45, lead: [{ step: 0, m: 67, dur: 1.35 }, { step: 6, m: 65, dur: 1.10 }] },
      // Bar 7: A7#9 / tritone sub turnaround back to Dm9
      { chord: [55, 60, 61, 65],     bass1: 45, bass3: 39, pickup: 38, lead: [{ step: 2, m: 64, dur: 1.75 }] },
    ];

    // Alternate smoky melody variations for repeat cycles so it feels genuinely improvised & alive!
    const ALT_LEADS = {
      0: [{ step: 2, m: 72, dur: 1.25 }, { step: 6, m: 69, dur: 1.45 }],
      2: [{ step: 4, m: 67, dur: 0.85 }, { step: 7, m: 64, dur: 1.35 }],
      5: [{ step: 3, m: 65, dur: 1.10 }, { step: 7, m: 67, dur: 0.85 }, { step: 10, m: 69, dur: 0.70 }],
      7: [{ step: 5, m: 61, dur: 1.45 }],
    };

    // 64 BPM -> 12 triplet-eighths per bar -> 1 triplet step = 60 / 64 / 3 = 0.3125s
    const STEP_SEC = 60 / 64 / 3;
    const STEP_MS = STEP_SEC * 1000;

    let mood = "noir"; // "noir" | "dossier" | "tension" | "silent"
    let step = 0;
    let cycle = 0;
    let timerId = null;
    let running = false;

    function setMood(nextMood) {
      if (nextMood === mood) return;
      mood = nextMood;
      const now = actx.currentTime;
      if (mood === "noir") {
        bgmMaster.gain.setTargetAtTime(0.86, now, 0.35);
        toneFilter.frequency.setTargetAtTime(3400, now, 0.45);
      } else if (mood === "dossier") {
        // Warmer, slightly more intimate while reading the CV
        bgmMaster.gain.setTargetAtTime(0.68, now, 0.45);
        toneFilter.frequency.setTargetAtTime(2200, now, 0.55);
      } else if (mood === "tension") {
        // Deep dark noir suspense right as CTRA realizes who the target is
        bgmMaster.gain.setTargetAtTime(0.76, now, 0.30);
        toneFilter.frequency.setTargetAtTime(1450, now, 0.40);
        // Immediate eerie low Dm(maj7) chord swell!
        if (actx.state === "running") {
          playUprightBass(38, now + 0.03, 3.6, 0.85);
          playRhodesChord([50, 53, 57, 61, 64], now + 0.06, 4.2, 0.56, 0.045);
        }
      } else if (mood === "silent") {
        bgmMaster.gain.setTargetAtTime(0.0001, now, 0.12);
      }
    }

    function tick() {
      if (!running || !actx || actx.state !== "running") return;
      if (mood === "silent") return;

      const t = actx.currentTime + 0.035;
      const barStep = step % 12;
      const barIdx = Math.floor(step / 12) % NOIR_BARS.length;
      const bar = NOIR_BARS[barIdx];

      if (mood === "tension") {
        // Sparse haunted low heartbeat bass + dissonant noir chord every 2 bars
        if (barStep === 0 && barIdx % 2 === 0) {
          playUprightBass(38, t, 3.4, 0.72);
          playRhodesChord([50, 53, 57, 61], t + 0.04, 4.4, 0.48, 0.055);
        } else if (barStep === 6 && barIdx % 2 === 1) {
          playUprightBass(39, t, 2.2, 0.55); // Unsettling Eb half-step above D
          playRhodesNote(61, t + 0.08, 2.6, 0.38, 0.25, 0.75);
        }
        step += 1;
        return;
      }

      const isDossier = mood === "dossier";

      // 1. Rhodes Chords: main warm rolled voicing on beat 1 (step 0), gentle syncopated comp on the "and" of 3 (step 8)
      if (barStep === 0) {
        playRhodesChord(bar.chord, t, STEP_SEC * 11.2, isDossier ? 0.58 : 0.66, 0.024);
      } else if (barStep === 8 && (barIdx % 2 === 1 || Math.random() < 0.45)) {
        // Soft jazz comping answer on top 3 voices
        playRhodesChord(bar.chord.slice(-3), t, STEP_SEC * 3.8, isDossier ? 0.34 : 0.42, 0.016);
      }

      // 2. Upright Double Bass: grounded beat 1, warm walk on beat 3, swung ghost pickup on triplet 11
      if (barStep === 0) {
        playUprightBass(bar.bass1, t, STEP_SEC * 5.6, isDossier ? 0.66 : 0.78);
      } else if (barStep === 6) {
        playUprightBass(bar.bass3, t, STEP_SEC * 4.8, isDossier ? 0.58 : 0.70);
      } else if (barStep === 11 && Math.random() < 0.62) {
        playUprightBass(bar.pickup, t, STEP_SEC * 1.4, isDossier ? 0.40 : 0.48);
      }

      // 3. Silky Jazz Brushes: classic swung jazz ride ("ding... ding-a-ding...") + soft brush swirl on 2 & 4
      if (barStep === 0 || barStep === 6) {
        playBrushTick(t, isDossier ? 0.45 : 0.62, false);
      } else if (barStep === 3 || barStep === 9) {
        playBrushTick(t, isDossier ? 0.52 : 0.72, true); // soft circular snare brush swirl on beats 2 & 4
      } else if (barStep === 5 || barStep === 11) {
        playBrushTick(t, isDossier ? 0.34 : 0.50, false); // swung skip-beat triplet
      }

      // 4. Sparse Expressive Muted Noir Lead (breathes naturally — plays ~65% of phrases, softer during CV reading)
      const leadList = cycle % 2 === 1 && ALT_LEADS[barIdx] ? ALT_LEADS[barIdx] : bar.lead;
      if (leadList && leadList.length > 0 && (!isDossier || cycle % 2 === 0)) {
        for (let i = 0; i < leadList.length; i++) {
          const ev = leadList[i];
          if (ev.step === barStep) {
            // Subtle Rhodes high answer or muted noir horn depending on cycle
            const leadVel = isDossier ? 0.34 : 0.48;
            if (cycle % 3 === 2) {
              playRhodesNote(ev.m, t + 0.01, ev.dur + 0.45, leadVel * 1.1, 0.22, 0.70);
            } else {
              playMutedNoirLead(ev.m, t + 0.015, ev.dur, leadVel);
            }
          }
        }
      }

      step += 1;
      if (step % (NOIR_BARS.length * 12) === 0) {
        cycle += 1;
      }
    }

    function start() {
      if (running) return;
      running = true;
      step = 0;
      cycle = 0;
      tick();
      timerId = setInterval(tick, STEP_MS);
    }

    function stop() {
      running = false;
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    start();

    return {
      setMood,
      stop,
    };
  }

  // =========================================================================
  // CHAPTER 2: "OPEN SKY RAIL" — UPLIFTING SUNLIT INDIE-ELECTRONIC / NURTURE-INSPIRED BGM (122 BPM)
  //   - 100% original melody & chord progression (D Major / Lydian — bright, nostalgic, bittersweet euphoria)
  //   - Sparkling acoustic/felt piano + crystalline stereo arpeggio plucks + warm sidechained supersaw pad
  //   - Gentle indie-electronic pulse (warm kick, crisp rim/brush snare, airy 8th-note shaker)
  //   - Real-time Scroll Morphing (eraProg 0.0 = Bright Sunlit SMK Day -> 1.0 = Soaring Golden-Hour Univ Sunset!)
  // =========================================================================
  function createCh2SkyTrainBGM(actx, destNode) {
    if (!actx || !destNode) return null;

    const noise = createSynthNoise(actx);

    // Master BGM bus -> destNode (Ch2's masterGain — inherits Ch1->Ch2 fade-in & Ch2->Ch3 7.5s fade-out!)
    const bgmMaster = actx.createGain();
    bgmMaster.gain.setValueAtTime(0.0001, actx.currentTime);
    bgmMaster.gain.linearRampToValueAtTime(0.68, actx.currentTime + 1.6);

    const masterWarmth = actx.createBiquadFilter();
    masterWarmth.type = "lowpass";
    masterWarmth.frequency.setValueAtTime(6400, actx.currentTime);
    masterWarmth.Q.value = 0.5;
    bgmMaster.connect(masterWarmth).connect(destNode);

    // Wide Shimmering Sky Reverb (longer 3.1s luminous sunlit tail, still smoothly damped)
    const reverbSend = actx.createGain();
    reverbSend.gain.value = 0.46;
    const convolver = actx.createConvolver();
    convolver.buffer = createWarmHallIR(actx, 3.1, 2.5, 0.58);
    const revHp = actx.createBiquadFilter();
    revHp.type = "highpass";
    revHp.frequency.value = 220; // Keeps reverb tail crystalline & prevents mud with train rumble!
    const revLp = actx.createBiquadFilter();
    revLp.type = "lowpass";
    revLp.frequency.value = 4600;
    const revOut = actx.createGain();
    revOut.gain.value = 0.85;
    reverbSend.connect(convolver).connect(revHp).connect(revLp).connect(revOut).connect(bgmMaster);

    const dryBus = actx.createGain();
    dryBus.gain.value = 0.90;
    dryBus.connect(bgmMaster);

    // Dedicated warm sidechain-pumped pad bus (blooms richer as you scroll into Sunset Era B!)
    const padBus = actx.createGain();
    padBus.gain.value = 0.45;
    const padDuck = actx.createGain();
    padDuck.gain.value = 1.0;
    const padLp = actx.createBiquadFilter();
    padLp.type = "lowpass";
    padLp.frequency.value = 1450;
    padLp.Q.value = 0.7;
    padBus.connect(padLp).connect(padDuck);
    padDuck.connect(dryBus);
    const padRevSend = actx.createGain();
    padRevSend.gain.value = 0.65;
    padDuck.connect(padRevSend).connect(reverbSend);

    function makePan(panVal) {
      if (typeof actx.createStereoPanner === "function") {
        const p = actx.createStereoPanner();
        p.pan.value = Math.max(-0.85, Math.min(0.85, panVal));
        return p;
      }
      return actx.createGain();
    }

    // 1. BRIGHT SUNLIT ACOUSTIC / FELT PIANO NOTE (crisp, joyous, open-sky resonance)
    function playSkyPianoNote(midi, time, durSec, vel = 0.72, pan = 0, sendAmt = 0.52) {
      const freq = midiToHz(midi);
      const v = Math.max(0.05, Math.min(1.0, vel));

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      // Brighter in Day (eraProg 0), slightly warmer golden tone in Sunset (eraProg 1)
      const brightTop = (3600 - eraProg * 850) + v * 1400;
      lp.frequency.setValueAtTime(brightTop, time);
      lp.frequency.exponentialRampToValueAtTime(820 + v * 360, time + Math.min(1.4, durSec * 0.85));
      lp.Q.value = 0.6;

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.088 * v, time + 0.008);
      env.gain.exponentialRampToValueAtTime(0.036 * v, time + Math.min(0.55, durSec * 0.45));
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan(pan);
      lp.connect(env).connect(panner);
      panner.connect(dryBus);
      if (sendAmt > 0) {
        const s = actx.createGain();
        s.gain.value = sendAmt;
        panner.connect(s).connect(reverbSend);
      }

      // Fundamental + unison warm detune + crisp piano 2nd & 3rd overtones
      const o1 = actx.createOscillator();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, time);
      o1.connect(lp);

      const o2 = actx.createOscillator();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq, time);
      o2.detune.setValueAtTime(3.2, time);
      const o2g = actx.createGain();
      o2g.gain.value = 0.65;
      o2.connect(o2g).connect(lp);

      const o3 = actx.createOscillator();
      o3.type = "sine";
      o3.frequency.setValueAtTime(freq * 2, time);
      const o3g = actx.createGain();
      o3g.gain.setValueAtTime(0.24 * v, time);
      o3g.gain.exponentialRampToValueAtTime(0.02, time + 0.45);
      o3.connect(o3g).connect(lp);

      // Subtle bright wooden/felt piano hammer click
      const click = actx.createBufferSource();
      click.buffer = noise.pink;
      const clBp = actx.createBiquadFilter();
      clBp.type = "bandpass";
      clBp.frequency.value = 1800;
      clBp.Q.value = 1.1;
      const clG = actx.createGain();
      clG.gain.setValueAtTime(0.0001, time);
      clG.gain.linearRampToValueAtTime(0.028 * v, time + 0.003);
      clG.gain.exponentialRampToValueAtTime(0.0001, time + 0.024);
      click.connect(clBp).connect(clG).connect(lp);

      const stopT = time + durSec + 0.05;
      o1.start(time);
      o2.start(time);
      o3.start(time);
      click.start(time, Math.random() * 1.5, 0.035);
      o1.stop(stopT);
      o2.stop(stopT);
      o3.stop(time + 0.52);
    }

    function playSkyPianoChord(midis, time, durSec, vel = 0.66, rollSec = 0.015) {
      const n = midis.length;
      midis.forEach((m, idx) => {
        const pan = n > 1 ? -0.34 + (idx / (n - 1)) * 0.68 : 0;
        const tN = Math.max(actx.currentTime, time + idx * rollSec + (Math.random() - 0.5) * 0.005);
        playSkyPianoNote(m, tN, durSec, vel * (0.82 + idx * 0.04), pan, 0.56);
      });
    }

    // 2. SPARKLING INDIE-ELECTRONIC PLUCK ARPEGGIO (joyful sunlit wind-through-clouds texture!)
    function playSkyPluck(midi, time, vel = 0.48, pan = 0) {
      const freq = midiToHz(midi);
      const v = Math.max(0.05, Math.min(1.0, vel));

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(4800, time);
      lp.frequency.exponentialRampToValueAtTime(920, time + 0.24);
      lp.Q.value = 1.1;

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.062 * v, time + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, time + 0.38);

      const panner = makePan(pan);
      lp.connect(env).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.62;
      panner.connect(revS).connect(reverbSend);

      // Pair of slightly detuned bright triangle/saw voices -> crisp indie synth pluck
      const o1 = actx.createOscillator();
      o1.type = "sawtooth";
      o1.frequency.setValueAtTime(freq, time);
      const o1g = actx.createGain();
      o1g.gain.value = 0.42;
      o1.connect(o1g).connect(lp);

      const o2 = actx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq * 2, time);
      o2.detune.setValueAtTime(-4, time);
      const o2g = actx.createGain();
      o2g.gain.value = 0.25;
      o2.connect(o2g).connect(lp);

      o1.start(time);
      o2.start(time);
      o1.stop(time + 0.42);
      o2.stop(time + 0.42);
    }

    // 3. WARM NOSTALGIC DETUNED SUPERSAW / SUNSET BLOOM PAD (sidechain-breathes softly on each beat!)
    function playSkyPadChord(midis, time, durSec, vel = 0.55) {
      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.036 * vel, time + 0.22);
      env.gain.setValueAtTime(0.032 * vel, time + Math.max(0.26, durSec - 0.35));
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.15);
      env.connect(padBus);

      // 3 detuned warm saws per chord tone spread gently in stereo
      midis.forEach((m, idx) => {
        const freq = midiToHz(m);
        const detunes = [-8.5, 0, 8.5];
        detunes.forEach((dt, dIdx) => {
          const osc = actx.createOscillator();
          osc.type = dIdx === 1 ? "triangle" : "sawtooth";
          osc.frequency.setValueAtTime(freq, time);
          osc.detune.setValueAtTime(dt + (idx - 1.5) * 1.4, time);
          const panner = makePan(dIdx === 0 ? -0.45 : dIdx === 2 ? 0.45 : 0);
          osc.connect(panner).connect(env);
          osc.start(time);
          osc.stop(time + durSec + 0.20);
        });
      });
    }

    // 4. WARM ROUND INDIE BASS (keeps chords grounded & soaring without fighting the train rail rumble)
    function playSkyBass(midi, time, durSec, vel = 0.65) {
      const freq = midiToHz(midi);
      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(340 + eraProg * 140, time);
      lp.Q.value = 0.8;

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.145 * vel, time + 0.025);
      env.gain.exponentialRampToValueAtTime(0.085 * vel, time + durSec * 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      lp.connect(env).connect(dryBus);

      const o1 = actx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq, time);
      o1.connect(lp);

      const o2 = actx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq * 2, time);
      const o2g = actx.createGain();
      o2g.gain.value = 0.24;
      o2.connect(o2g).connect(lp);

      o1.start(time);
      o2.start(time);
      o1.stop(time + durSec + 0.05);
      o2.stop(time + durSec + 0.05);
    }

    // 5. SHIMMERING ORIGINAL SKY BELL / CELESTA LEAD (fragile, joyful, bittersweet upper voice)
    function playSkyBellLead(midi, time, durSec, vel = 0.46) {
      const freq = midiToHz(midi);
      const v = Math.max(0.05, Math.min(1.0, vel));

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(4200, time);
      lp.frequency.exponentialRampToValueAtTime(1600, time + durSec);

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.058 * v, time + 0.022);
      env.gain.exponentialRampToValueAtTime(0.024 * v, time + durSec * 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan((Math.random() - 0.5) * 0.45);
      lp.connect(env).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.78;
      panner.connect(revS).connect(reverbSend);

      const o1 = actx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq, time);
      o1.connect(lp);

      const o2 = actx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq * 2, time);
      const o2g = actx.createGain();
      o2g.gain.setValueAtTime(0.18, time);
      o2g.gain.exponentialRampToValueAtTime(0.01, time + 0.35);
      o2.connect(o2g).connect(lp);

      o1.start(time);
      o2.start(time);
      o1.stop(time + durSec + 0.06);
      o2.stop(time + 0.42);
    }

    // 6. GENTLE INDIE-ELECTRONIC DRUM PULSE (warm acoustic-electronic groove + subtle pad sidechain pump!)
    function playSoftIndieKick(time, vel = 0.65) {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(112, time);
      o.frequency.exponentialRampToValueAtTime(44, time + 0.11);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.16 * vel, time + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.21);
      o.connect(g).connect(dryBus);
      o.start(time);
      o.stop(time + 0.23);

      // Gentle signature indie-electronic sidechain breathe on the warm pad!
      try {
        padDuck.gain.cancelScheduledValues(time);
        padDuck.gain.setValueAtTime(padDuck.gain.value, time);
        padDuck.gain.linearRampToValueAtTime(0.54, time + 0.025);
        padDuck.gain.exponentialRampToValueAtTime(1.0, time + 0.34);
      } catch (_) {}
    }

    function playWarmIndieSnare(time, vel = 0.55) {
      // Crisp organic rim/clap snap + airy acoustic snare body
      const src = actx.createBufferSource();
      src.buffer = noise.white;
      const bp = actx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2150, time);
      bp.Q.value = 1.1;
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.056 * vel, time + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

      const panner = makePan(0.08);
      src.connect(bp).connect(g).connect(panner);
      panner.connect(dryBus);
      const revS = actx.createGain();
      revS.gain.value = 0.36;
      panner.connect(revS).connect(reverbSend);
      src.start(time, Math.random() * 1.4, 0.16);
    }

    function playAiryShaker(time, accent = 0.5) {
      const src = actx.createBufferSource();
      src.buffer = noise.white;
      const hp = actx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6400;
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.017 * accent, time + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.048);
      const panner = makePan(-0.22);
      src.connect(hp).connect(g).connect(panner).connect(dryBus);
      src.start(time, Math.random() * 1.8, 0.06);
    }

    // 100% ORIGINAL 8-Bar Sunlit Nostalgic Progression in D Major / Lydian (NOT copying any copyrighted melody!)
    //   Dadd9 -> Aadd9/C# -> Bm11 -> Gmaj9 -> Em9 -> Dmaj7/F# -> Gmaj9 -> Asus4/A
    const SKY_BARS = [
      // Bar 0: Dadd9
      {
        chord: [62, 64, 66, 69], pad: [50, 57, 62, 66], bass: 38,
        arp: [74, 76, 78, 81, 78, 76, 74, 69],
        lead: [{ step: 0, m: 78, dur: 0.72 }, { step: 3, m: 81, dur: 0.95 }, { step: 6, m: 76, dur: 0.65 }],
      },
      // Bar 1: Aadd9 / C#
      {
        chord: [61, 64, 69, 71], pad: [49, 57, 61, 64], bass: 37,
        arp: [73, 76, 81, 76, 71, 76, 73, 69],
        lead: [{ step: 0, m: 76, dur: 1.10 }, { step: 5, m: 74, dur: 0.65 }],
      },
      // Bar 2: Bm11
      {
        chord: [59, 62, 64, 69], pad: [47, 54, 59, 62], bass: 35,
        arp: [71, 74, 76, 81, 78, 74, 71, 69],
        lead: [{ step: 0, m: 74, dur: 0.85 }, { step: 4, m: 76, dur: 0.55 }, { step: 6, m: 78, dur: 0.85 }],
      },
      // Bar 3: Gmaj9 (open sunlit sky lift!)
      {
        chord: [59, 62, 66, 69], pad: [43, 55, 59, 66], bass: 43,
        arp: [71, 74, 78, 81, 83, 81, 78, 74],
        lead: [{ step: 2, m: 81, dur: 1.35 }],
      },
      // Bar 4: Em9
      {
        chord: [59, 62, 66, 67], pad: [52, 59, 62, 66], bass: 40,
        arp: [71, 74, 78, 79, 78, 74, 71, 67],
        lead: [{ step: 0, m: 79, dur: 0.75 }, { step: 3, m: 78, dur: 0.75 }, { step: 6, m: 74, dur: 0.85 }],
      },
      // Bar 5: Dmaj7 / F#
      {
        chord: [61, 62, 66, 69], pad: [54, 57, 62, 66], bass: 42,
        arp: [73, 74, 78, 81, 78, 74, 73, 69],
        lead: [{ step: 0, m: 76, dur: 1.05 }, { step: 4, m: 78, dur: 0.90 }],
      },
      // Bar 6: Gmaj9
      {
        chord: [59, 62, 66, 69], pad: [43, 55, 62, 66], bass: 43,
        arp: [71, 74, 78, 81, 78, 74, 78, 81],
        lead: [{ step: 0, m: 83, dur: 0.95 }, { step: 4, m: 81, dur: 0.95 }],
      },
      // Bar 7: Asus4 -> A (hopeful suspended breath back to Dadd9)
      {
        chord: [62, 64, 69, 71], pad: [45, 57, 62, 64], bass: 45,
        arp: [74, 76, 81, 76, 73, 76, 81, 76],
        lead: [{ step: 0, m: 78, dur: 0.85 }, { step: 4, m: 76, dur: 1.15 }],
      },
    ];

    // Alternate soaring upper bell counter-melody for repeat cycles (keeps listening fresh!)
    const ALT_SKY_LEADS = {
      0: [{ step: 2, m: 86, dur: 0.90 }, { step: 5, m: 81, dur: 0.85 }],
      2: [{ step: 2, m: 83, dur: 0.85 }, { step: 6, m: 81, dur: 0.85 }],
      4: [{ step: 2, m: 81, dur: 0.80 }, { step: 5, m: 79, dur: 0.85 }],
      6: [{ step: 0, m: 86, dur: 1.05 }, { step: 4, m: 83, dur: 0.95 }],
    };

    // 122 BPM -> 8th-note step = 60 / 122 / 2 = 0.2459s (uplifting, breezy train-ride momentum!)
    const STEP_SEC = 60 / 122 / 2;
    const STEP_MS = STEP_SEC * 1000;

    let eraProg = 0.0; // 0.0 = Sunlit Day (SMK), 1.0 = Golden-Hour Sunset (Telkom University)
    let step = 0;
    let cycle = 0;
    let timerId = null;
    let running = false;

    function setEraProgress(p) {
      const clamped = Math.max(0, Math.min(1, Number(p) || 0));
      if (Math.abs(clamped - eraProg) < 0.005) return;
      eraProg = clamped;
      const now = actx.currentTime;
      // Smoothly bloom the lush sunset supersaw pad & warm the overall sheen as you scroll Day -> Sunset!
      padBus.gain.setTargetAtTime(0.32 + eraProg * 0.62, now, 0.22);
      padLp.frequency.setTargetAtTime(1250 + eraProg * 1150, now, 0.25);
      masterWarmth.frequency.setTargetAtTime(6600 - eraProg * 1600, now, 0.25);
      reverbSend.gain.setTargetAtTime(0.42 + eraProg * 0.18, now, 0.25);
    }

    function tick() {
      if (!running || !actx || actx.state !== "running") return;

      const t = actx.currentTime + 0.03;
      const barStep = step % 8; // 8 eighth-notes per bar
      const barIdx = Math.floor(step / 8) % SKY_BARS.length;
      const bar = SKY_BARS[barIdx];
      const sunset = eraProg;

      // 1. Acoustic/Felt Piano Chords (warm rhythmic indie bounce: beat 1 + joyful syncopated "and" of 2!)
      if (barStep === 0) {
        playSkyPianoChord(bar.chord, t, STEP_SEC * 7.4, 0.64, 0.015);
        playSkyPadChord(bar.pad, t, STEP_SEC * 7.8, 0.45 + sunset * 0.45);
        playSkyBass(bar.bass, t, STEP_SEC * 3.8, 0.58 + sunset * 0.28);
      } else if (barStep === 3) {
        // Classic uplifting indie-electronic syncopated piano push!
        playSkyPianoChord(bar.chord.slice(1), t, STEP_SEC * 4.5, 0.44, 0.012);
      } else if (barStep === 4) {
        playSkyBass(bar.bass, t, STEP_SEC * 3.6, 0.48 + sunset * 0.24);
      }

      // 2. Sparkling Stereo Pluck Arpeggio (bright & airy in Day, slightly gentler & dreamily reverberant in Sunset)
      const arpMidi = bar.arp[barStep];
      if (arpMidi && (barStep % 2 === 0 || Math.random() < 0.72)) {
        const pan = (barStep % 2 === 0 ? -0.32 : 0.32) + (Math.random() - 0.5) * 0.12;
        const arpVel = (0.42 - sunset * 0.08) * (barStep % 2 === 0 ? 1.0 : 0.76);
        playSkyPluck(arpMidi, t + (barStep % 2 === 1 ? 0.008 : 0), arpVel, pan);
      }

      // 3. Gentle Indie-Electronic Drum Pulse (meshes softly with the train rail clacks!)
      if (barStep === 0 || barStep === 4) {
        playSoftIndieKick(t, 0.52 + sunset * 0.22);
      } else if (barStep === 3 && barIdx % 2 === 1) {
        playSoftIndieKick(t, 0.38 + sunset * 0.16);
      }
      if (barStep === 2 || barStep === 6) {
        playWarmIndieSnare(t, 0.46 + sunset * 0.16);
      }
      playAiryShaker(t, barStep % 2 === 0 ? 0.58 : 0.34);

      // 4. Shimmering Original Sky Bell / Piano Melody (enters gently with breathing space; fuller in Sunset!)
      const leadList = cycle % 2 === 1 && ALT_SKY_LEADS[barIdx] ? ALT_SKY_LEADS[barIdx] : bar.lead;
      if (leadList && leadList.length > 0 && (cycle > 0 || barIdx >= 2 || sunset > 0.35)) {
        for (let i = 0; i < leadList.length; i++) {
          const ev = leadList[i];
          if (ev.step === barStep) {
            const lVel = 0.40 + sunset * 0.18;
            playSkyBellLead(ev.m, t + 0.006, ev.dur, lVel);
            if (sunset > 0.45 && i === 0) {
              // Subtle octave-below felt piano double in Golden-Hour Sunset for emotional depth
              playSkyPianoNote(ev.m - 12, t + 0.01, ev.dur + 0.35, 0.30 * sunset, 0.15, 0.65);
            }
          }
        }
      }

      step += 1;
      if (step % (SKY_BARS.length * 8) === 0) {
        cycle += 1;
      }
    }

    function start() {
      if (running) return;
      running = true;
      step = 0;
      cycle = 0;
      tick();
      timerId = setInterval(tick, STEP_MS);
    }

    function stop() {
      running = false;
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    start();

    return {
      setEraProgress,
      stop,
    };
  }

  // =========================================================================
  // CHAPTER 4: "MORNING TERRACE" — BRIGHT BLUE ARCHIVE DAYTIME CAFÉ L2D BGM (98 BPM)
  //   - 100% original sunny F Major / Lydian lounge progression (warm, cheerful, intimate, zero copyright)
  //   - Sparkling daytime Rhodes chords + warm marimba/nylon pluck + silky bossa shaker & soft wood rim
  //   - Gentle sunny glockenspiel/bell melody + airy outdoor terrace breeze
  // =========================================================================
  function createCh4CafeL2dBGM(actx, destNode) {
    if (!actx || !destNode) return null;

    const noise = createSynthNoise(actx);

    const bgmMaster = actx.createGain();
    bgmMaster.gain.setValueAtTime(0.0001, actx.currentTime);
    bgmMaster.gain.linearRampToValueAtTime(0.76, actx.currentTime + 1.4);

    const toneFilter = actx.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.setValueAtTime(5600, actx.currentTime);
    toneFilter.Q.value = 0.5;
    bgmMaster.connect(toneFilter).connect(destNode);

    // Bright Airy Sunlit Terrace Reverb
    const reverbSend = actx.createGain();
    reverbSend.gain.value = 0.40;
    const convolver = actx.createConvolver();
    convolver.buffer = createWarmHallIR(actx, 2.2, 2.7, 0.60);
    const revHp = actx.createBiquadFilter();
    revHp.type = "highpass";
    revHp.frequency.value = 240;
    const revLp = actx.createBiquadFilter();
    revLp.type = "lowpass";
    revLp.frequency.value = 4200;
    const revOut = actx.createGain();
    revOut.gain.value = 0.80;
    reverbSend.connect(convolver).connect(revHp).connect(revLp).connect(revOut).connect(bgmMaster);

    const dryBus = actx.createGain();
    dryBus.gain.value = 0.92;
    dryBus.connect(bgmMaster);

    function makePan(panVal) {
      if (typeof actx.createStereoPanner === "function") {
        const p = actx.createStereoPanner();
        p.pan.value = Math.max(-0.8, Math.min(0.8, panVal));
        return p;
      }
      return actx.createGain();
    }

    // 1. Bright Sunny Electric Rhodes Chord Voice
    function playCafeRhodesNote(midi, time, durSec, vel = 0.65, pan = 0) {
      const freq = midiToHz(midi);
      const v = Math.max(0.05, Math.min(1.0, vel));

      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(2600 + v * 1200, time);
      lp.frequency.exponentialRampToValueAtTime(760, time + durSec * 0.85);

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.078 * v, time + 0.010);
      env.gain.exponentialRampToValueAtTime(0.036 * v, time + Math.min(0.55, durSec * 0.45));
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan(pan);
      lp.connect(env).connect(panner);
      panner.connect(dryBus);
      const s = actx.createGain();
      s.gain.value = 0.45;
      panner.connect(s).connect(reverbSend);

      const o1 = actx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq, time);
      o1.connect(lp);

      const o2 = actx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq, time);
      o2.detune.setValueAtTime(2.4, time);
      const o2g = actx.createGain();
      o2g.gain.value = 0.28;
      o2.connect(o2g).connect(lp);

      const tine = actx.createOscillator();
      tine.type = "sine";
      tine.frequency.setValueAtTime(freq * 3, time);
      const tg = actx.createGain();
      tg.gain.setValueAtTime(0.0001, time);
      tg.gain.linearRampToValueAtTime(0.10 * v, time + 0.004);
      tg.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
      tine.connect(tg).connect(lp);

      const stopT = time + durSec + 0.05;
      o1.start(time);
      o2.start(time);
      tine.start(time);
      o1.stop(stopT);
      o2.stop(stopT);
      tine.stop(time + 0.28);
    }

    function playCafeChord(midis, time, durSec, vel = 0.62, rollSec = 0.018) {
      const n = midis.length;
      midis.forEach((m, idx) => {
        const pan = n > 1 ? -0.30 + (idx / (n - 1)) * 0.60 : 0;
        playCafeRhodesNote(m, time + idx * rollSec, durSec, vel * (0.82 + idx * 0.04), pan);
      });
    }

    // 2. Warm Nylon / Marimba Daytime Pluck (playful café sparkle!)
    function playCafePluck(midi, time, vel = 0.50, pan = 0) {
      const freq = midiToHz(midi);
      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(3400, time);
      lp.frequency.exponentialRampToValueAtTime(860, time + 0.30);

      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.068 * vel, time + 0.005);
      env.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);

      const panner = makePan(pan);
      lp.connect(env).connect(panner);
      panner.connect(dryBus);
      const s = actx.createGain();
      s.gain.value = 0.54;
      panner.connect(s).connect(reverbSend);

      const o = actx.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, time);
      o.connect(lp);
      o.start(time);
      o.stop(time + 0.45);
    }

    // 3. Round Warm Acoustic Bossa Bass
    function playCafeBass(midi, time, durSec, vel = 0.66) {
      const freq = midiToHz(midi);
      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 340;
      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.16 * vel, time + 0.018);
      env.gain.exponentialRampToValueAtTime(0.08 * vel, time + durSec * 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);
      lp.connect(env).connect(dryBus);

      const o = actx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, time);
      o.connect(lp);
      o.start(time);
      o.stop(time + durSec + 0.04);
    }

    // 4. Sparkling Sunny Bell / Celesta Motif
    function playCafeBell(midi, time, durSec, vel = 0.42) {
      const freq = midiToHz(midi);
      const env = actx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.052 * vel, time + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, time + durSec);

      const panner = makePan(0.22);
      env.connect(panner);
      panner.connect(dryBus);
      const s = actx.createGain();
      s.gain.value = 0.72;
      panner.connect(s).connect(reverbSend);

      const o1 = actx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq, time);
      o1.connect(env);

      const o2 = actx.createOscillator();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq * 2, time);
      const o2g = actx.createGain();
      o2g.gain.setValueAtTime(0.22, time);
      o2g.gain.exponentialRampToValueAtTime(0.01, time + 0.30);
      o2.connect(o2g).connect(env);

      o1.start(time);
      o2.start(time);
      o1.stop(time + durSec + 0.05);
      o2.stop(time + 0.36);
    }

    // 5. Breezy Bossa Shaker + Soft Woody Rim Tap
    function playCafeShaker(time, accent = 0.5) {
      const src = actx.createBufferSource();
      src.buffer = noise.white;
      const hp = actx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6200;
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.018 * accent, time + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.048);
      const panner = makePan(-0.28);
      src.connect(hp).connect(g).connect(panner).connect(dryBus);
      src.start(time, Math.random() * 1.6, 0.06);
    }

    function playCafeRim(time, vel = 0.45) {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(1180, time);
      o.frequency.exponentialRampToValueAtTime(720, time + 0.025);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.042 * vel, time + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.036);
      const panner = makePan(0.24);
      o.connect(g).connect(panner).connect(dryBus);
      o.start(time);
      o.stop(time + 0.042);
    }

    // 8-Bar Sunny Daytime Café Lounge Progression (Fmaj9 -> G6/9 -> Em7 -> Am9 -> Dm9 -> G13 -> Cmaj9 -> C13)
    const CAFE_BARS = [
      { chord: [57, 60, 64, 67], bass1: 41, bass2: 48, plucks: [69, 72, 76, 74], bell: [{ step: 0, m: 81, dur: 0.9 }, { step: 5, m: 79, dur: 0.7 }] },
      { chord: [59, 62, 64, 69], bass1: 43, bass2: 50, plucks: [71, 74, 76, 79], bell: [{ step: 2, m: 76, dur: 1.1 }] },
      { chord: [55, 59, 62, 67], bass1: 40, bass2: 47, plucks: [67, 71, 74, 76], bell: [{ step: 0, m: 79, dur: 0.85 }, { step: 4, m: 76, dur: 0.85 }] },
      { chord: [55, 59, 60, 64], bass1: 45, bass2: 40, plucks: [67, 71, 72, 76], bell: [{ step: 3, m: 74, dur: 0.95 }] },
      { chord: [57, 60, 64, 65], bass1: 38, bass2: 45, plucks: [69, 72, 76, 77], bell: [{ step: 0, m: 77, dur: 0.75 }, { step: 3, m: 76, dur: 0.75 }, { step: 6, m: 72, dur: 0.85 }] },
      { chord: [59, 62, 64, 69], bass1: 43, bass2: 47, plucks: [71, 74, 76, 81], bell: [{ step: 2, m: 79, dur: 1.15 }] },
      { chord: [55, 59, 62, 64], bass1: 36, bass2: 43, plucks: [67, 71, 74, 76], bell: [{ step: 0, m: 76, dur: 1.25 }] },
      { chord: [58, 62, 64, 69], bass1: 36, bass2: 43, plucks: [70, 74, 76, 79], bell: [{ step: 4, m: 79, dur: 0.65 }, { step: 6, m: 81, dur: 0.85 }] },
    ];

    const STEP_SEC = 60 / 98 / 2; // 98 BPM 8th-note = 306.1ms
    const STEP_MS = STEP_SEC * 1000;

    let step = 0;
    let cycle = 0;
    let timerId = null;
    let running = false;

    function tick() {
      if (!running || !actx || actx.state !== "running") return;
      const t = actx.currentTime + 0.03;
      const barStep = step % 8;
      const barIdx = Math.floor(step / 8) % CAFE_BARS.length;
      const bar = CAFE_BARS[barIdx];

      // Bossa-lounge Rhodes comping (beat 1 + gentle syncopation on step 3 & step 6)
      if (barStep === 0) {
        playCafeChord(bar.chord, t, STEP_SEC * 5.2, 0.60, 0.018);
        playCafeBass(bar.bass1, t, STEP_SEC * 3.4, 0.66);
      } else if (barStep === 3) {
        playCafeChord(bar.chord.slice(-3), t, STEP_SEC * 2.8, 0.40, 0.012);
      } else if (barStep === 4) {
        playCafeBass(bar.bass2, t, STEP_SEC * 3.4, 0.56);
      } else if (barStep === 6 && barIdx % 2 === 1) {
        playCafeChord(bar.chord.slice(-3), t, STEP_SEC * 2.0, 0.34, 0.012);
      }

      // Playful marimba/nylon pluck counter-melody
      if (barStep === 1 || barStep === 4 || barStep === 7) {
        const pIdx = (barStep + barIdx) % bar.plucks.length;
        const pan = barStep === 1 ? -0.25 : barStep === 4 ? 0.22 : -0.10;
        playCafePluck(bar.plucks[pIdx], t + 0.008, 0.44, pan);
      }

      // Soft bossa rim clave pattern (0, 3, 6) + airy 8th-note shaker
      if (barStep === 0 || barStep === 3 || barStep === 6) {
        playCafeRim(t, barStep === 0 ? 0.45 : 0.35);
      }
      playCafeShaker(t, barStep % 2 === 0 ? 0.55 : 0.30);

      // Gentle sunny bell melody with breathing room
      if (bar.bell && (cycle > 0 || barIdx >= 1)) {
        for (let i = 0; i < bar.bell.length; i++) {
          const ev = bar.bell[i];
          if (ev.step === barStep) {
            playCafeBell(ev.m, t + 0.006, ev.dur, 0.44);
          }
        }
      }

      step += 1;
      if (step % (CAFE_BARS.length * 8) === 0) cycle += 1;
    }

    function start() {
      if (running) return;
      running = true;
      step = 0;
      cycle = 0;
      tick();
      timerId = setInterval(tick, STEP_MS);
    }

    function stop() {
      running = false;
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    start();
    return { stop };
  }

  global.PORTFOLIO_GEN_BGM = {
    createCh1NoirJazzBGM,
    createCh2SkyTrainBGM,
    createCh4CafeL2dBGM,
  };
})(window);
