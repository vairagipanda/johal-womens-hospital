import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { HealthPackage } from '../lib/supabase';
import { Check } from 'lucide-react';

const HealthPackages = () => {
    const [packages, setPackages] = useState<HealthPackage[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase.from('health_packages').select('*').eq('is_active', true).order('sort_order');
            if (data) setPackages(data);
            setLoading(false);
        };
        fetch();
    }, []);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Health Packages</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Preventive Health Checkups</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        Comprehensive health packages designed specifically for women's wellness.
                    </p>
                </div>
            </section>
            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    {loading ? <div className="text-center" style={{ padding: '3rem' }}>Loading...</div> : (
                        <div className="grid grid-cols-3 gap-8" style={{ alignItems: 'start' }}>
                            {packages.map(pkg => (
                                <div key={pkg.id} className="card" style={{
                                    padding: '2.5rem 2rem', position: 'relative', overflow: 'hidden',
                                    border: pkg.is_popular ? '2px solid var(--accent)' : '1px solid var(--border)',
                                }}>
                                    {pkg.is_popular && (
                                        <div style={{ position: 'absolute', top: 16, right: -30, background: 'var(--accent)', color: 'white', padding: '0.25rem 2rem', fontSize: '0.7rem', fontWeight: 700, transform: 'rotate(45deg)', letterSpacing: '0.1em' }}>
                                            POPULAR
                                        </div>
                                    )}
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{pkg.title}</h3>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '1rem' }}>{pkg.description}</p>
                                    {pkg.price && (
                                        <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent)', fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem' }}>{pkg.price}</p>
                                    )}
                                    {pkg.features && pkg.features.length > 0 && (
                                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                            {pkg.features.map((f, i) => (
                                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-body)' }}>
                                                    <Check size={16} style={{ color: '#22c55e', flexShrink: 0 }} /> {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <Link to="/contact" className={`btn ${pkg.is_popular ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>
                                        Book Now
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default HealthPackages;
