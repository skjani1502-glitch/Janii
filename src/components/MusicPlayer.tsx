import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { motion } from 'motion/react';
import { TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="flex flex-col h-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="mb-8">
        <div className="w-full aspect-square bg-gradient-to-br from-[#222] to-[#111] border border-[#333] mb-5 flex items-center justify-center overflow-hidden">
          <motion.img
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="space-y-1">
          <h3 className="text-[1.1rem] font-medium text-text-main">{currentTrack.title}</h3>
          <p className="text-[0.8rem] text-text-dim uppercase tracking-wider">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="mt-auto space-y-6">
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center text-text-main hover:border-neon-pink hover:text-neon-pink transition-all"
          >
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button
            onClick={togglePlay}
            className="w-[54px] h-[54px] rounded-full border border-neon-pink flex items-center justify-center text-neon-pink shadow-[0_0_15px_rgba(255,0,255,0.2)] hover:shadow-[0_0_25px_rgba(255,0,255,0.4)] transition-all active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center text-text-main hover:border-neon-pink hover:text-neon-pink transition-all"
          >
            <SkipForward size={18} fill="currentColor" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="h-1 w-full bg-[#222] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-neon-pink shadow-[0_0_8px_#ff00ff]"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[0.65rem] text-text-dim font-mono">
            <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00:00'}</span>
            <span>{audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00:00'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
