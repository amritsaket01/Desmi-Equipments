"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { SHOP_FLOOR_VIDEOS, type ShopFloorVideoItem } from "@/content/company";

type ShopFloorVideoProps = {
  items?: ShopFloorVideoItem[];
  initialId?: string;
};

export function ShopFloorVideo({
  items = SHOP_FLOOR_VIDEOS,
  initialId,
}: ShopFloorVideoProps) {
  const initialIndex = initialId
    ? Math.max(
        0,
        items.findIndex((item) => item.id === initialId),
      )
    : 0;

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const active = items[activeIndex] ?? items[0];

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  const restartClip = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => setIsPlaying(false));
  };

  const selectStage = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
    setIsPlaying(false);
  };

  return (
    <div id="shop-floor-video" className="scroll-mt-28">
      <div
        className="glass grid overflow-hidden rounded-xl text-navy lg:grid-cols-12"
      >
        {/* Video viewport & transport controls */}
        <div className="flex flex-col lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/70 bg-white/45 px-4 py-3 text-navy sm:px-5">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-sky shadow-[0_0_0_4px_rgba(238,116,32,0.18)]" aria-hidden="true" />
              <span className="font-display text-[0.68rem] font-bold tracking-[0.18em] uppercase">
                Stage {active.index} / {String(items.length).padStart(2, "0")} ·{" "}
                {active.stage}
              </span>
            </div>
            <span className="font-display text-[0.68rem] font-semibold tracking-[0.14em] text-steel uppercase">
              Shop-Floor Process Footage
            </span>
          </div>

          <div className="relative aspect-video w-full bg-mist">
            <video
              key={active.id}
              ref={videoRef}
              src={active.videoSrc}
              poster={active.poster}
              muted
              loop
              playsInline
              preload="none"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={(event) => {
                const el = event.currentTarget;
                if (el.duration > 0) {
                  setProgress(Math.min(100, (el.currentTime / el.duration) * 100));
                }
              }}
              aria-label={`${active.title} — ${active.description}`}
              className="h-full w-full object-cover"
            />

            {/* Progress rule */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1.5 bg-white/50"
            >
              <div
                className="h-full rounded-r-full bg-gradient-to-r from-glacier to-sky transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-5 bg-white/30 p-5 sm:p-6">
            <div>
              <h3 key={active.id} className="rise text-[1.22rem] leading-snug text-navy">
                {active.title}
              </h3>
              <p
                key={`${active.id}-d`}
                className="rise mt-2 max-w-2xl text-[0.94rem] leading-relaxed text-ink"
                style={{ "--d": "0.08s" } as React.CSSProperties}
              >
                {active.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-pressed={isPlaying}
                  className="btn-dark min-h-[2.75rem] rounded-full px-5 py-2 text-[0.78rem] tracking-[0.1em] uppercase"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 text-glacier" aria-hidden="true" />
                      Pause Clip
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 text-glacier" aria-hidden="true" />
                      Play Clip
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={restartClip}
                  className="btn-outline min-h-[2.75rem] rounded-full px-5 py-2 text-[0.78rem] tracking-[0.1em] uppercase"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Replay
                </button>
              </div>

              <Link
                href={active.capabilityHref}
                className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-display text-[0.8rem] font-bold tracking-[0.08em] text-navy uppercase transition-colors hover:text-sky-deep"
              >
                Process specification
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4-stage selector sidebar */}
        <div
          className="flex flex-col border-t border-white/70 lg:col-span-4 lg:border-t-0 lg:border-l"
        >
          <div
            className="border-b border-white/70 bg-white/45 px-5 py-3 text-ink/80"
          >
            <p className="font-display text-[0.68rem] font-bold tracking-[0.18em] uppercase">
              Select Manufacturing Stage
            </p>
          </div>

          <ul className="flex-1 divide-y divide-white/60">
            {items.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => selectStage(index)}
                    aria-current={selected ? "true" : undefined}
                    className={`flex w-full items-start gap-3.5 border-l-4 px-5 py-4 text-left transition-all duration-300 ${
                      selected
                        ? "border-sky bg-white/75 shadow-[inset_0_0_30px_rgba(238,116,32,0.08)]"
                        : "border-transparent hover:bg-white/50"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-display text-[0.76rem] font-extrabold tracking-[0.12em] ${
                        selected ? "text-sky-deep" : "text-steel"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-[0.65rem] font-bold tracking-[0.16em] uppercase ${
                          selected ? "text-sky-deep" : "text-ink/60"
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span
                        className="mt-1 block font-display text-[0.98rem] leading-snug font-bold text-navy"
                      >
                        {item.title}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            className="border-t border-white/70 bg-white/30 px-5 py-3.5 text-[0.75rem] leading-relaxed text-ink/70"
          >
            Representative documentary footage of core fabrication stages. Thane West
            plant walkthroughs are available by appointment.
          </div>
        </div>
      </div>
    </div>
  );
}
