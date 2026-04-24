import GalleryGrid from '../components/GalleryGrid';

export const metadata = {
  title: 'Waterproofing Work Gallery Chennai',
  description:
    'View before/after waterproofing project visuals for terrace, bathroom, tank, and crack treatment in Chennai.'
};

export default function GalleryPage() {
  return (
    <section className="container-pad py-14">
      <h1 className="section-title">Project Gallery (Before & After)</h1>
      <p className="mt-3 text-sm text-slate-600">Image placeholders are included. Replace with real project photos in <code>/public/images</code>.</p>
      <div className="mt-8">
        <GalleryGrid />
      </div>
    </section>
  );
}
