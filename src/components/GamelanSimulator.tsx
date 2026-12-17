import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CircleDot,
  Keyboard,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  EnsembleStyle,
  gamelanAudio,
  NoteDefinition,
  PELOG_NOTES,
  ScaleType,
  SLENDRO_NOTES,
} from '../audio/gamelanAudio';
import { TRADITIONAL_PATTERNS, TraditionalPattern } from '../data/gamelanData';

interface RecordedEvent {
  offsetMs: number;
  type: 'saron' | 'bonang' | 'kenong' | 'kempul' | 'gong' | 'kendhang';
  freqHz?: number;
  drumStroke?: 'dhung' | 'tak' | 'ketipung';
  padId: string;
}

export function GamelanSimulator() {
  const [scale, setScale] = useState<ScaleType>('slendro');
  const [style, setStyle] = useState<EnsembleStyle>('javanese');
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [showKeyHints, setShowKeyHints] = useState(true);
  const [activePads, setActivePads] = useState<Record<string, number>>({});
  const [lastTriggeredInfo, setLastTriggeredInfo] = useState<string>(
    'Tap any bronze key, kettle, gong, or drumhead—or press Play Ensemble below.'
  );

  // Sequencer state
  const [selectedPatternId, setSelectedPatternId] = useState<string>(TRADITIONAL_PATTERNS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState<number>(TRADITIONAL_PATTERNS[0].defaultBpm);
  const [currentBeat, setCurrentBeat] = useState<number>(-1);

  // User phrase recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordedEvents, setRecordedEvents] = useState<RecordedEvent[]>([]);
  const [isPlayingRecording, setIsPlayingRecording] = useState(false);
  const recordStartRef = useRef<number>(0);
  const playbackTimersRef = useRef<number[]>([]);

  const notes: NoteDefinition[] = scale === 'slendro' ? SLENDRO_NOTES : PELOG_NOTES;
  const activePattern: TraditionalPattern =
    TRADITIONAL_PATTERNS.find((p) => p.id === selectedPatternId) ?? TRADITIONAL_PATTERNS[0];

  const flashPad = useCallback((padId: string) => {
    const stamp = Date.now();
    setActivePads((prev) => ({ ...prev, [padId]: stamp }));
    window.setTimeout(() => {
      setActivePads((prev) => {
        if (prev[padId] !== stamp) return prev;
        const copy = { ...prev };
        delete copy[padId];
        return copy;
      });
    }, 320);
  }, []);

  const recordIfActive = useCallback(
    (event: Omit<RecordedEvent, 'offsetMs'>) => {
      if (!isRecording) return;
      const offsetMs = Date.now() - recordStartRef.current;
      setRecordedEvents((prev) => [...prev, { ...event, offsetMs }]);
    },
    [isRecording]
  );

  const strikeSaron = useCallback(
    (note: NoteDefinition) => {
      gamelanAudio.playSaron(note.freqHz, style, 1);
      const padId = `saron-${note.cipher}`;
      flashPad(padId);
      setLastTriggeredInfo(
        `Saron Barung · ${note.name} (${note.cipher}) · ${note.freqHz.toFixed(1)} Hz`
      );
      recordIfActive({ type: 'saron', freqHz: note.freqHz, padId });
    },
    [flashPad, recordIfActive, style]
  );

  const strikeBonang = useCallback(
    (note: NoteDefinition, highOctave: boolean) => {
      gamelanAudio.playBonang(note.freqHz, style, highOctave);
      const padId = `bonang-${highOctave ? 'hi' : 'lo'}-${note.cipher}`;
      flashPad(padId);
      const displayHz = note.freqHz * (highOctave ? 2 : 1);
      setLastTriggeredInfo(
        `Bonang ${highOctave ? 'High Row' : 'Low Row'} · ${note.name} (${note.cipher}) · ${displayHz.toFixed(1)} Hz`
      );
      recordIfActive({ type: 'bonang', freqHz: displayHz, padId });
    },
    [flashPad, recordIfActive, style]
  );

  const strikeGong = useCallback(() => {
    gamelanAudio.playGongAgeng();
    flashPad('gong-ageng');
    setLastTriggeredInfo('Gong Ageng · 64.0 Hz Fundamental · Ombak Resonance');
    recordIfActive({ type: 'gong', padId: 'gong-ageng' });
  }, [flashPad, recordIfActive]);

  const strikeKempul = useCallback(
    (note: NoteDefinition) => {
      gamelanAudio.playKempul(note.freqHz);
      const padId = `kempul-${note.cipher}`;
      flashPad(padId);
      setLastTriggeredInfo(
        `Kempul · ${note.name} (${note.cipher}) · ${(note.freqHz * 0.35).toFixed(1)} Hz`
      );
      recordIfActive({ type: 'kempul', freqHz: note.freqHz, padId });
    },
    [flashPad, recordIfActive]
  );

  const strikeKenong = useCallback(
    (note: NoteDefinition) => {
      gamelanAudio.playKenong(note.freqHz);
      const padId = `kenong-${note.cipher}`;
      flashPad(padId);
      setLastTriggeredInfo(
        `Kenong · ${note.name} (${note.cipher}) · ${(note.freqHz * 0.5).toFixed(1)} Hz`
      );
      recordIfActive({ type: 'kenong', freqHz: note.freqHz, padId });
    },
    [flashPad, recordIfActive]
  );

  const strikeKendhang = useCallback(
    (stroke: 'dhung' | 'tak' | 'ketipung') => {
      gamelanAudio.playKendhang(stroke);
      const padId = `kendhang-${stroke}`;
      flashPad(padId);
      const labels = {
        dhung: 'Kendhang Dhung (Low Resonant Bass Head)',
        ketipung: 'Kendhang Ketipung (Mid Accent Tone)',
        tak: 'Kendhang Tak (Crisp Treble Slap)',
      };
      setLastTriggeredInfo(labels[stroke]);
      recordIfActive({ type: 'kendhang', drumStroke: stroke, padId });
    },
    [flashPad, recordIfActive]
  );

  // Resolve cipher token to active scale frequency
  const findNoteByCipher = useCallback(
    (cipher: string, targetScale: ScaleType): NoteDefinition | undefined => {
      const pool = targetScale === 'slendro' ? SLENDRO_NOTES : PELOG_NOTES;
      return pool.find((n) => n.cipher === cipher) ?? pool[0];
    },
    []
  );

  // Pattern selection syncs recommended scale/style/bpm
  const handleSelectPattern = (patternId: string) => {
    const pat = TRADITIONAL_PATTERNS.find((p) => p.id === patternId);
    if (!pat) return;
    setIsPlaying(false);
    setCurrentBeat(-1);
    setSelectedPatternId(patternId);
    setScale(pat.scale);
    setStyle(pat.style);
    setBpm(pat.defaultBpm);
  };

  // Live Ensemble Sequencer loop
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round((60 / bpm) * 1000);

    const runBeat = (beatIdx: number) => {
      setCurrentBeat(beatIdx);
      const pat = activePattern;

      // Balungan (Saron)
      const balunganCipher = pat.balungan[beatIdx];
      if (balunganCipher && balunganCipher !== '.') {
        const note = findNoteByCipher(balunganCipher, pat.scale);
        if (note) {
          gamelanAudio.playSaron(note.freqHz, pat.style, 1);
          flashPad(`saron-${note.cipher}`);
        }
      }

      // Bonang elaboration
      const bonangCipher = pat.bonang[beatIdx];
      if (bonangCipher && bonangCipher !== '.') {
        const note = findNoteByCipher(bonangCipher, pat.scale);
        if (note) {
          gamelanAudio.playBonang(note.freqHz, pat.style, beatIdx % 2 === 1);
          flashPad(`bonang-${beatIdx % 2 === 1 ? 'hi' : 'lo'}-${note.cipher}`);
        }
      }

      // Colotomic Gongs & Kenong
      if (pat.kenongBeats.includes(beatIdx)) {
        const targetNote = findNoteByCipher(
          pat.balungan[beatIdx] !== '.' ? pat.balungan[beatIdx] : '5',
          pat.scale
        );
        if (targetNote) {
          gamelanAudio.playKenong(targetNote.freqHz);
          flashPad(`kenong-${targetNote.cipher === '6' ? '6' : '5'}`);
        }
      }

      if (pat.kempulBeats.includes(beatIdx)) {
        const targetNote = findNoteByCipher(
          pat.balungan[beatIdx] !== '.' ? pat.balungan[beatIdx] : '3',
          pat.scale
        );
        if (targetNote) {
          gamelanAudio.playKempul(targetNote.freqHz);
          flashPad(`kempul-${targetNote.cipher === '5' ? '5' : '3'}`);
        }
      }

      if (pat.gongBeats.includes(beatIdx)) {
        gamelanAudio.playGongAgeng();
        flashPad('gong-ageng');
      }

      // Kendhang drum groove
      const drum = pat.kendhangPattern[beatIdx];
      if (drum && drum !== '.') {
        gamelanAudio.playKendhang(drum);
        flashPad(`kendhang-${drum}`);
      }
    };

    let step = currentBeat >= 0 ? (currentBeat + 1) % 16 : 0;
    runBeat(step);
    const id = window.setInterval(() => {
      step = (step + 1) % 16;
      runBeat(step);
    }, intervalMs);

    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, bpm, activePattern, findNoteByCipher, flashPad]);

  // Computer keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const key = e.key.toUpperCase();
      const saronIndex = ['A', 'S', 'D', 'F', 'G', 'H', 'J'].indexOf(key);
      if (saronIndex !== -1 && notes[saronIndex]) {
        strikeSaron(notes[saronIndex]);
        return;
      }

      const bonangIndex = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U'].indexOf(key);
      if (bonangIndex !== -1 && notes[bonangIndex]) {
        strikeBonang(notes[bonangIndex], false);
        return;
      }

      if (key === 'Z') strikeKempul(notes[2] ?? notes[0]);
      if (key === 'X') strikeGong();
      if (key === 'C') strikeKenong(notes[3] ?? notes[0]);
      if (key === 'N') strikeKendhang('dhung');
      if (key === 'M') strikeKendhang('tak');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [notes, strikeBonang, strikeGong, strikeKempul, strikeKendhang, strikeKenong, strikeSaron]);

  // Audio volume / mute sync
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    gamelanAudio.setMuted(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    gamelanAudio.setVolume(val);
    if (muted && val > 0) {
      setMuted(false);
      gamelanAudio.setMuted(false);
    }
  };

  // User Recording Controls
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setRecordedEvents([]);
      recordStartRef.current = Date.now();
      setIsRecording(true);
    }
  };

  const playUserRecording = () => {
    if (recordedEvents.length === 0) return;
    playbackTimersRef.current.forEach((t) => window.clearTimeout(t));
    playbackTimersRef.current = [];
    setIsPlayingRecording(true);

    let maxOffset = 0;
    recordedEvents.forEach((ev) => {
      if (ev.offsetMs > maxOffset) maxOffset = ev.offsetMs;
      const timer = window.setTimeout(() => {
        flashPad(ev.padId);
        if (ev.type === 'saron' && ev.freqHz) gamelanAudio.playSaron(ev.freqHz, style, 1);
        if (ev.type === 'bonang' && ev.freqHz) gamelanAudio.playBonang(ev.freqHz, style, false);
        if (ev.type === 'kenong' && ev.freqHz) gamelanAudio.playKenong(ev.freqHz);
        if (ev.type === 'kempul' && ev.freqHz) gamelanAudio.playKempul(ev.freqHz);
        if (ev.type === 'gong') gamelanAudio.playGongAgeng();
        if (ev.type === 'kendhang' && ev.drumStroke) gamelanAudio.playKendhang(ev.drumStroke);
      }, ev.offsetMs);
      playbackTimersRef.current.push(timer);
    });

    const endTimer = window.setTimeout(() => {
      setIsPlayingRecording(false);
    }, maxOffset + 450);
    playbackTimersRef.current.push(endTimer);
  };

  useEffect(() => {
    return () => {
      playbackTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const kenongNoteA = notes[3] ?? notes[0];
  const kenongNoteB = notes[4] ?? notes[notes.length - 1];
  const kempulNoteA = notes[2] ?? notes[0];
  const kempulNoteB = notes[3] ?? notes[0];

  return (
    <section id="simulator" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
              01 · Interactive Bronze Studio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Virtual Gamelan Simulator
            </h2>
            <p className="mt-2 text-stone-600 leading-relaxed">
              Click, tap, or use your keyboard to strike hammered bronze bars, bossed Bonang kettles,
              suspended gongs, and Kendhang drums synthesized live in your browser.
            </p>
          </div>

          {/* Tuning & Ensemble Voice Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center p-1 bg-[#EFE9DE] rounded-lg border border-[#E0D7C6]">
              <button
                type="button"
                onClick={() => setScale('slendro')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scale === 'slendro'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Sléndro (5-Tone)
              </button>
              <button
                type="button"
                onClick={() => setScale('pelog')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scale === 'pelog'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Pélog (7-Tone)
              </button>
            </div>

            <div className="inline-flex items-center p-1 bg-[#EFE9DE] rounded-lg border border-[#E0D7C6]">
              <button
                type="button"
                onClick={() => setStyle('javanese')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  style === 'javanese'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Javanese Keraton
              </button>
              <button
                type="button"
                onClick={() => setStyle('balinese')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  style === 'balinese'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Balinese Ombak
              </button>
            </div>
          </div>
        </div>

        {/* Main Pendopo Acoustic Stage */}
        <div className="rounded-2xl bg-[#181310] text-stone-100 border border-[#342A21] shadow-xl overflow-hidden">
          {/* Stage Utility Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 bg-[#211B16] border-b border-[#342A21]">
            <div className="text-xs sm:text-sm text-amber-200/90 font-mono-tabular truncate max-w-xl">
              {lastTriggeredInfo}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowKeyHints((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showKeyHints
                    ? 'bg-amber-900/40 border-amber-600/50 text-amber-200'
                    : 'bg-transparent border-[#3C3127] text-stone-400 hover:text-stone-200'
                }`}
              >
                <Keyboard className="w-3.5 h-3.5" />
                <span>Keys {showKeyHints ? 'On' : 'Off'}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                  className="p-1.5 rounded-md text-stone-300 hover:text-white hover:bg-[#2F2720] transition-colors cursor-pointer"
                >
                  {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  aria-label="Master volume"
                  className="w-20 accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Stage Interior */}
          <div className="p-5 sm:p-7 space-y-7">
            {/* Row 1: Colotomic Gongs & Kendhang */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Suspended Gong Rack */}
              <div className="lg:col-span-8 bg-[#221C17] border border-[#382D24] rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display text-base font-medium text-amber-100">
                      Gong Ageng, Kempul & Kenong
                    </h3>
                    <p className="text-xs text-stone-400">
                      Colotomic anchors marking cycle endings and phrase subdivisions
                    </p>
                  </div>
                  <span className="text-xs text-stone-400 font-mono-tabular">
                    {showKeyHints ? 'Keys: Z · X · C' : 'Colotomic Rack'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-center">
                  {/* Kempul 3 */}
                  <button
                    type="button"
                    onClick={() => strikeKempul(kempulNoteA)}
                    className={`relative group flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer min-h-[116px] ${
                      activePads[`kempul-${kempulNoteA.cipher}`]
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.97]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 via-amber-700 to-amber-950 border-2 border-amber-400/50 flex items-center justify-center shadow-md">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 border border-amber-900" />
                      {activePads[`kempul-${kempulNoteA.cipher}`] && (
                        <span className="absolute inset-0 rounded-full border-2 border-amber-300 animate-bronze-ripple" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-medium text-stone-200">
                      Kempul {kempulNoteA.cipher}
                    </span>
                    {showKeyHints && (
                      <span className="text-[11px] font-mono-tabular text-amber-400/80">Z</span>
                    )}
                  </button>

                  {/* Kempul 5 */}
                  <button
                    type="button"
                    onClick={() => strikeKempul(kempulNoteB)}
                    className={`relative group flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer min-h-[116px] ${
                      activePads[`kempul-${kempulNoteB.cipher}`]
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.97]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 via-amber-700 to-amber-950 border-2 border-amber-400/50 flex items-center justify-center shadow-md">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 border border-amber-900" />
                      {activePads[`kempul-${kempulNoteB.cipher}`] && (
                        <span className="absolute inset-0 rounded-full border-2 border-amber-300 animate-bronze-ripple" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-medium text-stone-200">
                      Kempul {kempulNoteB.cipher}
                    </span>
                  </button>

                  {/* Central Gong Ageng */}
                  <button
                    type="button"
                    onClick={strikeGong}
                    className={`relative col-span-2 sm:col-span-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer min-h-[132px] ${
                      activePads['gong-ageng']
                        ? 'bg-amber-900/50 border-amber-300 scale-[0.97]'
                        : 'bg-[#17120E] border-amber-700/40 hover:border-amber-500'
                    }`}
                  >
                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 via-amber-700 to-stone-900 border-2 border-amber-300/60 flex items-center justify-center shadow-lg">
                      <div className="w-12 h-12 rounded-full border border-amber-200/30 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800 border border-amber-950" />
                      </div>
                      {activePads['gong-ageng'] && (
                        <span className="absolute inset-0 rounded-full border-2 border-amber-200 animate-bronze-ripple" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-semibold text-amber-200">Gong Ageng</span>
                    {showKeyHints && (
                      <span className="text-[11px] font-mono-tabular text-amber-400/90">X</span>
                    )}
                  </button>

                  {/* Kenong A */}
                  <button
                    type="button"
                    onClick={() => strikeKenong(kenongNoteA)}
                    className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer min-h-[116px] ${
                      activePads[`kenong-${kenongNoteA.cipher}`]
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.97]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-b from-amber-400 to-amber-800 border-2 border-amber-300/40 flex items-center justify-center shadow-md">
                      <div className="w-4 h-4 rounded-full bg-amber-200/90 border border-amber-900" />
                      {activePads[`kenong-${kenongNoteA.cipher}`] && (
                        <span className="absolute inset-0 rounded-full border-2 border-amber-300 animate-bronze-ripple" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-medium text-stone-200">
                      Kenong {kenongNoteA.cipher}
                    </span>
                    {showKeyHints && (
                      <span className="text-[11px] font-mono-tabular text-amber-400/80">C</span>
                    )}
                  </button>

                  {/* Kenong B */}
                  <button
                    type="button"
                    onClick={() => strikeKenong(kenongNoteB)}
                    className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer min-h-[116px] ${
                      activePads[`kenong-${kenongNoteB.cipher}`]
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.97]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-b from-amber-400 to-amber-800 border-2 border-amber-300/40 flex items-center justify-center shadow-md">
                      <div className="w-4 h-4 rounded-full bg-amber-200/90 border border-amber-900" />
                      {activePads[`kenong-${kenongNoteB.cipher}`] && (
                        <span className="absolute inset-0 rounded-full border-2 border-amber-300 animate-bronze-ripple" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-medium text-stone-200">
                      Kenong {kenongNoteB.cipher}
                    </span>
                  </button>
                </div>
              </div>

              {/* Kendhang Drum Section */}
              <div className="lg:col-span-4 bg-[#221C17] border border-[#382D24] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display text-base font-medium text-amber-100">Kendhang</h3>
                    <p className="text-xs text-stone-400">Tempo & rhythmic conductor</p>
                  </div>
                  <span className="text-xs text-stone-400 font-mono-tabular">
                    {showKeyHints ? 'Keys: N · M' : 'Drums'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 flex-1 items-center">
                  <button
                    type="button"
                    onClick={() => strikeKendhang('dhung')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer h-full min-h-[112px] ${
                      activePads['kendhang-dhung']
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.96]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#DFCFAF] border-4 border-[#6B4423] shadow-inner flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-[#B99E72]/70" />
                    </div>
                    <span className="mt-2 text-xs font-medium text-stone-200">Dhung</span>
                    <span className="text-[11px] text-stone-400">
                      {showKeyHints ? 'Bass · N' : 'Bass'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => strikeKendhang('ketipung')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer h-full min-h-[112px] ${
                      activePads['kendhang-ketipung']
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.96]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#E5D7BC] border-4 border-[#6B4423] shadow-inner" />
                    <span className="mt-2 text-xs font-medium text-stone-200">Ketipung</span>
                    <span className="text-[11px] text-stone-400">Mid</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => strikeKendhang('tak')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 cursor-pointer h-full min-h-[112px] ${
                      activePads['kendhang-tak']
                        ? 'bg-amber-900/40 border-amber-400 scale-[0.96]'
                        : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#EFE5D0] border-[3px] border-[#6B4423] shadow-inner" />
                    <span className="mt-2 text-xs font-medium text-stone-200">Tak</span>
                    <span className="text-[11px] text-stone-400">
                      {showKeyHints ? 'Slap · M' : 'Slap'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: Bonang Barung Double-Row Kettles */}
            <div className="bg-[#221C17] border border-[#382D24] rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-base font-medium text-amber-100">
                    Bonang Barung ({scale === 'slendro' ? 'Sléndro' : 'Pélog'})
                  </h3>
                  <p className="text-xs text-stone-400">
                    Upper octave (Penembung) &amp; lower octave (Brung) bossed bronze kettles
                  </p>
                </div>
                {showKeyHints && (
                  <span className="text-xs font-mono-tabular text-stone-400">
                    Lower Row Keys: Q · W · E · R · T · Y · U
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {/* High octave row */}
                <div className="grid grid-cols-7 gap-2 sm:gap-3">
                  {notes.map((note) => {
                    const padId = `bonang-hi-${note.cipher}`;
                    const active = Boolean(activePads[padId]);
                    return (
                      <button
                        key={padId}
                        type="button"
                        onClick={() => strikeBonang(note, true)}
                        className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-amber-900/50 border-amber-300 scale-[0.96]'
                            : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                        }`}
                      >
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-300 via-amber-600 to-amber-900 border border-amber-300/60 flex items-center justify-center shadow">
                          <div className="w-3.5 h-3.5 rounded-full bg-amber-100/90" />
                        </div>
                        <span className="mt-1.5 text-[11px] font-mono-tabular text-amber-200">
                          {note.cipher}˙
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Low octave row */}
                <div className="grid grid-cols-7 gap-2 sm:gap-3">
                  {notes.map((note, idx) => {
                    const padId = `bonang-lo-${note.cipher}`;
                    const active = Boolean(activePads[padId]);
                    const shortcut = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U'][idx];
                    return (
                      <button
                        key={padId}
                        type="button"
                        onClick={() => strikeBonang(note, false)}
                        className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-amber-900/50 border-amber-300 scale-[0.96]'
                            : 'bg-[#191410] border-[#382D24] hover:border-amber-600/60'
                        }`}
                      >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-amber-400 via-amber-700 to-amber-950 border border-amber-400/50 flex items-center justify-center shadow">
                          <div className="w-4 h-4 rounded-full bg-amber-200/90" />
                        </div>
                        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-mono-tabular">
                          <span className="text-stone-200">{note.cipher}</span>
                          {showKeyHints && <span className="text-amber-400/75">{shortcut}</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Row 3: Saron Barung 7-Key Bronze Metallophone */}
            <div className="bg-[#221C17] border border-[#382D24] rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-base font-medium text-amber-100">
                    Saron Barung — Nuclear Melody (Balungan)
                  </h3>
                  <p className="text-xs text-stone-400">
                    Seven hammered bronze keys arranged from low pitch (left) to high pitch (right)
                  </p>
                </div>
                {showKeyHints && (
                  <span className="text-xs font-mono-tabular text-stone-400">
                    Keyboard: A · S · D · F · G · H · J
                  </span>
                )}
              </div>

              <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-b from-[#3A2719] to-[#261910] border border-[#4D3624]">
                <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end">
                  {notes.map((note, idx) => {
                    const padId = `saron-${note.cipher}`;
                    const active = Boolean(activePads[padId]);
                    // Traditional Saron bars taper slightly in height from low to high
                    const barHeightClasses = [
                      'h-36 sm:h-44',
                      'h-34 sm:h-42',
                      'h-32 sm:h-40',
                      'h-31 sm:h-38',
                      'h-30 sm:h-36',
                      'h-28 sm:h-34',
                      'h-27 sm:h-32',
                    ][idx];

                    return (
                      <button
                        key={padId}
                        type="button"
                        onClick={() => strikeSaron(note)}
                        className={`relative flex flex-col items-center justify-between py-3 px-1.5 rounded-lg border-t-2 transition-all duration-100 cursor-pointer select-none ${barHeightClasses} ${
                          active
                            ? 'bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 border-amber-100 text-stone-950 scale-[0.97] shadow-[0_0_20px_rgba(245,158,11,0.45)]'
                            : 'bg-gradient-to-b from-[#D49B42] via-[#A97125] to-[#734912] border-amber-200/60 text-stone-950 hover:from-[#E3AC52] hover:via-[#B87D2B]'
                        }`}
                      >
                        {/* Top bronze pin */}
                        <span className="w-2 h-2 rounded-full bg-stone-900/70 border border-amber-200/40" />

                        <div className="flex flex-col items-center text-center">
                          <span className="font-mono-tabular text-lg sm:text-xl font-bold leading-none">
                            {note.cipher}
                          </span>
                          <span className="mt-1 text-[11px] font-semibold tracking-tight opacity-85">
                            {note.shortName}
                          </span>
                        </div>

                        <div className="flex flex-col items-center gap-1">
                          {showKeyHints && (
                            <span className="px-1.5 py-0.5 rounded bg-stone-950/25 text-[10px] font-mono-tabular font-semibold">
                              {note.keyHint}
                            </span>
                          )}
                          {/* Bottom bronze pin */}
                          <span className="w-2 h-2 rounded-full bg-stone-900/70 border border-amber-200/40" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Row 4: Guided Ensemble Sequencer + User Recorder */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 border-t border-[#342A21]">
              {/* Traditional Ensemble Sequencer */}
              <div className="lg:col-span-8 bg-[#211B16] border border-[#342A21] rounded-xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-base font-medium text-amber-100">
                      Guided Ensemble Player
                    </h3>
                    <p className="text-xs text-stone-400">{activePattern.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Choose traditional piece"
                      value={selectedPatternId}
                      onChange={(e) => handleSelectPattern(e.target.value)}
                      className="bg-[#181310] border border-[#3D3228] text-stone-100 text-xs rounded-lg px-3 py-2 cursor-pointer"
                    >
                      {TRADITIONAL_PATTERNS.map((pat) => (
                        <option key={pat.id} value={pat.id}>
                          {pat.name} ({pat.scale === 'slendro' ? 'Sléndro' : 'Pélog'})
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isPlaying ? 'Pause' : 'Play Ensemble'}</span>
                    </button>

                    {isPlaying && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setCurrentBeat(-1);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#2B231C] hover:bg-[#382E25] text-stone-200 text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Square className="w-3 h-3" />
                        <span>Stop</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Tempo slider */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <label className="flex items-center gap-3 text-xs text-stone-300">
                    <span>Tempo:</span>
                    <input
                      type="range"
                      min={50}
                      max={150}
                      step={2}
                      value={bpm}
                      onChange={(e) => setBpm(Number(e.target.value))}
                      className="w-36 accent-amber-500 cursor-pointer"
                    />
                    <span className="font-mono-tabular text-amber-300 font-medium w-16">
                      {bpm} BPM
                    </span>
                  </label>
                  <span className="text-xs text-stone-400">
                    {activePattern.form}
                  </span>
                </div>

                {/* 16-Beat Kepatihan Cipher Strip */}
                <div className="grid grid-cols-8 sm:grid-cols-16 gap-1.5">
                  {activePattern.balungan.map((cipher, beatIdx) => {
                    const isCurrent = currentBeat === beatIdx;
                    const isGong = activePattern.gongBeats.includes(beatIdx);
                    const isKenong = activePattern.kenongBeats.includes(beatIdx);
                    const isKempul = activePattern.kempulBeats.includes(beatIdx);
                    return (
                      <div
                        key={beatIdx}
                        className={`flex flex-col items-center justify-between py-2 px-1 rounded-lg border text-center transition-colors ${
                          isCurrent
                            ? 'bg-amber-500 text-stone-950 border-amber-200 font-bold'
                            : 'bg-[#17120E] text-stone-200 border-[#2F261F]'
                        }`}
                      >
                        <span className="text-[10px] font-mono-tabular opacity-60">
                          {beatIdx + 1}
                        </span>
                        <span className="text-sm font-mono-tabular my-0.5">{cipher}</span>
                        <span className="text-[9px] font-mono-tabular uppercase tracking-tight">
                          {isGong ? 'G' : isKenong ? 'N' : isKempul ? 'P' : '·'}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[11px] text-stone-400 font-mono-tabular">
                  Markers: G = Gong Ageng · N = Kenong · P = Kempul · Improvise freely on the keys while playing
                </p>
              </div>

              {/* Personal Phrase Recorder */}
              <div className="lg:col-span-4 bg-[#211B16] border border-[#342A21] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-medium text-amber-100">
                    Your Phrase Recorder
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Record your own melodic notes on any instrument and play them back.
                  </p>
                </div>

                <div className="my-4 p-3 rounded-lg bg-[#17120E] border border-[#2F261F] flex items-center justify-between">
                  <span className="text-xs text-stone-300">Captured notes</span>
                  <span className="font-mono-tabular text-sm font-semibold text-amber-300">
                    {recordedEvents.length}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isRecording
                        ? 'bg-rose-600 hover:bg-rose-500 text-white'
                        : 'bg-[#2C241D] hover:bg-[#3A2F26] text-stone-100 border border-[#44372D]'
                    }`}
                  >
                    <CircleDot className="w-3.5 h-3.5" />
                    <span>{isRecording ? 'Stop Recording' : 'Record'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={recordedEvents.length === 0 || isRecording || isPlayingRecording}
                    onClick={playUserRecording}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-stone-950 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isPlayingRecording ? 'Playing...' : 'Playback'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={recordedEvents.length === 0}
                    onClick={() => setRecordedEvents([])}
                    aria-label="Clear recording"
                    className="p-2 rounded-lg bg-[#2C241D] hover:bg-[#3A2F26] disabled:opacity-40 text-stone-300 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
