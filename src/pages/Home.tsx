import { useEffect, useState } from 'react';
import { ArrowRight, HeartPulse, Baby, Stethoscope, Activity, Shield, Star, Clock, Microscope, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { HeroSlider, Service, Testimonial, AboutContent } from '../lib/supabase';

const iconMap: Record<string, ReactNode> = {
    Baby: <Baby size={32} />, HeartPulse: <HeartPulse size={32} />, Activity: <Activity size={32} />,
    Stethoscope: <Stethoscope size={32} />, Shield: <Shield size={32} />, Microscope: <Microscope size={32} />,
};

const Home = () => {
    const [sliders, setSliders] = useState<HeroSlider[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [services, setServices] = useState<Service[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [about, setAbout] = useState<AboutContent | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const [slidersRes, servicesRes, testimonialsRes, aboutRes] = await Promise.all([
                supabase.from('hero_sliders').select('*').eq('is_active', true).order('sort_order'),
                supabase.from('services').select('*').eq('is_active', true).order('sort_order').limit(4),
                supabase.from('testimonials').select('*').eq('is_active', true).limit(6),
                supabase.from('about_content').select('*').limit(1).single(),
            ]);
            if (slidersRes.data?.length) setSliders(slidersRes.data);
            if (servicesRes.data?.length) setServices(servicesRes.data);
            if (testimonialsRes.data?.length) setTestimonials(testimonialsRes.data);
            if (aboutRes.data) setAbout(aboutRes.data);
        };
        fetchData();
    }, []);

    // Auto-slide
    useEffect(() => {
        if (sliders.length <= 1) return;
        const interval = setInterval(() => setCurrentSlide(prev => (prev + 1) % sliders.length), 5000);
        return () => clearInterval(interval);
    }, [sliders.length]);

    const slide = sliders[currentSlide];

    return (
        <div>
            {/* Hero Slider */}
            <section style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 50%, #0a0a1a 100%)',
                position: 'relative', overflow: 'hidden', minHeight: '85vh', display: 'flex', alignItems: 'center',
            }}>
                <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(233,30,140,0.15) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', bottom: '-30%', left: '-15%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(233,30,140,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />

                <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '4rem', paddingBottom: '4rem' }}>
                    <div className="grid grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in-up" key={currentSlide}>
                            <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>
                                A New Era of Women's Healthcare
                            </span>
                            <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)', color: 'white', lineHeight: 1.15, marginBottom: '1.5rem', marginTop: '1rem' }}>
                                {slide?.title || 'Expert Care for Every Stage of Womanhood'}
                            </h1>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', maxWidth: 520 }}>
                                {slide?.subtitle || 'Top-notch maternity, gynecology, and infertility services in Kutch, Gujarat.'}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to={slide?.button_link || '/contact'} className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                                    {slide?.button_text || 'Book Appointment'}
                                </Link>
                                <Link to="/services" className="btn btn-white" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                                    Our Services
                                </Link>
                            </div>
                        </div>

                        <div style={{ position: 'relative' }}>
                            <img
                                src={slide?.image_url || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80'}
                                alt="Hospital"
                                onError={e => {
                                    e.currentTarget.src = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80';
                                }}
                                style={{
                                    borderRadius: 'var(--radius-lg)', boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
                                    width: '100%', height: 480, objectFit: 'cover', border: '3px solid rgba(255,255,255,0.1)',
                                    transition: 'opacity 0.5s ease',
                                }}
                            />
                            {/* Slider Controls */}
                            {sliders.length > 1 && (
                                <div style={{ position: 'absolute', bottom: 20, right: 20, display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                                    <button onClick={() => setCurrentSlide(prev => (prev - 1 + sliders.length) % sliders.length)}
                                        style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button onClick={() => setCurrentSlide(prev => (prev + 1) % sliders.length)}
                                        style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            )}
                            {/* Floating card */}
                            <div className="glass-card animate-float hero-float-card">
                                <div className="flex items-center gap-3">
                                    <div style={{ background: 'var(--accent)', color: 'white', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <HeartPulse size={22} />
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 700, fontSize: '1.3rem', color: 'var(--primary)', lineHeight: 1 }}>{about?.emergency_text || '24/7'}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Emergency Care</p>
                                    </div>
                                </div>
                            </div>
                            {/* Slide dots */}
                            {sliders.length > 1 && (
                                <div style={{ position: 'absolute', bottom: -40, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
                                    {sliders.map((_, i) => (
                                        <button key={i} onClick={() => setCurrentSlide(i)}
                                            style={{ width: i === currentSlide ? 24 : 8, height: 8, borderRadius: 4, background: i === currentSlide ? 'var(--accent)' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section style={{
                background: 'linear-gradient(135deg, #D9267B 0%, #B31962 100%)',
                padding: '2.25rem 0',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -4px 12px rgba(90,10,48,0.25)',
            }}>
                <div className="container">
                    <div className="grid grid-cols-4 gap-8" style={{ textAlign: 'center', color: 'white' }}>
                        <StatItem value={about?.years_experience || '10+'} label="Years Experience" />
                        <StatItem value={about?.happy_patients || '5000+'} label="Happy Patients" />
                        <StatItem value={about?.expert_staff || '20+'} label="Expert Staff" />
                        <StatItem value={about?.emergency_text || '24/7'} label="Emergency Care" />
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '3.5rem' }}>
                        <span className="section-label">What We Offer</span>
                        <h2 className="section-title">Our Expertise in Women's Health</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Comprehensive care from routine checkups to specialized treatments like IVF and minimally invasive surgery.
                        </p>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        {services.map(s => (
                            <ServiceCard key={s.id} icon={iconMap[s.icon_name] || <Stethoscope size={32} />} title={s.title} desc={s.description || ''} />
                        ))}
                    </div>
                    <div className="text-center" style={{ marginTop: '3rem' }}>
                        <Link to="/services" className="btn btn-outline">
                            View All Services <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="section" style={{ background: 'var(--primary)' }}>
                <div className="container grid grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>About Us</span>
                        <h2 style={{ color: 'white', fontSize: '2.2rem', marginBottom: '1.5rem' }}>Designed for Women, Built with Care</h2>
                        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                            {about?.description || 'Every detail of our hospital has been designed with women\'s needs at the center.'}
                        </p>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                            <FeatureItem text="Multidisciplinary facility with latest technology" />
                            <FeatureItem text="Trusted gynecologists and fertility experts" />
                            <FeatureItem text="Personalized care plans for every patient" />
                        </ul>
                        <Link to="/about" className="btn btn-white">Read Our Story</Link>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <img src={about?.image_url_1 || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=500&q=80'} alt="Hospital Room" style={{ borderRadius: 'var(--radius)', objectFit: 'cover', height: 280, width: '100%', marginTop: '2rem' }} />
                        <img src={about?.image_url_2 || 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=500&q=80'} alt="Medical Equipment" style={{ borderRadius: 'var(--radius)', objectFit: 'cover', height: 280, width: '100%' }} />
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            {testimonials.length > 0 && (
                <section className="section" style={{ background: 'var(--off-white)' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '3rem' }}>
                            <span className="section-label">Testimonials</span>
                            <h2 className="section-title">What Our Patients Say</h2>
                        </div>
                        <div className="grid grid-cols-3 gap-8">
                            {testimonials.slice(0, 3).map(t => (
                                <TestimonialCard key={t.id} name={t.patient_name} text={t.review} rating={t.rating} source={t.source} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '3rem' }}>
                        <span className="section-label">Why Choose Us</span>
                        <h2 className="section-title">Why {about?.hospital_name || 'Jogal Women\'s Hospital'}?</h2>
                    </div>
                    <div className="grid grid-cols-3 gap-8">
                        <WhyCard icon={<Shield size={28} />} title="Safe & Trusted" desc="We follow the highest safety protocols with state-of-the-art equipment and experienced professionals." />
                        <WhyCard icon={<Star size={28} />} title="Patient-First Care" desc="Our compassionate approach ensures every woman feels heard, respected, and supported." />
                        <WhyCard icon={<Clock size={28} />} title="24/7 Availability" desc="Round-the-clock emergency services with dedicated gynecology and obstetrics specialists." />
                    </div>
                </div>
            </section>
        </div>
    );
};

const StatItem = ({ value, label }: { value: string; label: string }) => (
    <div>
        <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{value}</div>
        <div style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: 4 }}>{label}</div>
    </div>
);

const ServiceCard = ({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) => (
    <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <div style={{
            width: 68, height: 68, borderRadius: '20px',
            background: 'linear-gradient(145deg, #FFF5FA 0%, #FCE0EE 100%)',
            color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.25rem', transition: 'var(--spring)',
            boxShadow: '0 8px 18px -4px rgba(217,38,123,0.18), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -2px 4px rgba(217,38,123,0.08)',
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
    </div>
);

const FeatureItem = ({ text }: { text: string }) => (
    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
        <span style={{ fontSize: '0.95rem' }}>{text}</span>
    </li>
);

const WhyCard = ({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) => (
    <div className="card" style={{ padding: '2.5rem 2rem' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
    </div>
);

const TestimonialCard = ({ name, text, rating, source }: { name: string; text: string; rating: number; source: string }) => (
    <div className="card" style={{ textAlign: 'left', padding: '2rem' }}>
        <div className="flex gap-2" style={{ marginBottom: '1rem' }}>
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} style={{ width: 16, height: 16, color: i < rating ? '#facc15' : '#ddd' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
        <p style={{ fontStyle: 'italic', color: 'var(--text-body)', marginBottom: '1.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>"{text}"</p>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
            <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>{name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{source}</div>
        </div>
    </div>
);

export default Home;
