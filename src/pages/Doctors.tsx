import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Doctor } from '../lib/supabase';

const Doctors = () => {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data, error } = await supabase.from('doctors').select('*').eq('is_active', true).order('sort_order');
                if (error) throw error;
                if (data?.length) setDoctors(data);
            } catch { /* empty state */ }
            finally { setLoading(false); }
        };
        fetchDoctors();
    }, []);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Our Team</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Meet Our Specialists</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        A team of renowned specialists dedicated to women's healthcare.
                    </p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    {loading ? (
                        <div className="text-center" style={{ padding: '3rem' }}>Loading doctors...</div>
                    ) : (
                        <div className="grid grid-cols-3 gap-8">
                            {doctors.map(doctor => (
                                <div key={doctor.id} style={{
                                    background: 'var(--white)', borderRadius: 'var(--radius-lg)',
                                    overflow: 'hidden', border: '1px solid var(--border)', transition: 'var(--transition)',
                                }}
                                    onMouseEnter={e => { (e.currentTarget).style.transform = 'translateY(-6px)'; (e.currentTarget).style.boxShadow = 'var(--shadow-lg)'; }}
                                    onMouseLeave={e => { (e.currentTarget).style.transform = 'translateY(0)'; (e.currentTarget).style.boxShadow = 'none'; }}>
                                    <div style={{ height: 280, overflow: 'hidden', position: 'relative' }}>
                                        <img
                                            src={doctor.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80'}
                                            alt={doctor.name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                                            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                                        />
                                        <div style={{ position: 'absolute', bottom: 0, width: '100%', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: '2rem 1.5rem 1rem' }}>
                                            <h3 style={{ color: 'white', fontSize: '1.2rem', margin: 0 }}>{doctor.name}</h3>
                                            <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{doctor.specialization}</p>
                                        </div>
                                    </div>
                                    <div style={{ padding: '1.5rem' }}>
                                        {doctor.qualification && (
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', fontFamily: "'Inter', sans-serif" }}>{doctor.qualification}</p>
                                        )}
                                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>{doctor.bio}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                            <span style={{ fontSize: '0.8rem', fontWeight: 600, background: 'var(--accent-light)', color: 'var(--accent)', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)' }}>
                                                {doctor.experience}
                                            </span>
                                            <a href="/contact" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem' }}>Book Consult →</a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Doctors;
