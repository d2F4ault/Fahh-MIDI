import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useRef } from "react";
import { formatTime, type Song } from "../engine/midi";
import type { Player, PlayerSnapshot } from "../engine/player";
import type { AudioSettings, SyncConfig } from "../engine/types";
import { cn } from "../utils/cn";
import { Logo, YouTubeMark } from "./chrome";

export const FAHH_CHANNEL_URL = "https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw";
export const FAHH_SUBSCRIBE_URL = `${FAHH_CHANNEL_URL}?sub_confirmation=1`;

export type OsdEvent = {
  id: number;
  kind: "seek" | "play" | "pause";
  deltaSeconds?: number;
};

/** Subtle top rim sheen shared by minimalist glass pills. */
function RimSheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-brass-300/40 to-transparent"
    />
  );
}

export function StageOsd({ event }: { event: OsdEvent | null }) {
  if (!event) return null;

  if (event.kind === "seek" && event.deltaSeconds !== undefined) {
    const forward = event.deltaSeconds > 0;
    const isLarge = Math.abs(event.deltaSeconds) >= 10;
    const label = `${forward ? "+" : ""}${event.deltaSeconds}s`;
    return (
      <div
        key={event.id}
        aria-live="polite"
        data-testid="stage-osd"
        className={cn(
          "pointer-events-none absolute top-1/2 z-40 -translate-y-1/2",
          forward ? "right-[12%] sm:right-[16%]" : "left-[12%] sm:left-[16%]",
        )}
      >
        <div className="plaque-surface animate-osd-in relative flex items-center gap-2 rounded-2xl px-4 py-2.5">
          <RimSheen />
          <span className="flex items-center text-brass-300">
            {forward ? (
              isLarge ? (
                <span className="flex -space-x-2">
                  <ChevronRight size={17} strokeWidth={2.4} />
                  <ChevronRight size={17} strokeWidth={2.4} />
                </span>
              ) : (
                <ChevronRight size={17} strokeWidth={2.4} />
              )
            ) : isLarge ? (
              <span className="flex -space-x-2">
                <ChevronLeft size={17} strokeWidth={2.4} />
                <ChevronLeft size={17} strokeWidth={2.4} />
              </span>
            ) : (
              <ChevronLeft size={17} strokeWidth={2.4} />
            )}
          </span>
          <span className="brass-text tabular text-[17px] font-bold leading-none tracking-tight [font-variant-numeric:lining-nums_tabular-nums]">
            {label}
          </span>
        </div>
      </div>
    );
  }

  const isPlay = event.kind === "play";
  return (
    <div
      key={event.id}
      aria-live="polite"
      data-testid="stage-osd"
      className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className="plaque-surface animate-osd-in relative flex h-12 w-12 items-center justify-center rounded-full text-brass-200"
        aria-label={isPlay ? "Playing" : "Paused"}
      >
        <RimSheen />
        {isPlay ? <Play size={19} fill="currentColor" className="ml-0.5" /> : <Pause size={19} fill="currentColor" />}
      </div>
    </div>
  );
}

interface CleanHudProps {
  visible: boolean;
  player: Player;
  snap: PlayerSnapshot;
  song: Song;
  sync: SyncConfig;
  audio: AudioSettings;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onToggleAudio: () => void;
  onOpenFile: () => void;
  onShowControls: () => void;
  onToggleFullscreen: () => void;
}

export function CleanHud({
  visible,
  player,
  snap,
  song,
  sync,
  audio,
  isFullscreen,
  onTogglePlay,
  onToggleAudio,
  onOpenFile,
  onShowControls,
  onToggleFullscreen,
}: CleanHudProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tMin = -sync.leadInSeconds;
  const tMax = song.duration + sync.tailOutSeconds;
  const span = Math.max(0.01, tMax - tMin);
  const frac = Math.max(0, Math.min(1, (snap.t - tMin) / span));
  const leadFrac = sync.leadInSeconds / span;
  const pts = song.densityBins.map((b, i) => `${((i + 0.5) / song.densityBins.length) * 100},${100 - b * 88}`).join(" ");

  const seekFromEvent = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return;
      const r = trackRef.current.getBoundingClientRect();
      const f = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
      player.seek(tMin + f * span);
    },
    [player, tMin, span],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    seekFromEvent(e.clientX);
    const move = (ev: PointerEvent) => seekFromEvent(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <>
      {/* Top-right controls: secondary Channel subscribe box + primary Open / Studio / Fullscreen box */}
      <div
        className={cn(
          "pointer-events-none absolute right-4 top-4 z-30 flex items-center gap-2.5",
          visible
            ? "opacity-100 translate-y-0 transition-all duration-150 ease-out"
            : "opacity-0 -translate-y-1 transition-all duration-300 ease-in",
        )}
      >
        {/* Secondary: Official YouTube Subscribe box (clickable anywhere in box) */}
        <a
          href={FAHH_SUBSCRIBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="plaque-surface pointer-events-auto group relative flex h-8 items-center gap-1.5 rounded-xl px-2.5 opacity-85 transition-all hover:border-brass-300/45 hover:opacity-100"
          title="Subscribe to the Official Fahh MIDI YouTube Channel"
        >
          <RimSheen />
          <YouTubeMark height={14} />
          <span className="serif brass-text hidden text-[13.5px] font-semibold leading-none tracking-tight sm:inline">Fahh MIDI</span>
        </a>

        {/* Primary: Open / Studio / Fullscreen */}
        <div
          className="plaque-surface pointer-events-auto relative flex h-9 items-center gap-0.5 rounded-xl px-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <RimSheen />
          <div className="flex items-center pr-1 opacity-85">
            <Logo size={18} />
          </div>
          <span className="h-4 w-[1px] bg-white/10" />
          <button
            className="flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-medium text-bone-200 transition-colors hover:bg-white/[0.07] hover:text-brass-200"
            onClick={onOpenFile}
            title="Open .mid / .midi file (or drag & drop anywhere)"
          >
            <FolderOpen size={13.5} className="text-brass-300" />
            <span className="hidden sm:inline">Open</span>
          </button>

          <button
            className="flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-medium text-bone-100 transition-colors hover:bg-white/[0.07] hover:text-brass-200"
            onClick={onShowControls}
            title="Open Studio Settings & MP4 Export (H)"
            data-testid="show-controls-btn"
          >
            <SlidersHorizontal size={13.5} className="text-brass-300" />
            <span className="hidden sm:inline">Studio</span>
          </button>

          <button
            className="flex h-7 w-7 items-center justify-center rounded-lg text-bone-200 transition-colors hover:bg-white/[0.07] hover:text-brass-200"
            onClick={onToggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen (F)" : "Fullscreen (F)"}
            aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? <Minimize2 size={13.5} /> : <Maximize2 size={13.5} />}
          </button>
        </div>
      </div>

      {/* Bottom minimalist player bar (compact, rounded, no left box bar, clean triangle play button) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-4",
          visible
            ? "opacity-100 translate-y-0 transition-all duration-150 ease-out"
            : "opacity-0 translate-y-2 transition-all duration-300 ease-in",
        )}
      >
        <div
          className="plaque-surface pointer-events-auto relative flex w-full max-w-[500px] items-center gap-2.5 rounded-2xl px-3.5 py-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <RimSheen />

          <button
            className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-brass-300 transition-colors hover:bg-brass-400/15 hover:text-brass-200 active:scale-95"
            onClick={onTogglePlay}
            title="Play / Pause (Space / Enter / K)"
            aria-label={snap.playing ? "Pause" : "Play"}
            data-testid="hud-play-btn"
          >
            {snap.playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" className="ml-0.5" />}
          </button>

          <div className="flex flex-none items-baseline gap-1 font-mono text-[10.5px]">
            <span className="tabular font-semibold text-bone-100">{formatTime(Math.max(0, snap.t), false)}</span>
            <span className="text-bone-600">/</span>
            <span className="tabular text-bone-500">{formatTime(song.duration, false)}</span>
          </div>

          {/* Note-density recessed groove scrubber */}
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Timeline"
            aria-valuemin={Math.round(tMin)}
            aria-valuemax={Math.round(tMax)}
            aria-valuenow={Math.round(snap.t)}
            onPointerDown={onPointerDown}
            className="group relative flex h-6 flex-1 cursor-pointer touch-none select-none items-center"
          >
            <div className="relative h-3 w-full overflow-hidden rounded-full border border-brass-500/20 bg-black/55 shadow-[inset_0_1px_3px_rgba(0,0,0,0.85)]">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hud-dens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e2b256" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#e2b256" stopOpacity="0.04" />
                  </linearGradient>
                </defs>
                <g transform={`translate(${leadFrac * 100},0) scale(${song.duration / span},1)`}>
                  <polygon points={`0,100 ${pts} 100,100`} fill="url(#hud-dens)" />
                </g>
              </svg>
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brass-500/15 to-brass-400/35"
                style={{ width: `${frac * 100}%` }}
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-1 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-brass-200 to-brass-500 shadow-[0_0_8px_rgb(var(--accent-rgb)/.9)]"
              style={{ left: `${frac * 100}%` }}
            >
              <div className="absolute -top-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-brass-700 bg-brass-200 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>

          <button
            className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-bone-300 transition-colors hover:bg-white/[0.07] hover:text-brass-200"
            onClick={onToggleAudio}
            title={audio.enabled ? "Mute Audio (M)" : "Unmute Audio (M)"}
            aria-label={audio.enabled ? "Mute" : "Unmute"}
          >
            {audio.enabled ? <Volume2 size={13.5} className="text-brass-300" /> : <VolumeX size={13.5} />}
          </button>
        </div>
      </div>
    </>
  );
}
