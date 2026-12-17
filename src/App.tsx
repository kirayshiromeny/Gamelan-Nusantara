import { useState } from 'react';
import { ArrowDown, Menu, Play, X } from 'lucide-react';
import { CulturalGallery } from './components/CulturalGallery';
import { GamelanQuiz } from './components/GamelanQuiz';
import { GamelanSimulator } from './components/GamelanSimulator';
import { HistoryOriginsSection } from './components/HistoryOriginsSection';
import { InstrumentsCatalog } from './components/InstrumentsCatalog';
import { SafeImage } from './components/SafeImage';
import { ScalesRhythmsLab } from './components/ScalesRhythmsLab';
import { ASSETS } from './data/gamelanData';

const NAV_LINKS = [
  { href: '#simulator', label: 'Simulator' },
  { href: '#instruments', label: 'Instruments' },
  { href: '#theory', label: 'Scales & Rhythm' },
  { href: '#history', label: 'History' },
  { href: '#gallery', label: 'Gallery' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      {/* Top Navigation Bar — 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E4DDD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Gamelan Nusantara
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quiz"
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Take Quiz
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-[#EFE9DE] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E4DDD0] bg-[#FAF8F4] px-4 py-3 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-stone-700 hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="py-12 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Hero Editorial Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-3">
                  Indonesian Musical &amp; Cultural Archive
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-semibold text-stone-900 tracking-tight leading-[1.1] text-balance">
                  The Living Bronze Heritage of Gamelan
                </h1>
                <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
                  Discover centuries of Indonesian bronze metallurgy, circular colotomic rhythms,
                  and non-Western tuning systems—and play a complete virtual gamelan ensemble live.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#simulator"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>Launch Virtual Simulator</span>
                  </a>
                  <a
                    href="#instruments"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D8CEBC] hover:bg-[#F2ECE1] text-stone-800 text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <span>Explore Instruments</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Hero Focal Media Column */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 rounded-2xl overflow-hidden border border-[#E4DDD0] bg-[#EFE9DE] shadow-sm min-h-[260px]">
                  <SafeImage
                    src={ASSETS.heroPendopo}
                    alt="Traditional Javanese bronze gamelan orchestra arranged inside an open teakwood pendopo pavilion"
                    fallbackTitle="Traditional Bronze Gamelan Ensemble"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs font-display italic text-stone-500">
                  Fig. 1 — Traditional Javanese bronze gamelan ensemble inside a carved teakwood pendopo pavilion.
                </p>
              </div>
            </div>

            {/* Contextual 4-Column Metadata Strip */}
            <div className="mt-12 pt-8 border-t border-[#E4DDD0] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-stone-500">Earliest Evidence</div>
                <div className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                  8th Century Java
                </div>
                <div className="text-xs text-stone-500 mt-0.5">Borobudur temple reliefs</div>
              </div>
              <div>
                <div className="text-xs text-stone-500">Global Recognition</div>
                <div className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                  UNESCO Heritage
                </div>
                <div className="text-xs text-stone-500 mt-0.5">Inscribed December 2021</div>
              </div>
              <div>
                <div className="text-xs text-stone-500">Tuning Systems</div>
                <div className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                  Sléndro &amp; Pélog
                </div>
                <div className="text-xs text-stone-500 mt-0.5">5-tone and 7-tone larasan</div>
              </div>
              <div>
                <div className="text-xs text-stone-500">Bronze Alloy</div>
                <div className="font-display text-lg font-semibold text-stone-900 mt-0.5">
                  Perunggu (10:3)
                </div>
                <div className="text-xs text-stone-500 mt-0.5">Hand-forged copper &amp; tin</div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Interactive Sections */}
        <GamelanSimulator />
        <InstrumentsCatalog />
        <ScalesRhythmsLab />
        <HistoryOriginsSection />
        <CulturalGallery />
        <GamelanQuiz />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#E4DDD0] bg-[#FAF8F4] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="font-display text-base font-semibold text-stone-900">
              Gamelan Nusantara
            </span>
            <p className="text-xs text-stone-500 mt-1">
              Educational archive preserving Indonesian traditional bronze music, scales, and living heritage.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-stone-600">
            <a href="#simulator" className="hover:text-stone-900">
              Simulator
            </a>
            <a href="#instruments" className="hover:text-stone-900">
              Instruments
            </a>
            <a href="#theory" className="hover:text-stone-900">
              Scales &amp; Rhythm
            </a>
            <a href="#history" className="hover:text-stone-900">
              History
            </a>
            <a href="#gallery" className="hover:text-stone-900">
              Gallery
            </a>
            <a href="#quiz" className="hover:text-stone-900">
              Quiz
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
