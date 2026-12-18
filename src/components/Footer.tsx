import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { SiteSettings } from '../lib/supabase';

const Footer = () => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase.from('site_settings').select('*').limit(1).single();
            if (data) setSettings(data);
        };
        fetch();
    }, []);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <h4 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", marginBottom: '1rem' }}>
                            {settings?.hospital_name || "Jogal Women's Hospital"}
                        </h4>
                        <p style={{ fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.5rem', color: 'rgba(255,255,255,0.5)' }}>
                            Best place for women's health and wellness in Kutch — Gujarat. Serving with compassion and clinical excellence.
                        </p>
                        <div className="flex gap-3">
                            {settings?.facebook_url && <SocialIcon href={settings.facebook_url} icon={<Facebook size={16} />} />}
                            {settings?.instagram_url && <SocialIcon href={settings.instagram_url} icon={<Instagram size={16} />} />}
                            {settings?.linkedin_url && <SocialIcon href={settings.linkedin_url} icon={<Linkedin size={16} />} />}
                            {settings?.youtube_url && <SocialIcon href={settings.youtube_url} icon={<Youtube size={16} />} />}
                            {!settings?.facebook_url && !settings?.instagram_url && (
                                <>
                                    <SocialIcon href="#" icon={<Facebook size={16} />} />
                                    <SocialIcon href="#" icon={<Instagram size={16} />} />
                                    <SocialIcon href="#" icon={<Linkedin size={16} />} />
                                </>
                            )}
                        </div>
                    </div>

                    <div>
                        <h4>Quick Links</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Treatments</Link></li>
                            <li><Link to="/doctors">Our Doctors</Link></li>
                            <li><Link to="/packages">Health Packages</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4>Our Services</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            <li><Link to="/services">Maternity Care</Link></li>
                            <li><Link to="/services">Gynecology</Link></li>
                            <li><Link to="/services">IVF & Infertility</Link></li>
                            <li><Link to="/services">Endoscopy</Link></li>
                            <li><Link to="/services">Cancer Screening</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4>Contact Us</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                            <li className="flex gap-3" style={{ alignItems: 'flex-start' }}>
                                <MapPin size={18} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }} />
                                <span style={{ fontSize: '0.85rem' }}>{settings?.address || 'Aakashdeep Complex, Bhuj, Gujarat 370001'}</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                                <span style={{ fontSize: '0.85rem' }}>{settings?.phone || '+91 9601426225'}</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                                <span style={{ fontSize: '0.85rem' }}>{settings?.email || 'care@jogalwomenshospital.com'}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {settings?.hospital_name || "Jogal Women's Hospital"}. All rights reserved.</p>
                    <p className="footer-credit">
                        Designed and developed by{' '}
                        <a href="https://abikrammondal.com" target="_blank" rel="noopener noreferrer">
                            ABikram Mondal
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon, href }: { icon: React.ReactNode; href: string }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
        width: 40, height: 40, borderRadius: '14px',
        background: 'linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 6px 14px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.16)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'rgba(255,255,255,0.78)', transition: 'var(--spring)',
    }}
        onMouseEnter={e => { (e.currentTarget).style.background = 'var(--accent)'; (e.currentTarget).style.color = 'white'; (e.currentTarget).style.transform = 'translateY(-2px)'; }}
        onMouseLeave={e => { (e.currentTarget).style.background = 'linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))'; (e.currentTarget).style.color = 'rgba(255,255,255,0.78)'; (e.currentTarget).style.transform = 'translateY(0)'; }}>
        {icon}
    </a>
);

export default Footer;
