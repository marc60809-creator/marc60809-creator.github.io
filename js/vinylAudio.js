/**
 * Warm Lo-Fi Christmas Vinyl Synthesizer (Web Audio API — zero external dependencies).
 * Synthesizes authentic gentle vinyl surface crackle + warm Rhodes electric piano chords
 * + delicate celesta/music-box holiday melodies across 3 classic Christmas tracks.
 */

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
};

export const CHRISTMAS_TRACKS = [
  {
    id: 'merry',
    titles: {
      zh: 'We Wish You a Merry Christmas（溫暖黑膠版）',
      en: 'We Wish You a Merry Christmas (Warm Vinyl)',
      ja: 'We Wish You a Merry Christmas（暖炉レコード）',
    },
    bpm: 112,
    // [melodyNote, durationBeats, optionalChordArray]
    notes: [
      ['G4', 1, ['C3', 'E4', 'G4']],
      ['C5', 1, ['C3', 'E4', 'G4', 'B4']], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
      ['A4', 1, ['F3', 'A3', 'C4', 'E4']], ['A4', 1], ['A4', 1],
      ['D5', 1, ['D3', 'F3', 'A3', 'C4']], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
      ['B4', 1, ['G3', 'B3', 'D4', 'F4']], ['G4', 1], ['G4', 1],
      ['E5', 1, ['E3', 'G3', 'B3', 'D4']], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5],
      ['C5', 1, ['A3', 'C4', 'E4', 'G4']], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
      ['A4', 1, ['F3', 'A3', 'C4']], ['D5', 1, ['G3', 'B3', 'D4']], ['B4', 1],
      ['C5', 2.5, ['C3', 'E4', 'G4', 'B4']], [null, 0.5],
    ],
  },
  {
    id: 'silent',
    titles: {
      zh: 'Silent Night 平安夜（八音盒慢板）',
      en: 'Silent Night (Cozy Music Box)',
      ja: 'きよしこの夜（オルゴール盤）',
    },
    bpm: 84,
    notes: [
      ['G4', 1.5, ['C3', 'E4', 'G4', 'B4']], ['A4', 0.5], ['G4', 1],
      ['E4', 3, ['C3', 'E4', 'G4']],
      ['G4', 1.5, ['C3', 'E4', 'G4', 'B4']], ['A4', 0.5], ['G4', 1],
      ['E4', 3, ['C3', 'E4', 'G4']],
      ['D5', 2, ['G3', 'B3', 'D4', 'F4']], ['D5', 1],
      ['B4', 3, ['G3', 'B3', 'D4']],
      ['C5', 2, ['C3', 'E4', 'G4', 'B4']], ['C5', 1],
      ['G4', 3, ['C3', 'E4', 'G4']],
      ['A4', 2, ['F3', 'A3', 'C4', 'E4']], ['A4', 1],
      ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5, ['C3', 'E4', 'G4']], ['A4', 0.5], ['G4', 1],
      ['E4', 3, ['C3', 'E4', 'G4']],
      ['D5', 2, ['G3', 'B3', 'D4', 'F4']], ['D5', 1],
      ['F5', 1.5], ['D5', 0.5], ['B4', 1],
      ['C5', 3, ['C3', 'E4', 'G4', 'B4']],
      ['E5', 2.5, ['C3', 'E4', 'G4']], [null, 0.5],
    ],
  },
  {
    id: 'jingle',
    titles: {
      zh: 'Jingle Bells 聖誕鈴聲（暖冬爵士）',
      en: 'Jingle Bells (Warm Winter Jazz)',
      ja: 'ジングルベル（ウィンタージャズ）',
    },
    bpm: 118,
    notes: [
      ['E4', 1, ['C3', 'E4', 'G4', 'B4']], ['E4', 1], ['E4', 2],
      ['E4', 1, ['C3', 'E4', 'G4', 'B4']], ['E4', 1], ['E4', 2],
      ['E4', 1, ['C3', 'E4', 'G4']], ['G4', 1], ['C4', 1.5], ['D4', 0.5],
      ['E4', 3.5, ['C3', 'E4', 'G4', 'B4']], [null, 0.5],
      ['F4', 1, ['F3', 'A3', 'C4', 'E4']], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
      ['F4', 1, ['C3', 'E4', 'G4']], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['E4', 1, ['D3', 'F3', 'A3', 'C4']], ['D4', 1], ['D4', 1], ['E4', 1],
      ['D4', 2, ['G3', 'B3', 'D4', 'F4']], ['G4', 2],
      ['E4', 1, ['C3', 'E4', 'G4', 'B4']], ['E4', 1], ['E4', 2],
      ['E4', 1, ['C3', 'E4', 'G4', 'B4']], ['E4', 1], ['E4', 2],
      ['E4', 1, ['C3', 'E4', 'G4']], ['G4', 1], ['C4', 1.5], ['D4', 0.5],
      ['E4', 3.5, ['C3', 'E4', 'G4', 'B4']], [null, 0.5],
      ['F4', 1, ['F3', 'A3', 'C4', 'E4']], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
      ['F4', 1, ['C3', 'E4', 'G4']], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['G4', 1, ['G3', 'B3', 'D4', 'F4']], ['G4', 1], ['F4', 1], ['D4', 1],
      ['C4', 3.5, ['C3', 'E4', 'G4', 'B4']], [null, 0.5],
    ],
  },
];

export function createVinylAudioEngine() {
  let ctx = null;
  let masterGain = null;
  let warmFilter = null;
  let crackleNode = null;
  let crackleGain = null;

  let isPlaying = false;
  let trackIdx = 0;
  let noteIdx = 0;
  let timerId = null;

  function ensureContext() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    // Warm analog vinyl lowpass tone filter
    warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 2600;
    warmFilter.Q.value = 0.7;

    warmFilter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Build gentle looping vinyl surface crackle buffer (3 seconds)
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 3;
    const buf = ctx.createBuffer(1, length, sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Soft pink-like vinyl hiss + occasional delicate dust pop
      let sample = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.00045) {
        sample += (Math.random() * 2 - 1) * 0.34;
      }
      data[i] = sample;
    }

    const crackleBand = ctx.createBiquadFilter();
    crackleBand.type = 'bandpass';
    crackleBand.frequency.value = 1800;
    crackleBand.Q.value = 0.8;

    crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.22;

    crackleNode = ctx.createBufferSource();
    crackleNode.buffer = buf;
    crackleNode.loop = true;
    crackleNode.connect(crackleBand);
    crackleBand.connect(crackleGain);
    crackleGain.connect(masterGain);
    crackleNode.start();
  }

  function playMelodyTone(freq, startTime, duration) {
    // Warm Rhodes + soft bell harmonic layer
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const g2 = ctx.createGain();
    g2.gain.value = 0.16;

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(warmFilter);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.22, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.28, duration * 1.18));

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration * 1.25 + 0.05);
    osc2.stop(startTime + duration * 1.25 + 0.05);
  }

  function playChordPad(chordNotes, startTime, duration) {
    chordNotes.forEach((n) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      osc.connect(gain);
      gain.connect(warmFilter);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.055, startTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration * 1.5);

      osc.start(startTime);
      osc.stop(startTime + duration * 1.6 + 0.05);
    });
  }

  function scheduleNext() {
    if (!isPlaying || !ctx) return;
    const track = CHRISTMAS_TRACKS[trackIdx];
    const step = track.notes[noteIdx];
    const beatSec = 60 / track.bpm;
    const [melNote, beats, chord] = step;
    const durSec = beats * beatSec;
    const now = ctx.currentTime + 0.02;

    if (melNote && NOTE_FREQ[melNote]) {
      playMelodyTone(NOTE_FREQ[melNote], now, durSec);
    }
    if (Array.isArray(chord)) {
      playChordPad(chord, now, Math.max(durSec, beatSec * 1.8));
    }

    noteIdx += 1;
    if (noteIdx >= track.notes.length) {
      noteIdx = 0;
    }

    timerId = setTimeout(scheduleNext, Math.max(120, durSec * 1000));
  }

  async function play() {
    ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (isPlaying) return;
    isPlaying = true;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(0.55, now + 0.4);
    scheduleNext();
  }

  function pause() {
    if (!isPlaying) return;
    isPlaying = false;
    clearTimeout(timerId);
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }
  }

  async function toggle() {
    if (isPlaying) pause();
    else await play();
    return isPlaying;
  }

  async function nextTrack() {
    trackIdx = (trackIdx + 1) % CHRISTMAS_TRACKS.length;
    noteIdx = 0;
    clearTimeout(timerId);
    if (isPlaying) {
      scheduleNext();
    } else {
      await play();
    }
    return getState();
  }

  function getState() {
    return {
      isPlaying,
      trackIdx,
      track: CHRISTMAS_TRACKS[trackIdx],
    };
  }

  return { play, pause, toggle, nextTrack, getState };
}
