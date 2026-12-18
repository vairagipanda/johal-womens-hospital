import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Home as HomeIcon, Stethoscope, Users, CalendarDays } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { SiteSettings } from '../lib/supabase';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase.from('site_settings').select('*').limit(1).single();
            if (data) setSettings(data);
        };
        fetch();
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);
    const isActive = (path: string) => location.pathname === path ? 'active' : '';

    return (
        <>
            <div className="top-bar">
                <div className="container flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <a href={`tel:${settings?.phone || '+919601426225'}`} className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.85)' }}>
                            <Phone size={13} />
                            <span>Emergency: {settings?.phone || '+91 9601426225'}</span>
                        </a>
                    </div>
                    <a href={`mailto:${settings?.email || 'care@jogalwomenshospital.com'}`} className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.85)' }}>
                        <Mail size={13} />
                        <span>{settings?.email || 'care@jogalwomenshospital.com'}</span>
                    </a>
                </div>
            </div>

            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container nav-inner">
                    <Link to="/" className="nav-logo">
                        <img src={settings?.logo_url || logo} alt={settings?.hospital_name || "Jogal Women's Hospital"} />
                    </Link>
                    <ul className="nav-links">
                        <li><Link to="/" className={isActive('/')}>Home</Link></li>
                        <li><Link to="/about" className={isActive('/about')}>About</Link></li>
                        <li><Link to="/services" className={isActive('/services')}>Services</Link></li>
                        <li><Link to="/doctors" className={isActive('/doctors')}>Doctors</Link></li>
                        <li><Link to="/packages" className={isActive('/packages')}>Packages</Link></li>
                        <li><Link to="/blog" className={isActive('/blog')}>Blog</Link></li>
                        <li><Link to="/gallery" className={isActive('/gallery')}>Gallery</Link></li>
                        <li><Link to="/contact" className={isActive('/contact')}>Contact</Link></li>
                        <li><Link to="/contact" className="btn btn-primary" style={{ padding: '0.55rem 1.4rem', fontSize: '0.85rem' }}>Book Appointment</Link></li>
                    </ul>
                    <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Menu"><Menu size={26} /></button>
                </div>
            </nav>

            {isOpen && (
                <div className="mobile-nav">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="nav-logo" onClick={closeMenu}>
                            <img src={settings?.logo_url || logo} alt={settings?.hospital_name || "Jogal Women's Hospital"} style={{ height: 44 }} />
                        </Link>
                        <button onClick={closeMenu} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}><X size={28} /></button>
                    </div>
                    <ul className="mobile-nav-links">
                        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
                        <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
                        <li><Link to="/doctors" onClick={closeMenu}>Doctors</Link></li>
                        <li><Link to="/packages" onClick={closeMenu}>Packages</Link></li>
                        <li><Link to="/blog" onClick={closeMenu}>Blog</Link></li>
                        <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
                        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
                    </ul>
                    <Link to="/contact" className="btn btn-primary" onClick={closeMenu} style={{ marginTop: '1.5rem' }}>Book Appointment</Link>
                </div>
            )}

            {/* iOS Floating Bottom Tab Dock (Mobile) */}
            <nav className="ios-tab-bar" aria-label="Mobile quick navigation">
                <Link to="/" className={`ios-tab-item ${isActive('/')}`} onClick={closeMenu}>
                    <HomeIcon size={20} />
                    <span>Home</span>
                </Link>
                <Link to="/services" className={`ios-tab-item ${isActive('/services')}`} onClick={closeMenu}>
                    <Stethoscope size={20} />
                    <span>Services</span>
                </Link>
                <Link to="/doctors" className={`ios-tab-item ${isActive('/doctors')}`} onClick={closeMenu}>
                    <Users size={20} />
                    <span>Doctors</span>
                </Link>
                <Link to="/contact" className={`ios-tab-item ${isActive('/contact')}`} onClick={closeMenu}>
                    <CalendarDays size={20} />
                    <span>Book</span>
                </Link>
                <button type="button" className={`ios-tab-item ${isOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="More pages">
                    <Menu size={20} />
                    <span>More</span>
                </button>
            </nav>
        </>
    );
};

export default Navbar;
