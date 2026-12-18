import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { AboutContent, Testimonial } from '../lib/supabase';

const About = () => {
    const [about, setAbout] = useState<AboutContent | null>(null);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const [aboutRes, testRes] = await Promise.all([
                supabase.from('about_content').select('*').limit(1).single(),
                supabase.from('testimonials').select('*').eq('is_active', true).limit(6),
            ]);
            if (aboutRes.data) setAbout(aboutRes.data);
            if (testRes.data) setTestimonials(testRes.data);
        };
        fetchData();
    }, []);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>About Us</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Our Legacy of Care</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        {about?.tagline || 'Dedicated to providing exceptional healthcare services to women across Kutch and Gujarat.'}
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container grid grid-cols-2 gap-12 items-center">
                    <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset: 0, background: 'var(--accent-light)', borderRadius: 'var(--radius-lg)', transform: 'rotate(-3deg)' }} />
                        <img
                            src={about?.image_url_1 || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'}
                            alt="Hospital"
                            style={{ borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1, boxShadow: 'var(--shadow-lg)', width: '100%' }}
                        />
                    </div>
                    <div>
                        <span className="section-label">Who We Are</span>
                        <h2 className="section-title" style={{ fontSize: '2rem' }}>{about?.hospital_name || 'Jogal Women\'s Hospital'}</h2>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1rem', lineHeight: 1.8 }}>
                            {about?.description || 'Jogal Women\'s Hospital is the best place for women\'s health and wellness in Kutch — Gujarat.'}
                        </p>
                        {about?.mission && (
                            <div style={{ background: 'var(--accent-light)', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius)', marginBottom: '1rem', borderLeft: '4px solid var(--accent)' }}>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '0.3rem', fontFamily: "'Inter', sans-serif" }}>Our Mission</h4>
                                <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.7 }}>{about.mission}</p>
                            </div>
                        )}
                        {about?.vision && (
                            <div style={{ background: 'var(--primary-light)', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius)', marginBottom: '2rem', borderLeft: '4px solid var(--primary)' }}>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.3rem', fontFamily: "'Inter', sans-serif" }}>Our Vision</h4>
                                <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.7 }}>{about.vision}</p>
                            </div>
                        )}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {[
                                { val: about?.years_experience || '10+', label: 'Years Experience' },
                                { val: about?.happy_patients || '5000+', label: 'Happy Patients' },
                                { val: about?.expert_staff || '20+', label: 'Expert Staff' },
                                { val: about?.emergency_text || '24/7', label: 'Emergency Care' },
                            ].map(s => (
                                <div key={s.label} className="card" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)', fontFamily: "'Playfair Display', serif" }}>{s.val}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: 4 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {testimonials.length > 0 && (
                <section className="section" style={{ background: 'var(--off-white)' }}>
                    <div className="container text-center">
                        <span className="section-label">Testimonials</span>
                        <h2 className="section-title" style={{ marginBottom: '3rem' }}>What Patients Say</h2>
                        <div className="grid grid-cols-3 gap-8">
                            {testimonials.map(t => (
                                <div key={t.id} className="card" style={{ textAlign: 'left', padding: '2rem' }}>
                                    <div className="flex gap-2" style={{ marginBottom: '1rem' }}>
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <svg key={i} style={{ width: 16, height: 16, color: i < t.rating ? '#facc15' : '#ddd' }} fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p style={{ fontStyle: 'italic', color: 'var(--text-body)', marginBottom: '1.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>"{t.review}"</p>
                                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                        <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>{t.patient_name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.source}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default About;
