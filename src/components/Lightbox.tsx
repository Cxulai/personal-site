'use client';

import { useEffect, useCallback } from 'react';
import type { Photo } from '@/lib/types';

interface LightboxProps {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function Lightbox({ photo, onClose, onPrev, onNext, hasPrev, hasNext }: LightboxProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    if (e.key === 'ArrowRight' && hasNext) onNext();
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={onClose}>
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl z-10"
        aria-label="关闭"
      >
        ✕
      </button>

      {/* Prev */}
      {hasPrev && (
        <button
          onClick={e => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 text-white/80 hover:text-white text-4xl z-10"
          aria-label="上一张"
        >
          ‹
        </button>
      )}

      {/* Image */}
      <div className="max-w-[90vw] max-h-[85vh]" onClick={e => e.stopPropagation()}>
        <img
          src={`/images/photos/${photo.image}`}
          alt={photo.title}
          className="max-w-full max-h-[85vh] object-contain rounded-lg"
        />
        <div className="mt-4 text-white text-center">
          <h3 className="text-lg font-semibold">{photo.title}</h3>
          {photo.description && <p className="text-white/70 text-sm mt-1">{photo.description}</p>}
        </div>
      </div>

      {/* Next */}
      {hasNext && (
        <button
          onClick={e => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 text-white/80 hover:text-white text-4xl z-10"
          aria-label="下一张"
        >
          ›
        </button>
      )}
    </div>
  );
}
