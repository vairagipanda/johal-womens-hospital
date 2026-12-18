import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Gallery as GalleryType } from '../lib/supabase';
import { X } from 'lucide-react';

const Gallery = () => {
    const [images, setImages] = useState<GalleryType[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<GalleryType | null>(null);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase.from('gallery').select('*').eq('is_active', true).order('sort_order');
            if (data) setImages(data);
            setLoading(false);
        };
        fetch();
    }, []);

    const categories = ['All', ...new Set(images.map(img => img.category))];
    const filtered = filter === 'All' ? images : images.filter(img => img.category === filter);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Gallery</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Our Hospital Gallery</h1>
                </div>
            </section>
            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    {categories.length > 1 && (
                        <div className="flex justify-center gap-3" style={{ marginBottom: '2rem', flexWrap: 'wrap' }}>
                            {categories.map(cat => (
                                <button key={cat} onClick={() => setFilter(cat)}
                                    className={`btn ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
                                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                    {loading ? <div className="text-center" style={{ padding: '3rem' }}>Loading...</div> : filtered.length === 0 ? (
                        <div className="text-center" style={{ padding: '4rem' }}>
                            <p style={{ color: 'var(--text-light)' }}>No gallery images yet.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                            {filtered.map(img => (
                                <div key={img.id} onClick={() => setSelectedImage(img)}
                                    style={{ borderRadius: 'var(--radius)', overflow: 'hidden', cursor: 'pointer', position: 'relative', aspectRatio: '4/3' }}>
                                    <img src={img.image_url} alt={img.title || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                                        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                                        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
                                    {img.title && (
                                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: '1.5rem 1rem 0.75rem', color: 'white', fontSize: '0.9rem', fontWeight: 600 }}>
                                            {img.title}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            {/* Lightbox */}
            {selectedImage && (
                <div onClick={() => setSelectedImage(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <button onClick={() => setSelectedImage(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={32} /></button>
                    <img src={selectedImage.image_url} alt={selectedImage.title || ''} style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: 'var(--radius)' }} />
                </div>
            )}
        </div>
    );
};

export default Gallery;
