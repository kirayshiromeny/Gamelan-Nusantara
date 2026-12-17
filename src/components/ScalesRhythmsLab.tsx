import { useEffect, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import {
  gamelanAudio,
  PELOG_NOTES,
  ScaleType,
  SLENDRO_NOTES,
} from '../audio/gamelanAudio';

const WESTERN_12TET_CENTS = [0, 200, 400, 500, 700, 900, 1100];

export function ScalesRhythmsLab() {
  // Interactive Scale Explorer state
  const [activeScale, setActiveScale] = useState<ScaleType>('slendro');
  const [selectedNoteCipher, setSelectedNoteCipher] = useState<string>('1');

  // Colotomic Cycle Explorer state
  const [cyclePlaying, setCyclePlaying] = useState(false);
  const [cycleBeat, setCycleBeat] = useState<number>(0);
  const [iramaMode, setIramaMode] = useState<'lancar' | 'tanggung'>('lancar');
  const [layers, setLayers] = useState({
    balungan: true,
    kenong: true,
    kempul: true,
    gong: true,
    kendhang: true,
  });

  const scaleNotes = activeScale === 'slendro' ? SLENDRO_NOTES.slice(0, 5) : PELOG_NOTES;
  const activeNote =
    scaleNotes.find((n) => n.cipher === selectedNoteCipher) ?? scaleNotes[0];

  const handleScaleSwitch = (next: ScaleType) => {
    setActiveScale(next);
    setSelectedNoteCipher('1');
  };

  // Live 16-beat Gongan colotomic cycle audio loop
  useEffect(() => {
    if (!cyclePlaying) return;
    const stepMs = iramaMode === 'lancar' ? 460 : 680;
    const melodyCiphers = ['3', '5', '6', '5', '3', '5', '6', '5', '6', '5', '3', '2', '3', '5', '6', '1̇'];

    let step = cycleBeat;
    const tick = (beat: number) => {
      setCycleBeat(beat);

      if (layers.balungan) {
        const c = melodyCiphers[beat];
        const note = SLENDRO_NOTES.find((n) => n.cipher === c) ?? SLENDRO_NOTES[0];
        gamelanAudio.playSaron(note.freqHz, 'javanese', 1);
      }

      if (layers.kenong && [3, 7, 11, 15].includes(beat)) {
        gamelanAudio.playKenong(SLENDRO_NOTES[3].freqHz);
      }

      if (layers.kempul && [1, 5, 9, 13].includes(beat)) {
        gamelanAudio.playKempul(SLENDRO_NOTES[2].freqHz);
      }

      if (layers.gong && beat === 15) {
        gamelanAudio.playGongAgeng();
      }

      if (layers.kendhang) {
        if (beat % 4 === 0) gamelanAudio.playKendhang('dhung');
        else if (beat % 4 === 2) gamelanAudio.playKendhang('tak');
      }
    };

    tick(step);
    const id = window.setInterval(() => {
      step = (step + 1) % 16;
      tick(step);
    }, stepMs);

    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cyclePlaying, iramaMode, layers]);

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="theory" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
            03 · Scales &amp; Colotomic Cycles
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
            How Gamelan Tuning &amp; Rhythm Work
          </h2>
          <p className="mt-2 text-stone-600 leading-relaxed">
            Gamelan music uses non-Western tuning systems (larasan) and circular colotomic cycles
            (gongan) rather than linear measures. Explore both interactively below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Interactive Larasan Scale Visualizer */}
          <div className="lg:col-span-6 bg-white border border-[#E4DDD0] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-stone-900">
                    Larasan Scale Explorer
                  </h3>
                  <p className="text-xs text-stone-500">
                    Compare pitch intervals in cents (1 octave = 1200¢)
                  </p>
                </div>

                <div className="inline-flex items-center p-1 bg-[#F2ECE1] rounded-lg border border-[#E2D9C8]">
                  <button
                    type="button"
                    onClick={() => handleScaleSwitch('slendro')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeScale === 'slendro'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Sléndro (5)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScaleSwitch('pelog')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeScale === 'pelog'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Pélog (7)
                  </button>
                </div>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed mb-6">
                {activeScale === 'slendro'
                  ? 'Sléndro divides the octave into five nearly equidistant steps (~240 cents apart), creating an open, serene sound without sharp leading-tone tension.'
                  : 'Pélog divides the octave into seven asymmetric intervals combining narrow (~135¢) and wide (~270¢) leaps, giving melodies expressive contrast and longing.'}
              </p>

              {/* Cents Pitch Ruler */}
              <div className="mb-6">
                <div className="flex justify-between text-[11px] font-mono-tabular text-stone-500 mb-2">
                  <span>0¢</span>
                  <span>300¢</span>
                  <span>600¢</span>
                  <span>900¢</span>
                  <span>1200¢</span>
                </div>

                {/* Gamelan pitch track */}
                <div className="relative h-14 rounded-lg bg-[#FAF8F4] border border-[#E4DDD0] px-2 flex items-center">
                  <div className="absolute left-3 right-3 h-px bg-stone-300" />
                  {scaleNotes.map((n) => {
                    const leftPct = Math.min(96, Math.max(4, (n.cents / 1200) * 92 + 4));
                    const isSelected = activeNote.cipher === n.cipher;
                    return (
                      <button
                        key={n.cipher}
                        type="button"
                        onClick={() => {
                          setSelectedNoteCipher(n.cipher);
                          gamelanAudio.playSaron(n.freqHz, 'javanese', 1);
                        }}
                        style={{ left: `${leftPct}%` }}
                        className={`absolute -translate-x-1/2 w-8 h-8 rounded-full font-mono-tabular text-xs font-semibold border transition-transform cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? 'bg-amber-700 text-white border-amber-900 scale-110 shadow-sm z-10'
                            : 'bg-amber-100 text-amber-950 border-amber-300 hover:scale-105'
                        }`}
                        title={`${n.name} (${n.cents} cents)`}
                      >
                        {n.cipher}
                      </button>
                    );
                  })}
                </div>

                {/* Western 12-TET Reference Track */}
                <div className="relative h-9 mt-2 rounded-lg bg-stone-100 border border-stone-200 px-2 flex items-center">
                  <span className="text-[10px] text-stone-500 font-medium z-10 bg-stone-100 pr-2">
                    Western Major Ref
                  </span>
                  {WESTERN_12TET_CENTS.map((c, i) => {
                    const leftPct = (c / 1200) * 92 + 4;
                    return (
                      <span
                        key={i}
                        style={{ left: `${leftPct}%` }}
                        className="absolute -translate-x-1/2 w-2 h-2 rounded-full bg-stone-400"
                        title={`Western Major step: ${c} cents`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Selected Note Inspection Card */}
              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E4DDD0] grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-[11px] text-stone-500">Kepatihan</div>
                  <div className="font-mono-tabular text-lg font-semibold text-stone-900 mt-0.5">
                    {activeNote.cipher} · {activeNote.shortName}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-stone-500">Interval</div>
                  <div className="font-mono-tabular text-lg font-semibold text-amber-800 mt-0.5">
                    {activeNote.cents}¢
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-stone-500">Frequency</div>
                  <div className="font-mono-tabular text-lg font-semibold text-stone-900 mt-0.5">
                    {activeNote.freqHz.toFixed(1)} Hz
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
              <span className="text-xs text-stone-500">
                Click any degree dot above to hear its exact bronze pitch.
              </span>
              <button
                type="button"
                onClick={() => gamelanAudio.playScalePreview(activeScale, 'javanese')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play Ascending Scale</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Interactive Colotomic Cycle Wheel */}
          <div className="lg:col-span-6 bg-white border border-[#E4DDD0] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-stone-900">
                    16-Beat Gongan Cycle
                  </h3>
                  <p className="text-xs text-stone-500">
                    Toggle ensemble layers to hear how colotomic rhythm nests together
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCyclePlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {cyclePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{cyclePlaying ? 'Pause Cycle' : 'Play Cycle'}</span>
                </button>
              </div>

              {/* Circular 16-beat Gongan SVG Wheel */}
              <div className="flex flex-col sm:flex-row items-center gap-6 my-4">
                <div className="relative w-56 h-56 shrink-0">
                  <svg viewBox="0 0 220 220" className="w-full h-full">
                    <circle cx="110" cy="110" r="88" fill="none" stroke="#E4DDD0" strokeWidth="2" />
                    <circle cx="110" cy="110" r="56" fill="none" stroke="#EFE9DE" strokeWidth="1.5" />

                    {/* Center Gong indicator */}
                    <circle
                      cx="110"
                      cy="110"
                      r="26"
                      fill={cyclePlaying && cycleBeat === 15 ? '#B45309' : '#FAF8F4'}
                      stroke="#B45309"
                      strokeWidth="2"
                    />
                    <text
                      x="110"
                      y="107"
                      textAnchor="middle"
                      className="text-[10px] font-semibold"
                      fill={cyclePlaying && cycleBeat === 15 ? '#FFFFFF' : '#78350F'}
                    >
                      Beat {cycleBeat + 1}
                    </text>
                    <text
                      x="110"
                      y="121"
                      textAnchor="middle"
                      className="text-[9px]"
                      fill={cyclePlaying && cycleBeat === 15 ? '#FDE68A' : '#78716C'}
                    >
                      {cycleBeat === 15
                        ? 'GONG'
                        : [3, 7, 11].includes(cycleBeat)
                          ? 'KENONG'
                          : [1, 5, 9, 13].includes(cycleBeat)
                            ? 'KEMPUL'
                            : 'BALUNGAN'}
                    </text>

                    {/* 16 beat nodes around the circle (Beat 16/Gong at top 12 o'clock) */}
                    {Array.from({ length: 16 }).map((_, idx) => {
                      const angleDeg = ((idx + 1) / 16) * 360 - 90;
                      const rad = (angleDeg * Math.PI) / 180;
                      const x = 110 + 88 * Math.cos(rad);
                      const y = 110 + 88 * Math.sin(rad);

                      const isActive = cyclePlaying && cycleBeat === idx;
                      const isGong = idx === 15;
                      const isKenong = [3, 7, 11].includes(idx);
                      const isKempul = [1, 5, 9, 13].includes(idx);

                      const fill = isActive
                        ? '#1C1917'
                        : isGong
                          ? '#B45309'
                          : isKenong
                            ? '#1E3A5F'
                            : isKempul
                              ? '#D97706'
                              : '#FFFFFF';
                      const textColor = isActive || isGong || isKenong ? '#FFFFFF' : '#44403C';

                      return (
                        <g
                          key={idx}
                          onClick={() => {
                            setCycleBeat(idx);
                            if (isGong) gamelanAudio.playGongAgeng();
                            else if (isKenong) gamelanAudio.playKenong(SLENDRO_NOTES[3].freqHz);
                            else if (isKempul) gamelanAudio.playKempul(SLENDRO_NOTES[2].freqHz);
                            else gamelanAudio.playSaron(SLENDRO_NOTES[idx % 5].freqHz, 'javanese', 1);
                          }}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={x}
                            cy={y}
                            r={isGong ? 13 : isKenong ? 11 : 9.5}
                            fill={fill}
                            stroke={isActive ? '#F59E0B' : '#D6CEBE'}
                            strokeWidth={isActive ? 2.5 : 1.5}
                          />
                          <text
                            x={x}
                            y={y + 3.2}
                            textAnchor="middle"
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="600"
                            fill={textColor}
                          >
                            {idx + 1}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Interactive Layer Toggles & Irama Control */}
                <div className="flex-1 w-full space-y-3">
                  <div className="text-xs font-medium text-stone-700 mb-1">
                    Active Colotomic Layers
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { key: 'gong', label: 'Gong Ageng (16)' },
                        { key: 'kenong', label: 'Kenong (4,8,12,16)' },
                        { key: 'kempul', label: 'Kempul (2,6,10,14)' },
                        { key: 'balungan', label: 'Balungan Saron' },
                        { key: 'kendhang', label: 'Kendhang Pulse' },
                      ] as const
                    ).map((layer) => (
                      <button
                        key={layer.key}
                        type="button"
                        onClick={() => toggleLayer(layer.key)}
                        className={`px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                          layers[layer.key]
                            ? 'bg-amber-50 border-amber-700/40 text-amber-950'
                            : 'bg-stone-50 border-stone-200 text-stone-400'
                        }`}
                      >
                        {layers[layer.key] ? 'On · ' : 'Off · '}
                        {layer.label}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <div className="text-xs font-medium text-stone-700 mb-1.5">
                      Irama Tempo Density
                    </div>
                    <div className="inline-flex items-center p-1 bg-[#F2ECE1] rounded-lg border border-[#E2D9C8]">
                      <button
                        type="button"
                        onClick={() => setIramaMode('lancar')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          iramaMode === 'lancar'
                            ? 'bg-white text-stone-900 shadow-sm'
                            : 'text-stone-600'
                        }`}
                      >
                        Irama I (Lancar · Fast)
                      </button>
                      <button
                        type="button"
                        onClick={() => setIramaMode('tanggung')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          iramaMode === 'tanggung'
                            ? 'bg-white text-stone-900 shadow-sm'
                            : 'text-stone-600'
                        }`}
                      >
                        Irama II (Tanggung · Spacious)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 text-xs text-stone-500">
              In Javanese aesthetics, beat 16 (Gong Ageng) is the moment of arrival—phrases lead
              toward the gong rather than starting away from beat 1.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
