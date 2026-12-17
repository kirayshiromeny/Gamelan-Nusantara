import { useState } from 'react';
import { Maximize2, Volume2, X } from 'lucide-react';
import { gamelanAudio, SLENDRO_NOTES } from '../audio/gamelanAudio';
import { GALLERY_ITEMS, GalleryItem } from '../data/gamelanData';
import { SafeImage } from './SafeImage';

const REGIONS = ['All', 'Java', 'Bali', 'Sunda', 'Contemporary'] as const;

export function CulturalGallery() {
  const [regionFilter, setRegionFilter] = useState<(typeof REGIONS)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    regionFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.region === regionFilter);

  const playGallerySample = (demo: GalleryItem['soundDemo']) => {
    if (demo === 'gong') {
      gamelanAudio.playGongAgeng();
    } else if (demo === 'slendro') {
      gamelanAudio.playScalePreview('slendro', 'javanese');
    } else if (demo === 'pelog') {
      gamelanAudio.playScalePreview('pelog', 'balinese');
    } else {
      gamelanAudio.playKendhang('dhung');
      window.setTimeout(() => gamelanAudio.playKendhang('tak'), 190);
      window.setTimeout(() => gamelanAudio.playSaron(SLENDRO_NOTES[2].freqHz, 'javanese', 1), 360);
    }
  };

  return (
    <section id="gallery" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
              05 · Cultural Exhibition
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Performances &amp; Living Heritage Gallery
            </h2>
            <p className="mt-2 text-stone-600 leading-relaxed">
              Scenes from court pendopos, Balinese temple courtyards, bronze smithing forges, and
              contemporary world stages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9DE] rounded-lg border border-[#E0D7C6]">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regionFilter === region
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Curatorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group bg-white border border-[#E4DDD0] rounded-xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EFE9DE] overflow-hidden border-b border-[#EAE3D5]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="absolute top-3 right-3 p-2 rounded-lg bg-stone-950/65 hover:bg-stone-950/85 text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5">
                  <div className="text-xs text-stone-500 flex items-center gap-1.5 mb-1.5">
                    <span>{item.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <figcaption className="text-xs font-display italic text-stone-500 mt-1">
                    {item.caption}
                  </figcaption>
                  <p className="mt-3 text-sm text-stone-600 leading-relaxed">{item.context}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => playGallerySample(item.soundDemo)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 hover:text-amber-950 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Hear Acoustic Ambience</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="text-xs font-medium text-stone-600 hover:text-stone-900 underline underline-offset-4 cursor-pointer"
                >
                  Expand
                </button>
              </div>
            </figure>
          ))}
        </div>

        {/* Lightbox Exhibition Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="bg-[#FAF8F4] border border-[#DDD4C3] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] bg-stone-900">
                <SafeImage
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fallbackTitle={selectedItem.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close gallery view"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-stone-950/70 hover:bg-stone-950 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2">
                  <span>{selectedItem.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.year}</span>
                </div>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-2xl font-semibold text-stone-900 mt-1"
                >
                  {selectedItem.title}
                </h3>
                <p className="text-xs font-display italic text-stone-500 mt-1">
                  {selectedItem.caption}
                </p>
                <p className="mt-4 text-sm text-stone-700 leading-relaxed max-w-prose">
                  {selectedItem.context}
                </p>

                <div className="mt-5 pt-4 border-t border-[#E4DDD0] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => playGallerySample(selectedItem.soundDemo)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Play Matching Gamelan Sound</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-lg border border-[#D8CEBC] text-stone-700 hover:bg-stone-100 text-xs font-medium cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
