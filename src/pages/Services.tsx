import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Stethoscope, Baby, HeartPulse, Activity, Shield, Microscope } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Service } from '../lib/supabase';

const iconMap: Record<string, ReactNode> = {
    Baby: <Baby size={28} />, HeartPulse: <HeartPulse size={28} />, Activity: <Activity size={28} />,
    Stethoscope: <Stethoscope size={28} />, Shield: <Shield size={28} />, Microscope: <Microscope size={28} />,
};

const Services = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data, error } = await supabase.from('services').select('*').eq('is_active', true).order('sort_order');
                if (error) throw error;
                if (data?.length) setServices(data);
            } catch { /* fallback handled by empty state */ }
            finally { setLoading(false); }
        };
        fetchServices();
    }, []);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Our Services</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Comprehensive Women's Healthcare</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        From routine checkups to advanced surgical treatments, we are here for every stage.
                    </p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    {loading ? (
                        <div className="text-center" style={{ padding: '3rem' }}>Loading services...</div>
                    ) : (
                        <div className="grid grid-cols-3 gap-8">
                            {services.map(service => (
                                <div key={service.id} className="card" style={{ padding: '2.5rem 2rem', cursor: service.long_description ? 'pointer' : 'default' }}
                                    onClick={() => service.long_description && setExpandedId(expandedId === service.id ? null : service.id)}>
                                    <div style={{ width: 56, height: 56, borderRadius: 'var(--radius)', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                        {iconMap[service.icon_name || 'Stethoscope'] || <Stethoscope size={28} />}
                                    </div>
                                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>{service.title}</h3>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7 }}>{service.description}</p>
                                    {expandedId === service.id && service.long_description && (
                                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.8 }}>{service.long_description}</p>
                                        </div>
                                    )}
                                    {service.long_description && (
                                        <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, marginTop: '0.75rem', fontFamily: "'Inter', sans-serif" }}>
                                            {expandedId === service.id ? 'Show less' : 'Read more →'}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Services;
