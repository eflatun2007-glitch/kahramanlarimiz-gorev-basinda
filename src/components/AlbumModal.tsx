import { useState } from 'react';
import { BookOpen, Download, RotateCcw, Star, X } from 'lucide-react';
import { HEROES } from '../data/heroes';
import { HeroIcon, IstiklalMadalyasi } from './HeroIcons';

interface AlbumModalProps {
  open: boolean;
  firstTryCount: number;
  onReplay: () => void;
  onClose: () => void;
}

export function AlbumModal({ open, firstTryCount, onReplay, onClose }: AlbumModalProps) {
  const [view, setView] = useState<'medal' | 'album'>('medal');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0F2133]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="animate-bubble-pop relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#DCE5EE] bg-white shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#C81D25]"
          aria-label="Kapat"
        >
          <X size={20} />
        </button>

        {view === 'medal' ? (
          <div className="flex flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10">
            <div className="animate-medal-shine mb-3">
              <IstiklalMadalyasi size={126} />
            </div>
            <h2
              id="victory-title"
              className="font-display text-2xl font-bold tracking-tight text-[#1C2836] sm:text-3xl"
            >
              Tebrikler! Görev Başarıyla Tamamlandı!
            </h2>
            <p className="mt-2 max-w-lg text-base font-medium text-slate-600">
              8 Millî Mücadele kahramanımızın tamamını doğru yerlerine yerleştirdin ve kırmızı şeritli{' '}
              <strong className="text-[#B91C1C]">İstiklâl Madalyası</strong> rozetini kazandın!
            </p>

            {/* Quiet unboxed summary stats */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-slate-700 tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                <Star size={17} fill="#F5B731" color="#D97706" />8 / 8 Yıldız
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>İlk denemede doğru: {firstTryCount} / 8</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setView('album')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C81D25] px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:bg-[#A6171E] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D25]"
              >
                <BookOpen size={18} />
                Kahramanlık Albümünü İncele
              </button>
              <button
                onClick={() => {
                  setView('medal');
                  onReplay();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              >
                <RotateCcw size={17} />
                Tekrar Oyna
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 pr-16">
              <div>
                <h2 id="victory-title" className="font-display text-xl font-bold text-[#1C2836]">
                  Kahramanlık Albümü
                </h2>
                <p className="text-xs font-semibold text-slate-500">
                  Millî Mücadele kahramanlarımızın görevleri ve şehirleri
                </p>
              </div>
              <button
                onClick={() => setView('medal')}
                className="text-xs font-bold text-[#B91C1C] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                Madalyaya Dön
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 overflow-y-auto px-6 py-5 sm:grid-cols-2">
              {HEROES.map((hero) => (
                <article
                  key={hero.id}
                  className="flex gap-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/80"
                    style={{ backgroundColor: hero.tintBg, color: hero.accentColor }}
                  >
                    <HeroIcon id={hero.id} size={28} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-display text-base font-bold text-[#1C2836]">{hero.name}</h3>
                      <span className="text-xs font-bold text-slate-500">· {hero.cityLabel}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed font-medium text-slate-600">
                      {hero.fact.replace(/^(Tebrikler!|Harika!|Doğru!|Çok güzel!|Süper!|Harikasın!|Bravo!)\s*/, '')}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4">
              <a
                href="/kahramanlarimiz-gorev-basinda.html"
                download="Kahramanlarimiz_Gorev_Basinda.html"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#B91C1C] whitespace-nowrap shrink-0"
              >
                <Download size={15} />
                Tek Dosya HTML İndir (Çevrimdışı)
              </a>
              <button
                onClick={() => {
                  setView('medal');
                  onReplay();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C81D25] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#A6171E] whitespace-nowrap shrink-0"
              >
                <RotateCcw size={16} />
                Tekrar Oyna
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
