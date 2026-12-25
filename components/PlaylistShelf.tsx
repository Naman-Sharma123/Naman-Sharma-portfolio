"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { playlistTracks } from "@/data/playlist";
import { cn } from "@/lib/utils";

type SpotifyController = {
  loadUri: (uri: string) => void;
  play: () => void;
  togglePlay: () => void;
  addListener: (
    event: string,
    cb: (ev: { data: { isPaused?: boolean } }) => void
  ) => void;
};

type SpotifyIframeApi = {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width: string; height: number },
    cb: (ctl: SpotifyController) => void
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
    __kbSpotifyApi?: SpotifyIframeApi;
  }
}

function MusicNoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M215.38 14.54a12 12 0 0 0-10.29-2.18l-128 32A12 12 0 0 0 68 56v103.35A40 40 0 1 0 92 196v-82.63l104-26v40A40 40 0 1 0 220 164V24a12 12 0 0 0-4.62-9.46M52 212a16 16 0 1 1 16-16a16 16 0 0 1-16 16M92 88.63V65.37l104-26v23.26ZM180 180a16 16 0 1 1 16-16a16 16 0 0 1-16 16"
      />
    </svg>
  );
}

export default function PlaylistShelf({ className }: { className?: string }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [coverSize, setCoverSize] = useState(250);
  const [apiActive, setApiActive] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const spinElRef = useRef<HTMLDivElement>(null);
  const standTopRef = useRef<HTMLDivElement>(null);
  const standBackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const spinTweenRef = useRef<gsap.core.Tween | null>(null);
  const ctlRef = useRef<SpotifyController | null>(null);
  const curRef = useRef(0);
  const hoveredRef = useRef(-1);
  const shouldReduceMotion = useReducedMotion();

  const currentTrack = playlistTracks[currentIdx];

  // Dynamically size stand cover (--C) like kiabai.me's ResizeObserver fit()
  useEffect(() => {
    const stage = stageRef.current;
    const shelf = shelfRef.current;
    if (!stage || !shelf) return;

    const fit = () => {
      const h = stage.clientHeight - shelf.offsetHeight - 28;
      const w = stage.clientWidth / 1.38;
      if (h > 0 && w > 0) {
        setCoverSize(Math.round(Math.max(150, Math.min(285, h, w))));
      }
    };

    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    ro.observe(shelf);
    fit();
    return () => ro.disconnect();
  }, []);

  // Load Spotify IFrame API asynchronously (with built-in iframe fallback)
  const playerMountRef = useRef<HTMLDivElement>(null);
  const [isVisibleHost, setIsVisibleHost] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const check = () => setIsVisibleHost(stage.offsetParent !== null);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(stage);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!isVisibleHost) return;
    let cancelled = false;

    const mountController = (api: SpotifyIframeApi) => {
      if (cancelled || !playerMountRef.current || ctlRef.current) return;
      const host = document.createElement("div");
      playerMountRef.current.replaceChildren(host);

      api.createController(
        host,
        {
          uri: `spotify:track:${playlistTracks[curRef.current].id}`,
          width: "100%",
          height: 80,
        },
        (ctl) => {
          if (cancelled) return;
          ctlRef.current = ctl;
          setApiActive(true);
          ctl.addListener("playback_update", (ev) => {
            if (!cancelled) {
              setIsPlaying(!ev.data?.isPaused);
            }
          });
        }
      );
    };

    if (window.__kbSpotifyApi) {
      mountController(window.__kbSpotifyApi);
      return () => {
        cancelled = true;
      };
    }

    const prevReady = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api) => {
      window.__kbSpotifyApi = api;
      if (prevReady) prevReady(api);
      mountController(api);
    };

    if (!document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')) {
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [isVisibleHost]);

  // Vinyl spin controller (accelerates/decelerates smoothly via timeScale)
  useEffect(() => {
    const el = spinElRef.current;
    if (!el || shouldReduceMotion) return;

    if (!spinTweenRef.current) {
      spinTweenRef.current = gsap
        .to(el, {
          rotation: "+=360",
          duration: 1.8,
          ease: "none",
          repeat: -1,
        })
        .timeScale(0);
    }

    gsap.to(spinTweenRef.current, {
      timeScale: isPlaying ? 1 : 0,
      duration: isPlaying ? 1.1 : 0.9,
      ease: isPlaying ? "power2.in" : "power2.out",
      overwrite: true,
    });
  }, [isPlaying, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      spinTweenRef.current?.kill();
      spinTweenRef.current = null;
    };
  }, []);

  // Position vinyl disc protruding to the right on mount
  useEffect(() => {
    if (discRef.current) {
      gsap.set(discRef.current, { xPercent: 40 });
    }
  }, []);

  // Raise / rest helper for the 15 shelf items (level: 0 rest, 1 hover, 2 selected)
  const raiseItem = useCallback(
    (idx: number, level: 0 | 1 | 2) => {
      const btn = itemRefs.current[idx];
      if (!btn) return;
      btn.classList.toggle("is-selected", level === 2);
      btn.style.zIndex = level ? String(50 + level) : String(40 - idx);
      const ratio = level === 2 ? -0.3 : level === 1 ? -0.24 : 0;
      const targetY = ratio * btn.offsetHeight;

      if (shouldReduceMotion) {
        gsap.set(btn, { y: targetY });
        return;
      }
      gsap.to(btn, {
        y: targetY,
        duration: level ? 0.6 : 0.35,
        ease: level ? "elastic.out(1, 0.6)" : "power3.out",
        overwrite: "auto",
      });
    },
    [shouldReduceMotion]
  );

  // Sync initial selected state and resize
  useEffect(() => {
    raiseItem(currentIdx, 2);
  }, [currentIdx, raiseItem]);

  const togglePlayOrPick = useCallback(
    (idx: number) => {
      const ctl = ctlRef.current;
      if (idx === curRef.current) {
        if (ctl) {
          ctl.togglePlay();
        } else {
          setIsPlaying((p) => !p);
        }
        return;
      }

      const prev = curRef.current;
      curRef.current = idx;
      setPrevIdx(prev);
      setCurrentIdx(idx);
      raiseItem(prev, 0);
      raiseItem(idx, 2);

      if (!shouldReduceMotion && standTopRef.current) {
        gsap.fromTo(
          standTopRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power1.out", overwrite: true }
        );
      }

      if (ctl) {
        ctl.loadUri(`spotify:track:${playlistTracks[idx].id}`);
        ctl.play();
        setIsPlaying(true);
      } else {
        setIsPlaying(true);
      }
    },
    [raiseItem, shouldReduceMotion]
  );

  const handleStandPress = () => {
    togglePlayOrPick(curRef.current);
    if (!shouldReduceMotion && standTopRef.current) {
      gsap.fromTo(
        standTopRef.current,
        { scale: 0.97 },
        {
          scale: 1,
          duration: 0.5,
          ease: "elastic.out(1, 0.5)",
          transformOrigin: "50% 100%",
        }
      );
    }
  };

  // Pointer wave bob across the 15-cover shelf
  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const row = rowRef.current;
    const first = itemRefs.current[0];
    if (!row || !first) return;

    const r = row.getBoundingClientRect();
    const scaleK = row.offsetWidth / (r.width || 1);
    const itemW = first.offsetWidth;
    const step = (row.offsetWidth - itemW) / (playlistTracks.length - 1);
    const u = (e.clientX - r.left) * scaleK;
    const j =
      u < itemW
        ? 0
        : Math.min(playlistTracks.length - 1, Math.floor((u - itemW) / step) + 1);

    if (j === hoveredRef.current) return;

    const hov = hoveredRef.current;
    const cur = curRef.current;
    if (hov >= 0) {
      const d = j > hov ? 1 : -1;
      for (let k = hov + d, n = 0; k !== j; k += d, n++) {
        const it = itemRefs.current[k];
        if (!it || shouldReduceMotion || k === cur) continue;
        const h = it.offsetHeight;
        gsap
          .timeline({ delay: n * 0.035 })
          .to(it, { y: -0.16 * h, duration: 0.12, ease: "power2.out", overwrite: "auto" })
          .to(it, { y: 0, duration: 0.45, ease: "elastic.out(1, 0.55)" });
      }
      if (hov !== cur) raiseItem(hov, 0);
    }

    hoveredRef.current = j;
    if (j !== cur) {
      raiseItem(cur, 0);
      raiseItem(j, 1);
    } else {
      raiseItem(cur, 2);
    }
  };

  const handleRowPointerLeave = () => {
    const hov = hoveredRef.current;
    const cur = curRef.current;
    if (hov >= 0 && hov !== cur) raiseItem(hov, 0);
    hoveredRef.current = -1;
    raiseItem(cur, 2);
  };

  const shelfItemSize = Math.max(62, Math.min(96, Math.round(coverSize * 0.34)));

  return (
    <div className={cn("flex h-full flex-col", className)}>
      {/* Header matching kiabai.me .slabel */}
      <div className="mb-3.5 flex items-center gap-2 text-[14px] font-medium text-[#0E1011]">
        <MusicNoteIcon className="h-[18px] w-[18px] shrink-0 text-[#0E1011]" />
        <span>My playlist</span>
      </div>

      {/* Spotify Embed Player (height: 80px) */}
      <div className="relative h-[80px] shrink-0 overflow-hidden rounded-[12px] bg-[#181818] shadow-[-6px_8px_16px_rgba(20,40,50,0.16)]">
        {isVisibleHost && !apiActive && (
          <iframe
            key={currentTrack.id}
            title={`${currentTrack.title} by ${currentTrack.artist} on Spotify`}
            src={`https://open.spotify.com/embed/track/${currentTrack.id}?utm_source=generator&theme=0`}
            className="block h-[80px] w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        )}
        <div
          ref={playerMountRef}
          className={apiActive ? "h-[80px] w-full" : "hidden"}
        />
      </div>

      {/* Vinyl Stand + 15-Song Overlapping Shelf */}
      <div
        ref={stageRef}
        className="mt-5 flex min-h-[340px] flex-1 flex-col items-center justify-between gap-4"
        style={
          {
            "--C": `${coverSize}px`,
            "--S": `${shelfItemSize}px`,
          } as CSSProperties
        }
      >
        {/* Stand with Cover + Protruding Spinning Vinyl + Front Ledge */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleStandPress}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleStandPress();
            }
          }}
          aria-label={`Play or pause ${currentTrack.title} by ${currentTrack.artist}`}
          className="relative w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007AFF]"
          style={{ height: `${coverSize + 10}px` }}
        >
          {/* Vinyl Disc */}
          <div
            ref={discRef}
            aria-hidden="true"
            className="kb-disc"
            style={{
              left: `calc((100% - var(--C) * 1.37) / 2 + var(--C) * 0.04)`,
              top: `calc(var(--C) * 0.04)`,
              width: `calc(var(--C) * 0.92)`,
              height: `calc(var(--C) * 0.92)`,
              zIndex: 1,
            }}
          >
            <div ref={spinElRef} className="kb-spin">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentTrack.cover}
                alt=""
                draggable={false}
                className="pointer-events-none absolute left-[31%] top-[31%] h-[38%] w-[38%] select-none rounded-full object-cover"
              />
            </div>
          </div>

          {/* Previous Cover (underlay during crossfade) */}
          {prevIdx !== null && (
            <div
              ref={standBackRef}
              aria-hidden="true"
              className="absolute top-0 z-[2] overflow-hidden rounded-[6px] bg-[#e8e5df] shadow-[-10px_14px_22px_-10px_rgba(20,40,50,0.45)]"
              style={{
                left: `calc((100% - var(--C) * 1.37) / 2)`,
                width: `var(--C)`,
                height: `var(--C)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={playlistTracks[prevIdx].cover}
                alt=""
                draggable={false}
                className="pointer-events-none block h-full w-full select-none object-cover"
              />
            </div>
          )}

          {/* Active Album Cover */}
          <div
            ref={standTopRef}
            className="absolute top-0 z-[3] overflow-hidden rounded-[6px] bg-[#e8e5df] shadow-[-10px_14px_22px_-10px_rgba(20,40,50,0.45)]"
            style={{
              left: `calc((100% - var(--C) * 1.37) / 2)`,
              width: `var(--C)`,
              height: `var(--C)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentTrack.cover}
              alt={`${currentTrack.title} by ${currentTrack.artist}`}
              draggable={false}
              className="pointer-events-none block h-full w-full select-none object-cover"
            />
          </div>

          <i className="kb-ledge" aria-hidden="true" />
        </div>

        {/* 15-Song Overlapping Shelf */}
        <div
          ref={shelfRef}
          className="relative w-full shrink-0"
          style={{ height: `${shelfItemSize + 10}px` }}
        >
          <div
            ref={rowRef}
            onPointerMove={handleRowPointerMove}
            onPointerLeave={handleRowPointerLeave}
            className="absolute left-3 right-3 top-0"
            style={{ height: `${shelfItemSize}px` }}
          >
            {playlistTracks.map((track, idx) => (
              <button
                key={track.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => togglePlayOrPick(idx)}
                aria-label={`Play ${track.title} by ${track.artist}`}
                title={`${track.title} — ${track.artist}`}
                className={cn(
                  "kb-shelf-item focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007AFF]",
                  idx === currentIdx && "is-selected"
                )}
                style={{
                  left: `calc(${idx} * (100% - var(--S)) / ${playlistTracks.length - 1})`,
                  width: `var(--S)`,
                  height: `var(--S)`,
                  zIndex: idx === currentIdx ? 52 : 40 - idx,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={track.cover}
                  alt={`${track.title} by ${track.artist}`}
                  draggable={false}
                  loading="lazy"
                  className="pointer-events-none block h-full w-full select-none object-cover"
                />
              </button>
            ))}
          </div>
          <i className="kb-ledge" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
