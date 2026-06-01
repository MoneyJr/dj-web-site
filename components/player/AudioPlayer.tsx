"use client";
import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, Music } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";

// Demo tracks with public domain audio URLs
const demoTracks = [
  {
    id: "t1",
    title: "Void Protocol",
    artist: "NEON PULSE",
    duration: 180,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "t2",
    title: "Northern Lights",
    artist: "AURORA WAVE",
    duration: 200,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "t3",
    title: "Machine Age",
    artist: "CIRCUIT BREAKER",
    duration: 220,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export function AudioPlayer() {
  const { audioPlaying, setAudioPlaying } = useAppStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [visible, setVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const track = demoTracks[currentTrackIdx];

  useEffect(() => {
    if (audioPlaying) {
      setVisible(true);
      setIsPlaying(true);
      audioRef.current?.play();
    }
  }, [audioPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
      setVisible(true);
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleNext = () => {
    setCurrentTrackIdx((i) => (i + 1) % demoTracks.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const handlePrev = () => {
    setCurrentTrackIdx((i) => (i - 1 + demoTracks.length) % demoTracks.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!visible) {
    return (
      <button
        onClick={() => { setVisible(true); togglePlay(); }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-lg hover:shadow-purple-500/40 transition-all hover:scale-110"
        title="Open Audio Player"
      >
        <Music className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        <audio ref={audioRef} src={track.audioUrl} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} onEnded={handleNext} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 glass-heavy border-t border-white/08 animate-slide-up">
      <audio
        ref={audioRef}
        src={track.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleNext}
      />

      {/* Progress bar (full width, above player) */}
      <div className="relative h-0.5 bg-white/08">
        <div
          className="absolute h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-3 sm:gap-4 md:gap-6">
        {/* Track info */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className={cn(
            "w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-400/20 border border-purple-500/20 flex items-center justify-center flex-shrink-0",
            isPlaying && "animate-spin-slow"
          )}>
            <Music className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-slate-200 truncate">{track.title}</p>
            <p className="text-xs text-slate-500 truncate hidden xs:block">{track.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button onClick={handlePrev} className="text-slate-500 hover:text-slate-200 transition-colors hidden xs:block">
            <SkipBack className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={togglePlay}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center hover:shadow-lg hover:shadow-purple-500/30 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white ml-0.5" />}
          </button>
          <button onClick={handleNext} className="text-slate-500 hover:text-slate-200 transition-colors hidden xs:block">
            <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Seek + time */}
        <div className="hidden sm:flex items-center gap-3 flex-1 max-w-xs">
          <span className="text-xs text-slate-600 font-mono w-9 text-right">
            {formatDuration(Math.floor(currentTime))}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="audio-progress flex-1"
            style={{ "--progress": `${progress}%` } as React.CSSProperties}
          />
          <span className="text-xs text-slate-600 font-mono w-9">
            {formatDuration(Math.floor(duration))}
          </span>
        </div>

        {/* Volume */}
        <div className="hidden md:flex items-center gap-2">
          <button onClick={() => setMuted(!muted)} className="text-slate-500 hover:text-slate-200 transition-colors">
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="audio-progress w-20"
          />
        </div>

        {/* Close */}
        <button
          onClick={() => { setVisible(false); audioRef.current?.pause(); setIsPlaying(false); setAudioPlaying(null); }}
          className="text-slate-600 hover:text-slate-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
