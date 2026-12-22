/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  MessageCircle,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CARD_DISPLAY_ORDER, HEROES, type HeroData, type HeroId } from './data/heroes';
import { HeroIcon } from './components/HeroIcons';
import { TurkeyMap } from './components/TurkeyMap';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { AlbumModal } from './components/AlbumModal';
import { gameAudio } from './utils/sound';

interface DragState {
  heroId: HeroId;
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  moved: boolean;
}

interface FeedbackState {
  kind: 'correct' | 'hint';
  hero: HeroData;
  message: string;
}

const HERO_MAP = new Map<HeroId, HeroData>(HEROES.map((h) => [h.id, h]));

export default function App() {
  const [placedIds, setPlacedIds] = useState<Set<HeroId>>(() => new Set());
  const [attemptsByHero, setAttemptsByHero] = useState<Record<string, number>>({});
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [selectedHeroId, setSelectedHeroId] = useState<HeroId | null>(null);
  const [hoverTargetId, setHoverTargetId] = useState<HeroId | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [shakingCardId, setShakingCardId] = useState<HeroId | null>(null);
  const [justPlacedId, setJustPlacedId] = useState<HeroId | null>(null);
  const [wrongTargetId, setWrongTargetId] = useState<HeroId | null>(null);
  const [showVictory, setShowVictory] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const mapRef = useRef<SVGSVGElement | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const victoryTimerRef = useRef<number | null>(null);

  const orderedCards = useMemo(
    () => CARD_DISPLAY_ORDER.map((id) => HERO_MAP.get(id)!).filter(Boolean),
    []
  );

  const placedCount = placedIds.size;
  const totalCount = HEROES.length;
  const progressPct = Math.round((placedCount / totalCount) * 100);

  const firstTryCount = useMemo(() => {
    let count = 0;
    placedIds.forEach((id) => {
      if ((attemptsByHero[id] ?? 0) === 0) count += 1;
    });
    return count;
  }, [placedIds, attemptsByHero]);

  useEffect(() => {
    gameAudio.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      if (victoryTimerRef.current) window.clearTimeout(victoryTimerRef.current);
    };
  }, []);

  // Generous smartboard-friendly hit test against map target nodes
  const findNearestTarget = useCallback((clientX: number, clientY: number): HeroId | null => {
    const svg = mapRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (
      clientX < rect.left - 30 ||
      clientX > rect.right + 30 ||
      clientY < rect.top - 30 ||
      clientY > rect.bottom + 30
    ) {
      return null;
    }

    const scaleX = rect.width / 1000;
    const scaleY = rect.height / 470;
    const thresholdPx = Math.max(46, Math.min(rect.width, rect.height) * 0.105);

    let closestId: HeroId | null = null;
    let closestDist = thresholdPx;

    for (const hero of HEROES) {
      const tx = rect.left + hero.targetX * scaleX;
      const ty = rect.top + hero.targetY * scaleY;
      const dist = Math.hypot(clientX - tx, clientY - ty);
      if (dist < closestDist) {
        closestDist = dist;
        closestId = hero.id;
      }
    }
    return closestId;
  }, []);

  const attemptMatch = useCallback(
    (heroId: HeroId, targetId: HeroId) => {
      const hero = HERO_MAP.get(heroId);
      if (!hero) return;
      if (placedIds.has(heroId)) return;

      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);

      if (heroId === targetId) {
        // Correct match!
        gameAudio.playCorrect();
        setSelectedHeroId(null);
        setJustPlacedId(heroId);
        setWrongTargetId(null);
        setFeedback({
          kind: 'correct',
          hero,
          message: hero.fact,
        });

        setPlacedIds((prev) => {
          const next = new Set(prev);
          next.add(heroId);
          if (next.size === HEROES.length) {
            setCelebrating(true);
            victoryTimerRef.current = window.setTimeout(() => {
              gameAudio.playVictory();
              setShowVictory(true);
            }, 820);
          }
          return next;
        });

        shakeTimerRef.current = window.setTimeout(() => {
          setJustPlacedId(null);
        }, 700);
      } else {
        // Friendly wrong drop with hint speech bubble + shake
        gameAudio.playWrong();
        setAttemptsByHero((prev) => ({
          ...prev,
          [heroId]: (prev[heroId] ?? 0) + 1,
        }));
        setShakingCardId(heroId);
        setWrongTargetId(targetId);
        setFeedback({
          kind: 'hint',
          hero,
          message: hero.wrongHint,
        });
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingCardId(null);
          setWrongTargetId(null);
        }, 520);
        feedbackTimerRef.current = window.setTimeout(() => {
          setFeedback((current) => (current?.kind === 'hint' && current.hero.id === heroId ? null : current));
        }, 6800);
      }
    },
    [placedIds]
  );

  // Global Pointer Events for buttery smooth cross-device drag-and-drop
  useEffect(() => {
    if (!drag) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerId !== drag.pointerId) return;
      const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
      const moved = drag.moved || dist > 6;
      setDrag((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY, moved } : null));
      if (moved) {
        const hit = findNearestTarget(e.clientX, e.clientY);
        setHoverTargetId(hit && !placedIds.has(hit) ? hit : null);
      }
    };

    const handleUp = (e: PointerEvent) => {
      if (e.pointerId !== drag.pointerId) return;
      const currentDrag = drag;
      setDrag(null);
      setHoverTargetId(null);

      if (!currentDrag.moved) {
        // Simple tap: toggle card selection for tap-to-place convenience
        setSelectedHeroId((prev) => (prev === currentDrag.heroId ? null : currentDrag.heroId));
        return;
      }

      const targetId = findNearestTarget(e.clientX, e.clientY);
      if (targetId && !placedIds.has(targetId)) {
        attemptMatch(currentDrag.heroId, targetId);
      }
    };

    const handleCancel = () => {
      setDrag(null);
      setHoverTargetId(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
    };
  }, [drag, findNearestTarget, placedIds, attemptMatch]);

  const handleCardPointerDown = (e: React.PointerEvent<HTMLButtonElement>, hero: HeroData) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    if (placedIds.has(hero.id)) {
      // Allow kids to tap a placed hero to re-read its story
      setFeedback({
        kind: 'correct',
        hero,
        message: hero.fact,
      });
      return;
    }

    gameAudio.playPickup();
    setDrag({
      heroId: hero.id,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    });
  };

  const handleMapTargetClick = (targetHero: HeroData) => {
    if (placedIds.has(targetHero.id)) {
      setFeedback({
        kind: 'correct',
        hero: targetHero,
        message: targetHero.fact,
      });
      return;
    }
    if (selectedHeroId) {
      attemptMatch(selectedHeroId, targetHero.id);
    }
  };

  const handleReset = () => {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    if (victoryTimerRef.current) window.clearTimeout(victoryTimerRef.current);
    setPlacedIds(new Set());
    setAttemptsByHero({});
    setSelectedHeroId(null);
    setDrag(null);
    setHoverTargetId(null);
    setFeedback(null);
    setShakingCardId(null);
    setJustPlacedId(null);
    setWrongTargetId(null);
    setShowVictory(false);
    setCelebrating(false);
  };

  const draggingHero = drag?.moved ? HERO_MAP.get(drag.heroId) ?? null : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F6F9] text-[#1C2836]">
      <ConfettiCanvas active={celebrating} />

      {/* Clean single-row top bar */}
      <header className="border-b border-[#DCE4EC] bg-white">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <h1 className="font-display text-lg font-bold tracking-tight text-[#B91C1C] whitespace-nowrap shrink-0 sm:text-xl">
            Kahramanlarımız Görev Başında!
          </h1>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Unboxed inline progress & star counters */}
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-700 tabular-nums whitespace-nowrap shrink-0">
              <span>{placedCount} / {totalCount}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-[#B45309]">
                <Star size={16} fill="#F5B731" color="#D97706" />
                {placedCount}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {placedCount === totalCount && (
                <button
                  onClick={() => setShowVictory(true)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C81D25] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#A6171E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C81D25]"
                >
                  <Award size={16} />
                  <span className="hidden sm:inline">Madalya ve Albüm</span>
                  <span className="sm:hidden">Albüm</span>
                </button>
              )}

              <button
                onClick={() => setSoundEnabled((prev) => !prev)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C81D25]"
                aria-label={soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
                title={soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
              >
                {soundEnabled ? <Volume2 size={16} className="text-[#15803D]" /> : <VolumeX size={16} className="text-slate-400" />}
                <span className="hidden md:inline">{soundEnabled ? 'Ses Açık' : 'Ses Kapalı'}</span>
              </button>

              <button
                onClick={handleReset}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C81D25]"
                aria-label="Oyunu Sıfırla"
                title="Yeniden Başla"
              >
                <RotateCcw size={15} />
                <span className="hidden md:inline">Yeniden</span>
              </button>

              <a
                href="/kahramanlarimiz-gorev-basinda.html"
                download="Kahramanlarimiz_Gorev_Basinda.html"
                className="hidden h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:border-[#C81D25]/40 hover:text-[#B91C1C] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-2 focus-visible:outline-[#C81D25]"
                title="Çevrimdışı kullanım için tek HTML dosyası indir"
              >
                <Download size={15} />
                <span>HTML İndir</span>
              </a>
            </div>
          </div>
        </div>

        {/* Slim progress bar */}
        <div className="h-1.5 w-full bg-[#E6EDF4]">
          <div
            className="h-full bg-gradient-to-r from-[#C81D25] via-[#DC2626] to-[#E6A928] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
            role="progressbar"
            aria-valuenow={placedCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label="Yerleştirilen kahraman sayısı"
          />
        </div>
      </header>

      {/* Main Play Stage */}
      <main className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4">
        {/* Contextual feedback bar / Hero speech bubble */}
        <div className="min-h-[54px] flex items-center">
          {feedback ? (
            <div
              key={`${feedback.kind}-${feedback.hero.id}-${attemptsByHero[feedback.hero.id] ?? 0}`}
              className={`animate-bubble-pop flex w-full items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-xs ${
                feedback.kind === 'correct'
                  ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
                  : 'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]'
              }`}
              role="status"
              aria-live="polite"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white"
                style={{ color: feedback.hero.accentColor }}
              >
                <HeroIcon id={feedback.hero.id} size={26} />
              </div>
              <div className="min-w-0 flex-1 text-sm leading-snug font-semibold">
                {feedback.kind === 'hint' ? (
                  <>
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#92400E]">
                      <MessageCircle size={14} className="shrink-0" />
                      {feedback.hero.name}:
                    </span>{' '}
                    “{feedback.message}”
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#15803D]">
                      <CheckCircle2 size={14} className="shrink-0" />
                      {feedback.hero.name} ({feedback.hero.cityLabel}):
                    </span>{' '}
                    {feedback.message}
                  </>
                )}
              </div>
              <button
                onClick={() => setFeedback(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-black/5 hover:text-slate-800"
                aria-label="Mesajı Kapat"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <p className="w-full text-center text-sm font-semibold text-slate-600">
              {selectedHeroId ? (
                <>
                  <strong className="text-[#B91C1C]">{HERO_MAP.get(selectedHeroId)?.name}</strong> seçildi. Şimdi haritada doğru şehre dokun!
                </>
              ) : (
                'Kahraman kartını haritadaki doğru şehre sürükleyip bırak. İstersen önce karta, sonra şehre dokunabilirsin.'
              )}
            </p>
          )}
        </div>

        {/* Turkey Vector Map */}
        <section className="mx-auto w-full max-w-[1040px]">
          <TurkeyMap
            placedIds={placedIds}
            activeHoverTargetId={hoverTargetId}
            draggingHeroId={draggingHero?.id ?? null}
            selectedHeroId={selectedHeroId}
            justPlacedId={justPlacedId}
            wrongTargetId={wrongTargetId}
            onTargetClick={handleMapTargetClick}
            mapRef={mapRef}
          />
        </section>

        {/* Hero Cards Tray (4x2 on desktop/smartboard so everything fits comfortably) */}
        <section aria-label="Millî Mücadele Kahraman Kartları" className="pt-1">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {orderedCards.map((hero) => {
              const isPlaced = placedIds.has(hero.id);
              const isDraggingThis = draggingHero?.id === hero.id;
              const isSelected = selectedHeroId === hero.id;
              const isShaking = shakingCardId === hero.id;

              return (
                <button
                  key={hero.id}
                  type="button"
                  onPointerDown={(e) => handleCardPointerDown(e, hero)}
                  className={`group relative flex touch-none select-none flex-col items-start rounded-2xl border p-3 text-left transition-[transform,box-shadow,border-color,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D25] sm:p-3.5 ${
                    isShaking ? 'animate-card-shake' : ''
                  } ${
                    isPlaced
                      ? 'cursor-pointer border-[#BBF7D0] bg-[#F4FBF6] opacity-90 hover:opacity-100'
                      : isSelected
                      ? 'cursor-pointer border-[#C81D25] bg-[#FFF8F8] shadow-[0_0_0_2px_rgba(200,29,37,0.18)]'
                      : isDraggingThis
                      ? 'cursor-grabbing border-dashed border-slate-300 bg-slate-100 opacity-45'
                      : 'cursor-grab border-[#DCE4EC] bg-white shadow-[0_2px_8px_rgba(15,33,51,0.05)] hover:-translate-y-0.5 hover:border-[#B91C1C]/45 hover:shadow-[0_6px_16px_rgba(15,33,51,0.09)] active:cursor-grabbing'
                  }`}
                >
                  <div className="flex w-full items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/5"
                      style={{
                        backgroundColor: isPlaced ? '#DCFCE7' : hero.tintBg,
                        color: isPlaced ? '#15803D' : hero.accentColor,
                      }}
                    >
                      <HeroIcon id={hero.id} size={25} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display truncate text-[15px] font-bold leading-tight text-[#1C2836]">
                          {hero.name}
                        </span>
                        {isPlaced && (
                          <CheckCircle2 size={16} className="shrink-0 text-[#15803D]" aria-label="Yerleştirildi" />
                        )}
                      </div>
                      {isPlaced && (
                        <span className="block truncate text-[11px] font-bold text-[#15803D]">
                          {hero.cityLabel}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.35] font-semibold text-slate-600">
                    {hero.clue}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Floating pointer drag preview card */}
      {draggingHero && drag && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-50 w-[210px] rounded-2xl border-2 border-[#C81D25] bg-white p-3 shadow-2xl"
          style={{
            transform: `translate3d(${drag.x - 105}px, ${drag.y - 38}px, 0) rotate(-2deg) scale(1.03)`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/5"
              style={{ backgroundColor: draggingHero.tintBg, color: draggingHero.accentColor }}
            >
              <HeroIcon id={draggingHero.id} size={25} />
            </div>
            <div className="min-w-0">
              <div className="font-display truncate text-sm font-bold text-[#1C2836]">
                {draggingHero.name}
              </div>
              <div className="text-[11px] font-bold text-[#B91C1C]">Haritaya bırak</div>
            </div>
          </div>
        </div>
      )}

      <AlbumModal
        open={showVictory}
        firstTryCount={firstTryCount}
        onReplay={handleReset}
        onClose={() => setShowVictory(false)}
      />
    </div>
  );
}
