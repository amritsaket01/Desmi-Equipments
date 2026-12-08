"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import type { HeroVideoSources } from "@/lib/media";

type HeroProps = {
  /** Resolved on the server: null when no hero video has been supplied yet. */
  video: HeroVideoSources;
};

const STRIP = [
  { value: "1997", label: "Established" },
  { value: "23,000 sq. ft.", label: "Manufacturing Facility" },
  { value: "EN 15085-2", label: "Certified" },
] as const;

const delay = (value: number) => ({ "--d": `${value}s` }) as React.CSSProperties;

export function Hero({ video }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const constrainedConnection =
      connection?.saveData ||
      connection?.effectiveType === "2g" ||
      connection?.effectiveType === "slow-2g";

    if (reduceMotion.matches || constrainedConnection) {
      element.pause();
      return;
    }

    // If autoplay is blocked the poster stays visible and the user can press play.
    element.play().catch(() => setIsPlaying(false));
  }, []);

  const toggle = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused) void element.play();
    else element.pause();
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[max(650px,100svh)] flex-col overflow-hidden bg-navy text-white"
    >
      {/* Poster is the LCP image and the permanent fallback for the video */}
      <div className="hero-settle absolute inset-0">
        <Image
          src="/images/hero-poster.webp"
          alt="Production floor at Desmi Equipments with a laser cutting machine, fabrication bays and overhead cranes"
          fill
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_45%]"
        />
        {video ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster="/images/hero-poster.webp"
            aria-label="Footage of manufacturing at Desmi Equipments"
            onPlay={() => {
              setIsPlaying(true);
              setVideoReady(true);
            }}
            onPause={() => setIsPlaying(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            {video.webm ? <source src={video.webm} type="video/webm" /> : null}
            {video.mp4 ? <source src={video.mp4} type="video/mp4" /> : null}
          </video>
        ) : null}
      </div>

      {/* Deep-navy overlay, as specified */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,34,56,0.65) 0%, rgba(14,34,56,0.35) 50%, rgba(14,34,56,0.75) 100%)",
        }}
      />
      {/* Left-hand legibility wash for the headline */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/25 to-transparent"
      />

      <div className="container-page relative flex flex-1 flex-col justify-end pt-32 pb-8 sm:pt-36 lg:pb-12">
        <div className="max-w-3xl">
          <p
            className="rise flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[0.78rem] font-bold tracking-[0.16em] text-glacier uppercase sm:text-[0.82rem]"
            style={delay(0.1)}
          >
            <span className="rule-gold" aria-hidden="true" />
            Desmi Equipments <span className="text-white/50">|</span> Established 1997
          </p>

          <h1
            id="hero-heading"
            className="rise mt-5 text-[clamp(2.4rem,6.2vw,4.6rem)] leading-[1.04] font-extrabold tracking-[-0.025em] text-white"
            style={delay(0.2)}
          >
            Precision Manufacturing.
            <span className="block text-glacier">Built on Experience.</span>
          </h1>

          <p
            className="rise mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-white/90 sm:text-[1.15rem]"
            style={delay(0.34)}
          >
            Delivering quality metal enclosures, welded panels and engineered assemblies
            through precision manufacturing and trusted engineering expertise.
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={delay(0.46)}
          >
            <Link href="/capabilities" className="btn-primary group">
              Explore Capabilities
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <dl
            className="rise glass-dark grid max-w-3xl grid-cols-3 divide-x divide-white/15 rounded-lg"
            style={delay(0.6)}
          >
            {STRIP.map((item) => (
              <div key={item.label} className="px-4 py-4 sm:px-7 sm:py-5">
                <dt className="order-2 font-display text-[0.68rem] font-semibold tracking-[0.08em] text-glacier uppercase sm:text-[0.74rem]">
                  {item.label}
                </dt>
                <dd className="font-display text-[1.05rem] leading-tight font-extrabold text-white sm:text-[1.35rem]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {video ? (
            <button
              type="button"
              onClick={toggle}
              aria-pressed={isPlaying}
              className="glass-dark inline-flex min-h-[3rem] items-center gap-2.5 self-start rounded-md px-5 py-2 font-display text-[0.82rem] font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white/15 lg:self-auto"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  Pause video
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Play video
                </>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
