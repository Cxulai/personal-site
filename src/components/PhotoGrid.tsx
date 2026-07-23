'use client';

import { useState } from 'react';
import type { Photo } from '@/lib/types';
import Lightbox from './Lightbox';

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const currentPhoto = index !== null ? photos[index] : null;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo, i) => (
          <div
            key={photo.slug}
            className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-square bg-gray-100"
            onClick={() => setIndex(i)}
          >
            <img
              src={`/images/photos/${photo.image}`}
              alt={photo.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end p-4">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <h3 className="text-white font-medium text-sm">{photo.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {currentPhoto && (
        <Lightbox
          photo={currentPhoto}
          onClose={() => setIndex(null)}
          onPrev={() => setIndex(Math.max(0, index! - 1))}
          onNext={() => setIndex(Math.min(photos.length - 1, index! + 1))}
          hasPrev={index! > 0}
          hasNext={index! < photos.length - 1}
        />
      )}
    </>
  );
}
