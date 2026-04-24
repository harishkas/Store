import { Metadata } from 'next';
import { GalleryGrid } from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Project Gallery',
  description: 'Before and after waterproofing project gallery from works completed in Chennai.'
};

export default function GalleryPage() {
  return (
    <section className="mt-14">
      <div className="container-layout">
        <h1 className="section-title">Gallery - Before & After</h1>
        <p className="section-subtitle">Project placeholders shown below. Replace with real customer project images.</p>
      </div>
      <GalleryGrid />
    </section>
  );
}
