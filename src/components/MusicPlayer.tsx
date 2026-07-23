'use client';

interface Track {
  title: string;
  artist: string;
  src: string;
}

interface MusicPlayerProps {
  tracks: Track[];
}

export default function MusicPlayer({ tracks }: MusicPlayerProps) {
  // Mini player for local mp3 files (fallback)
  // Primary: NetEase iframe embed handled in page
  return null; // placeholder — NetEase iframe used by default
}
