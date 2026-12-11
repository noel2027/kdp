"use client";

import { useEffect, useId, useRef, useState } from "react";

const PREVIEW_DURATION_SECONDS = 60;

type AudioPreviewPlayerProps = {
  src: string;
};

function formatTime(value: number) {
  const seconds = Math.floor(Number.isFinite(value) ? Math.max(0, value) : 0);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function AudioPreviewPlayer({ src }: AudioPreviewPlayerProps) {
  const volumeControlId = useId();
  const audioRef = useRef<HTMLAudioElement>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState("");

  function clearStopTimer() {
    if (stopTimerRef.current !== null) {
      clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }
  }

  function stopAtLimit() {
    clearStopTimer();
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = Math.min(audio.currentTime, PREVIEW_DURATION_SECONDS);
    setCurrentTime(audio.currentTime);
    setIsPlaying(false);
  }

  function scheduleStop() {
    clearStopTimer();
    const audio = audioRef.current;
    if (!audio) return;

    const remaining = Math.max(0, PREVIEW_DURATION_SECONDS - audio.currentTime);
    stopTimerRef.current = setTimeout(stopAtLimit, remaining * 1000);
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && audio.readyState >= 1) {
      setIsReady(true);
    }

    return () => {
      clearStopTimer();
      audio?.pause();
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (audio.currentTime >= PREVIEW_DURATION_SECONDS || audio.ended) {
      audio.currentTime = 0;
      setCurrentTime(0);
    }

    setError("");
    try {
      await audio.play();
    } catch {
      setError("This preview could not be played. Please try again.");
    }
  }

  async function replay() {
    const audio = audioRef.current;
    if (!audio) return;

    clearStopTimer();
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    setError("");

    try {
      await audio.play();
    } catch {
      setError("This preview could not be played. Please try again.");
    }
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.currentTime >= PREVIEW_DURATION_SECONDS) {
      stopAtLimit();
      return;
    }

    setCurrentTime(audio.currentTime);
  }

  function handleSeek(value: number) {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = value;
    setCurrentTime(value);

    if (value >= PREVIEW_DURATION_SECONDS) {
      stopAtLimit();
    } else if (!audio.paused) {
      scheduleStop();
    }
  }

  function handleVolumeChange(value: number) {
    setVolume(value);
    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  }

  const progress = Math.min(currentTime, PREVIEW_DURATION_SECONDS);

  return (
    <section className="border border-[#e6e2da] bg-[#fbfaf8] p-4 sm:p-5" aria-label="Audiobook preview player">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedMetadata={() => setIsReady(true)}
        onCanPlay={() => setIsReady(true)}
        onError={() => {
          setIsReady(false);
          setError("The audiobook preview could not be loaded. Please try again later.");
        }}
        onPlay={() => {
          setIsPlaying(true);
          scheduleStop();
        }}
        onPause={() => {
          setIsPlaying(false);
          clearStopTimer();
        }}
        onSeeked={() => {
          const audio = audioRef.current;
          if (!audio) return;
          if (audio.currentTime >= PREVIEW_DURATION_SECONDS) {
            stopAtLimit();
          } else if (!audio.paused) {
            scheduleStop();
          }
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          clearStopTimer();
          setCurrentTime(Math.min(audioRef.current?.currentTime ?? 0, PREVIEW_DURATION_SECONDS));
          setIsPlaying(false);
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-serif text-lg text-[#302e29]">Audiobook preview</h2>
          <p className="mt-1 text-xs text-[#77736c]">Listen to a 60-second sample</p>
        </div>
        <button
          type="button"
          onClick={replay}
          disabled={!isReady || Boolean(error)}
          className="inline-flex min-h-11 items-center border-b border-[#9a805d] px-1 text-sm font-medium text-[#383630] transition hover:border-[#554a38] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Replay
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={togglePlayback}
          disabled={!isReady || Boolean(error)}
          className="inline-flex min-h-11 min-w-20 items-center justify-center bg-[#302e29] px-4 text-sm font-medium text-white transition hover:bg-[#4a4841] disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={isPlaying ? "Pause audiobook preview" : "Play audiobook preview"}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <div className="min-w-0 flex-1">
          <input
            type="range"
            min={0}
            max={PREVIEW_DURATION_SECONDS}
            step={0.1}
            value={progress}
            onChange={(event) => handleSeek(Number(event.target.value))}
            disabled={!isReady || Boolean(error)}
            aria-label="Audiobook preview position"
            className="block h-11 w-full cursor-pointer accent-[#9a805d] disabled:cursor-not-allowed"
          />
          <div className="flex justify-between text-xs tabular-nums text-[#77736c]" aria-live="off">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(PREVIEW_DURATION_SECONDS)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label htmlFor={volumeControlId} className="text-xs font-medium text-[#6e6b64]">
          Volume
        </label>
        <input
          id={volumeControlId}
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(event) => handleVolumeChange(Number(event.target.value))}
          aria-label="Preview volume"
          className="h-11 w-28 cursor-pointer accent-[#9a805d]"
        />
        <p className="ml-auto text-xs text-[#77736c]" role="status" aria-live="polite">
          {error || (!isReady ? "Loading preview…" : "")}
        </p>
      </div>
    </section>
  );
}
