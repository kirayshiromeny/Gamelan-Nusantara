import { useState } from 'react';
import { HISTORY_EPOCHS, REGIONAL_TYPES } from '../data/gamelanData';

export function HistoryOriginsSection() {
  const [selectedEpochIdx, setSelectedEpochIdx] = useState(0);
  const currentEpoch = HISTORY_EPOCHS[selectedEpochIdx];

  return (
    <section id="history" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#F4EFE6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part A: Historical Timeline */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
            04 · Origins &amp; Living Heritage
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
            Centuries of Bronze Craft &amp; Philosophy
          </h2>
          <p className="mt-2 text-stone-600 leading-relaxed">
            Derived from the Javanese word <em>gamel</em> (to strike or handle), gamelan evolved
            over a millennium into a communal art rooted in harmony and mutual cooperation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Interactive Epoch Selector List */}
          <div className="lg:col-span-5 space-y-2">
            {HISTORY_EPOCHS.map((epoch, idx) => {
              const active = idx === selectedEpochIdx;
              return (
                <button
                  key={epoch.period}
                  type="button"
                  onClick={() => setSelectedEpochIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-white border-amber-800/40 shadow-sm'
                      : 'bg-[#FAF8F4]/70 border-[#E4DDD0] hover:bg-white'
                  }`}
                >
                  <div className="text-xs font-mono-tabular text-amber-800 font-medium">
                    0{idx + 1}. {epoch.period}
                  </div>
                  <div className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                    {epoch.title}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">{epoch.location}</div>
                </button>
              );
            })}
          </div>

          {/* Active Epoch Editorial Card */}
          <div className="lg:col-span-7 bg-white border border-[#E4DDD0] rounded-xl p-6 sm:p-8">
            <div className="text-xs text-stone-500 flex items-center gap-2 mb-3">
              <span className="font-mono-tabular text-amber-800 font-medium">
                {currentEpoch.period}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentEpoch.location}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 text-balance">
              {currentEpoch.title}
            </h3>

            <p className="mt-4 text-base font-medium text-stone-800 leading-relaxed">
              {currentEpoch.summary}
            </p>

            <div className="my-5 h-px bg-[#EAE3D5]" />

            <p className="text-stone-600 leading-relaxed max-w-prose first-letter:text-4xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-amber-900">
              {currentEpoch.detail}
            </p>
          </div>
        </div>

        {/* Part B: Regional Gamelan Types across Nusantara */}
        <div className="pt-12 border-t border-[#E0D7C6]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                Major Regional Gamelan Traditions
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Each island and court cultivated its own distinct instrumentation, tuning color, and rhythmic temperament.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REGIONAL_TYPES.map((type) => (
              <div
                key={type.id}
                className="bg-white border border-[#E4DDD0] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-stone-500 mb-1">{type.region}</div>
                  <h4 className="font-display text-xl font-semibold text-stone-900">
                    {type.name}
                  </h4>
                  <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                    {type.description}
                  </p>
                </div>

                <dl className="mt-5 pt-4 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone-500 shrink-0">Character</dt>
                    <dd className="text-stone-800 text-right">{type.character}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone-500 shrink-0">Tuning</dt>
                    <dd className="text-stone-800 text-right">{type.tuningFocus}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone-500 shrink-0">Key Instruments</dt>
                    <dd className="text-stone-800 text-right">{type.signatureInstruments}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
