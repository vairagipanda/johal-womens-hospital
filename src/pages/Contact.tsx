import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { MapPin, Phone, Mail, CalendarDays, CheckCircle2 } from 'lucide-react';
import type { Doctor, SiteSettings } from '../lib/supabase';

const Contact = () => {
    const [doctors, setDoctors] = useState<Pick<Doctor, 'id' | 'name' | 'specialization'>[]>([]);
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [formData, setFormData] = useState({
        patient_name: '', patient_email: '', patient_phone: '',
        date: '', time: 'Morning (9 AM - 1 PM)', doctor_id: '', notes: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            const [docRes, setRes] = await Promise.all([
                supabase.from('doctors').select('id, name, specialization').eq('is_active', true).order('sort_order'),
                supabase.from('site_settings').select('*').limit(1).single(),
            ]);
            if (docRes.data?.length) {
                setDoctors(docRes.data);
                setFormData(prev => ({ ...prev, doctor_id: docRes.data[0].id }));
            }
            if (setRes.data) setSettings(setRes.data);
        };
        fetchData();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { error } = await supabase.from('appointments').insert([{ ...formData, status: 'pending' }]);
            if (error) throw error;
            setSuccess(true);
            setFormData({ patient_name: '', patient_email: '', patient_phone: '', date: '', time: 'Morning (9 AM - 1 PM)', doctor_id: doctors[0]?.id || '', notes: '' });
        } catch (err: any) {
            setError(err.message || 'Failed to book. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Get in Touch</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Contact & Book Appointment</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        Schedule your visit or reach out for any medical queries.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container grid grid-cols-2 gap-12">
                    <div>
                        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Reach Us</h2>
                        <InfoCard icon={<MapPin />} title="Location" text={settings?.address || 'Bhuj, Gujarat'} />
                        <InfoCard icon={<Phone />} title="Phone Number" text={settings?.phone || '+91 9601426225'} />
                        <InfoCard icon={<Mail />} title="Email Address" text={settings?.email || 'care@jogalwomenshospital.com'} />
                        {settings?.google_maps_embed && (
                            <div style={{ marginTop: '2rem', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                                <iframe title="Hospital Location" src={settings.google_maps_embed} width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy" />
                            </div>
                        )}
                    </div>

                    <div className="card" style={{ padding: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CalendarDays size={22} style={{ color: 'var(--accent)' }} /> Book Consultation
                        </h3>
                        {success ? (
                            <div className="text-center" style={{ padding: '3rem 1rem' }}>
                                <CheckCircle2 size={56} style={{ color: '#22c55e', margin: '0 auto 1rem' }} />
                                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Appointment Request Sent!</h4>
                                <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Our team will contact you shortly to confirm.</p>
                                <button onClick={() => setSuccess(false)} className="btn btn-primary">Book Another</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">Full Name *</label>
                                    <input required type="text" name="patient_name" value={formData.patient_name} onChange={handleChange} className="form-control" placeholder="Your full name" />
                                </div>
                                <div className="form-row-2">
                                    <div className="form-group">
                                        <label className="form-label">Phone *</label>
                                        <input required type="tel" name="patient_phone" value={formData.patient_phone} onChange={handleChange} className="form-control" placeholder="+91 xxxxx xxxxx" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input type="email" name="patient_email" value={formData.patient_email} onChange={handleChange} className="form-control" placeholder="email@example.com" />
                                    </div>
                                </div>
                                <div className="form-row-2">
                                    <div className="form-group">
                                        <label className="form-label">Date *</label>
                                        <input required type="date" name="date" value={formData.date} onChange={handleChange} className="form-control" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Preferred Time</label>
                                        <select name="time" value={formData.time} onChange={handleChange} className="form-control">
                                            <option>Morning (9 AM - 1 PM)</option>
                                            <option>Afternoon (2 PM - 5 PM)</option>
                                            <option>Evening (6 PM - 9 PM)</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Doctor / Department</label>
                                    <select name="doctor_id" value={formData.doctor_id} onChange={handleChange} className="form-control">
                                        {doctors.map(d => (
                                            <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Notes (Optional)</label>
                                    <textarea name="notes" value={formData.notes} onChange={handleChange} className="form-control" rows={3} placeholder="Describe your concern..." />
                                </div>
                                {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem' }}>{error}</p>}
                                <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}>
                                    {loading ? 'Submitting...' : 'Confirm Appointment'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

const InfoCard = ({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) => (
    <div className="flex gap-4" style={{ marginBottom: '1.5rem', alignItems: 'flex-start' }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {icon}
        </div>
        <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', fontFamily: "'Inter', sans-serif" }}>{title}</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.6 }}>{text}</p>
        </div>
    </div>
);

export default Contact;
