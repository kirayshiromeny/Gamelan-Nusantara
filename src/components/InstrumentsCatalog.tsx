import { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { gamelanAudio, SLENDRO_NOTES } from '../audio/gamelanAudio';
import { InstrumentItem, INSTRUMENTS } from '../data/gamelanData';
import { InstrumentIllustration } from './InstrumentIllustration';
import { SafeImage } from './SafeImage';

const CATEGORIES = [
  'All',
  'Metallophones',
  'Gongs & Kettles',
  'Membranophones',
  'Strings & Winds',
] as const;

export function InstrumentsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeInstrument, setActiveInstrument] = useState<InstrumentItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? INSTRUMENTS
      : INSTRUMENTS.filter((item) => item.category === selectedCategory);

  const playInstrumentDemo = (item: InstrumentItem) => {
    setPlayingId(item.id);
    window.setTimeout(() => setPlayingId((cur) => (cur === item.id ? null : cur)), 650);

    switch (item.soundKey) {
      case 'gong':
        gamelanAudio.playGongAgeng();
        break;
      case 'saron':
        gamelanAudio.playSaron(SLENDRO_NOTES[2].freqHz, 'javanese', 1);
        window.setTimeout(() => gamelanAudio.playSaron(SLENDRO_NOTES[3].freqHz, 'javanese', 1), 220);
        break;
      case 'bonang':
        gamelanAudio.playBonang(SLENDRO_NOTES[1].freqHz, 'javanese', false);
        window.setTimeout(() => gamelanAudio.playBonang(SLENDRO_NOTES[4].freqHz, 'javanese', true), 190);
        break;
      case 'kendhang':
        gamelanAudio.playKendhang('dhung');
        window.setTimeout(() => gamelanAudio.playKendhang('tak'), 200);
        break;
      case 'kenong':
        gamelanAudio.playKenong(SLENDRO_NOTES[3].freqHz);
        break;
      case 'gender':
        gamelanAudio.playGender(SLENDRO_NOTES[0].freqHz);
        window.setTimeout(() => gamelanAudio.playGender(SLENDRO_NOTES[3].freqHz), 180);
        break;
      case 'kempul':
        gamelanAudio.playKempul(SLENDRO_NOTES[2].freqHz);
        break;
      case 'suling':
        gamelanAudio.playSuling(SLENDRO_NOTES[2].freqHz);
        break;
    }
  };

  return (
    <section id="instruments" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#F4EFE6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
              02 · Ensemble Organology
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Traditional Gamelan Instruments
            </h2>
            <p className="mt-2 text-stone-600 leading-relaxed">
              Each instrument fulfills a distinct structural role—from the skeletal nuclear melody to
              the breath of bamboo flutes and the sacred punctuation of hanging gongs.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE2D4] rounded-lg border border-[#DDD3C1]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Instrument Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E4DDD0] rounded-xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] bg-[#EFE9DE] overflow-hidden border-b border-[#EAE3D5]">
                  {item.image ? (
                    <SafeImage
                      src={item.image}
                      alt={`${item.name} traditional Indonesian gamelan instrument`}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <InstrumentIllustration type={item.svgType} />
                  )}
                </div>

                <div className="p-5">
                  <div className="text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 truncate">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.origin}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-stone-900">{item.name}</h3>
                  <p className="text-xs font-medium text-amber-800 mt-0.5">{item.javaneseRole}</p>
                  <p className="mt-3 text-sm text-stone-600 leading-relaxed">{item.summary}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => playInstrumentDemo(item)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playingId === item.id
                      ? 'bg-amber-700 border-amber-700 text-white'
                      : 'bg-[#FAF8F4] border-[#DED5C5] text-stone-800 hover:border-amber-700 hover:text-amber-900'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{playingId === item.id ? 'Sounding...' : 'Hear Solo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveInstrument(item)}
                  className="text-xs font-medium text-stone-700 hover:text-amber-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Read Details
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Instrument Museum Detail Modal */}
        {activeInstrument && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="instrument-modal-title"
            onClick={() => setActiveInstrument(null)}
          >
            <div
              className="bg-[#FAF8F4] border border-[#DDD4C3] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-5">
                <div className="sm:col-span-2 bg-[#EFE9DE] min-h-[220px]">
                  {activeInstrument.image ? (
                    <SafeImage
                      src={activeInstrument.image}
                      alt={activeInstrument.name}
                      fallbackTitle={activeInstrument.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <InstrumentIllustration type={activeInstrument.svgType} />
                  )}
                </div>

                <div className="sm:col-span-3 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-stone-500">
                          {activeInstrument.category} · {activeInstrument.origin}
                        </p>
                        <h3
                          id="instrument-modal-title"
                          className="font-display text-2xl font-semibold text-stone-900 mt-1"
                        >
                          {activeInstrument.name}
                        </h3>
                        <p className="text-xs font-medium text-amber-800 mt-0.5">
                          {activeInstrument.javaneseRole}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveInstrument(null)}
                        aria-label="Close detail dialog"
                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                      {activeInstrument.description}
                    </p>

                    <dl className="mt-5 divide-y divide-[#E4DDD0] border-y border-[#E4DDD0] text-xs">
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-stone-500 shrink-0">Craft Material</dt>
                        <dd className="text-stone-900 font-medium text-right">
                          {activeInstrument.material}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-stone-500 shrink-0">Tuning</dt>
                        <dd className="text-stone-900 font-medium text-right">
                          {activeInstrument.tuning}
                        </dd>
                      </div>
                      <div className="py-2.5">
                        <dt className="text-stone-500 mb-1">Playing Technique</dt>
                        <dd className="text-stone-700 leading-relaxed">
                          {activeInstrument.technique}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => playInstrumentDemo(activeInstrument)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Listen to Instrument</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
