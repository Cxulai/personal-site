import type { Metadata } from 'next';
import { getAllPhotos } from '@/lib/markdown';
import PhotoGrid from '@/components/PhotoGrid';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: '照片墙',
  description: '用照片记录生活的瞬间。',
};

export default function PhotosPage() {
  const photos = getAllPhotos();

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">照片墙</h1>

      {photos.length === 0 ? (
        <p className="text-text-muted text-center py-20">还没有照片。</p>
      ) : (
        <PhotoGrid photos={photos} />
      )}
    </div>
  );
}
