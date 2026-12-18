import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { LogOut, Image, Calendar, Settings, Users, FileText, Star, Package, HelpCircle, Stethoscope, LayoutDashboard, X, Plus, Trash2, Edit2, Save, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';

type Tab = 'overview' | 'appointments' | 'sliders' | 'services' | 'doctors' | 'testimonials' | 'gallery' | 'blog' | 'packages' | 'faqs' | 'about' | 'settings';

const AdminDashboard = () => {
    const [session, setSession] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) navigate('/admin');
            else setSession(session);
        };
        checkAuth();
    }, [navigate]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin');
    };

    if (!session) return <div style={styles.loadingScreen}>Loading...</div>;

    const tabs: { id: Tab; label: string; icon: any }[] = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'sliders', label: 'Hero Sliders', icon: Image },
        { id: 'services', label: 'Services', icon: Stethoscope },
        { id: 'doctors', label: 'Doctors', icon: Users },
        { id: 'testimonials', label: 'Testimonials', icon: Star },
        { id: 'gallery', label: 'Gallery', icon: Image },
        { id: 'blog', label: 'Blog Posts', icon: FileText },
        { id: 'packages', label: 'Health Packages', icon: Package },
        { id: 'faqs', label: 'FAQs', icon: HelpCircle },
        { id: 'about', label: 'About Content', icon: FileText },
        { id: 'settings', label: 'Site Settings', icon: Settings },
    ];

    return (
        <div style={styles.wrapper}>
            {/* Sidebar */}
            <aside style={{ ...styles.sidebar, width: sidebarOpen ? 260 : 0, padding: sidebarOpen ? '1.5rem 1rem' : 0, overflow: 'hidden' }}>
                <div style={styles.sidebarHeader}>
                    <h2 style={styles.sidebarTitle}>Admin Panel</h2>
                </div>
                <nav style={styles.nav}>
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                style={{ ...styles.navItem, ...(activeTab === tab.id ? styles.navItemActive : {}) }}>
                                <Icon size={18} /> {tab.label}
                            </button>
                        );
                    })}
                </nav>
                <button onClick={handleLogout} style={styles.logoutBtn}>
                    <LogOut size={18} /> Logout
                </button>
            </aside>

            {/* Main Content */}
            <main style={styles.main}>
                <header style={styles.header}>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} style={styles.menuBtn}>☰</button>
                    <h1 style={styles.headerTitle}>{tabs.find(t => t.id === activeTab)?.label}</h1>
                </header>
                <div style={styles.content}>
                    {activeTab === 'overview' && <OverviewPanel />}
                    {activeTab === 'appointments' && <AppointmentsPanel />}
                    {activeTab === 'sliders' && <CrudPanel table="hero_sliders" columns={['title', 'subtitle', 'image_url', 'button_text', 'button_link', 'sort_order', 'is_active']} />}
                    {activeTab === 'services' && <CrudPanel table="services" columns={['title', 'description', 'long_description', 'icon_name', 'image_url', 'slug', 'sort_order', 'is_active']} />}
                    {activeTab === 'doctors' && <CrudPanel table="doctors" columns={['name', 'specialization', 'qualification', 'experience', 'bio', 'image_url', 'phone', 'email', 'sort_order', 'is_active']} />}
                    {activeTab === 'testimonials' && <CrudPanel table="testimonials" columns={['patient_name', 'review', 'rating', 'source', 'is_active']} />}
                    {activeTab === 'gallery' && <CrudPanel table="gallery" columns={['title', 'image_url', 'category', 'sort_order', 'is_active']} />}
                    {activeTab === 'blog' && <CrudPanel table="blog_posts" columns={['title', 'slug', 'excerpt', 'content', 'image_url', 'author', 'is_published', 'published_at']} />}
                    {activeTab === 'packages' && <CrudPanel table="health_packages" columns={['title', 'description', 'price', 'is_popular', 'is_active', 'sort_order']} arrayColumns={['features']} />}
                    {activeTab === 'faqs' && <CrudPanel table="faqs" columns={['question', 'answer', 'category', 'sort_order', 'is_active']} />}
                    {activeTab === 'about' && <SingleRowPanel table="about_content" columns={['hospital_name', 'tagline', 'description', 'mission', 'vision', 'image_url_1', 'image_url_2', 'years_experience', 'happy_patients', 'expert_staff', 'emergency_text']} />}
                    {activeTab === 'settings' && <SingleRowPanel table="site_settings" columns={['hospital_name', 'phone', 'email', 'address', 'google_maps_embed', 'facebook_url', 'instagram_url', 'linkedin_url', 'youtube_url', 'whatsapp_number', 'logo_url']} />}
                </div>
            </main>
        </div>
    );
};

/* ===== OVERVIEW PANEL ===== */
const OverviewPanel = () => {
    const [counts, setCounts] = useState<Record<string, number>>({});

    useEffect(() => {
        const fetchCounts = async () => {
            const tables = ['appointments', 'doctors', 'services', 'testimonials', 'blog_posts', 'gallery', 'health_packages'];
            const results: Record<string, number> = {};
            for (const t of tables) {
                const { count } = await supabase.from(t).select('*', { count: 'exact', head: true });
                results[t] = count || 0;
            }
            setCounts(results);
        };
        fetchCounts();
    }, []);

    const cards = [
        { label: 'Appointments', count: counts.appointments || 0, color: '#e91e8c' },
        { label: 'Doctors', count: counts.doctors || 0, color: '#3b82f6' },
        { label: 'Services', count: counts.services || 0, color: '#22c55e' },
        { label: 'Testimonials', count: counts.testimonials || 0, color: '#f59e0b' },
        { label: 'Blog Posts', count: counts.blog_posts || 0, color: '#8b5cf6' },
        { label: 'Gallery Images', count: counts.gallery || 0, color: '#06b6d4' },
        { label: 'Health Packages', count: counts.health_packages || 0, color: '#ef4444' },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
            {cards.map(c => (
                <div key={c.label} style={{ background: 'white', borderRadius: 12, padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderLeft: `4px solid ${c.color}` }}>
                    <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.5rem' }}>{c.label}</p>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1f2937' }}>{c.count}</p>
                </div>
            ))}
        </div>
    );
};

/* ===== APPOINTMENTS PANEL ===== */
const AppointmentsPanel = () => {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        setLoading(true);
        const { data } = await supabase.from('appointments').select('*, doctors(name)').order('created_at', { ascending: false });
        setAppointments(data || []);
        setLoading(false);
    };

    useEffect(() => { fetchAppointments(); }, []);

    const updateStatus = async (id: string, status: string) => {
        await supabase.from('appointments').update({ status }).eq('id', id);
        fetchAppointments();
    };

    const statusColors: Record<string, string> = {
        pending: '#fbbf24', confirmed: '#34d399', completed: '#60a5fa', cancelled: '#f87171',
    };

    return (
        <div style={styles.tableContainer}>
            {loading ? <p>Loading...</p> : (
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Patient</th><th style={styles.th}>Contact</th>
                            <th style={styles.th}>Date & Time</th><th style={styles.th}>Doctor</th>
                            <th style={styles.th}>Status</th><th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length === 0 ? (
                            <tr><td colSpan={6} style={{ ...styles.td, textAlign: 'center', color: '#9ca3af' }}>No appointments found</td></tr>
                        ) : appointments.map(apt => (
                            <tr key={apt.id}>
                                <td style={styles.td}><strong>{apt.patient_name}</strong>{apt.notes && <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: 2 }}>{apt.notes}</p>}</td>
                                <td style={styles.td}>{apt.patient_phone}<br /><span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{apt.patient_email}</span></td>
                                <td style={styles.td}>{new Date(apt.date).toLocaleDateString()}<br /><span style={{ fontSize: '0.8rem' }}>{apt.time}</span></td>
                                <td style={styles.td}>{apt.doctors?.name || '—'}</td>
                                <td style={styles.td}>
                                    <span style={{ background: `${statusColors[apt.status]}22`, color: statusColors[apt.status], padding: '0.25rem 0.75rem', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600 }}>
                                        {apt.status}
                                    </span>
                                </td>
                                <td style={styles.td}>
                                    <select value={apt.status} onChange={e => updateStatus(apt.id, e.target.value)}
                                        style={{ ...styles.input, padding: '0.3rem 0.5rem', fontSize: '0.8rem', width: 'auto' }}>
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

/* ===== GENERIC CRUD PANEL ===== */
const CrudPanel = ({ table, columns, arrayColumns = [] }: { table: string; columns: string[]; arrayColumns?: string[] }) => {
    const [rows, setRows] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [showForm, setShowForm] = useState(false);

    const fetchRows = async () => {
        setLoading(true);
        const { data } = await supabase.from(table).select('*').order('created_at', { ascending: false });
        setRows(data || []);
        setLoading(false);
    };

    useEffect(() => { fetchRows(); }, [table]);

    const resetForm = () => {
        const empty: Record<string, any> = {};
        columns.forEach(c => {
            if (c.startsWith('is_') || c === 'is_published') empty[c] = c === 'is_active' ? true : false;
            else if (c === 'sort_order' || c === 'rating') empty[c] = 0;
            else if (arrayColumns.includes(c)) empty[c] = '';
            else empty[c] = '';
        });
        setFormData(empty);
        setEditingId(null);
    };

    const handleNew = () => { resetForm(); setShowForm(true); };

    const handleEdit = (row: any) => {
        const data: Record<string, any> = {};
        columns.forEach(c => {
            if (arrayColumns.includes(c)) data[c] = Array.isArray(row[c]) ? row[c].join(', ') : row[c] || '';
            else data[c] = row[c] ?? '';
        });
        setFormData(data);
        setEditingId(row.id);
        setShowForm(true);
    };

    const handleSave = async () => {
        const saveData = { ...formData };
        // Convert array columns
        arrayColumns.forEach(c => {
            if (typeof saveData[c] === 'string') {
                saveData[c] = saveData[c].split(',').map((s: string) => s.trim()).filter(Boolean);
            }
        });
        // Convert numeric fields
        if ('sort_order' in saveData) saveData.sort_order = parseInt(saveData.sort_order) || 0;
        if ('rating' in saveData) saveData.rating = parseInt(saveData.rating) || 5;

        if (editingId) {
            await supabase.from(table).update(saveData).eq('id', editingId);
        } else {
            await supabase.from(table).insert([saveData]);
        }
        setShowForm(false);
        resetForm();
        fetchRows();
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            await supabase.from(table).delete().eq('id', id);
            fetchRows();
        }
    };

    const getDisplayColumns = () => columns.filter(c => !['long_description', 'content', 'bio', 'google_maps_embed'].includes(c)).slice(0, 5);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>{rows.length} items</p>
                <button onClick={handleNew} style={styles.primaryBtn}><Plus size={16} /> Add New</button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{editingId ? 'Edit' : 'Add New'}</h3>
                            <button onClick={() => { setShowForm(false); resetForm(); }} style={styles.closeBtn}><X size={20} /></button>
                        </div>
                        <div style={{ maxHeight: '70vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {columns.map(col => (
                                <div key={col}>
                                    <label style={styles.label}>{formatLabel(col)}{arrayColumns.includes(col) ? ' (comma-separated)' : ''}</label>
                                    {col.startsWith('is_') || col === 'is_published' || col === 'is_popular' ? (
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={!!formData[col]} onChange={e => setFormData({ ...formData, [col]: e.target.checked })} />
                                            <span style={{ fontSize: '0.9rem' }}>{formData[col] ? 'Yes' : 'No'}</span>
                                        </label>
                                    ) : ['description', 'long_description', 'content', 'bio', 'review', 'answer', 'mission', 'vision', 'address'].includes(col) ? (
                                        <textarea value={formData[col] || ''} onChange={e => setFormData({ ...formData, [col]: e.target.value })}
                                            style={{ ...styles.input, minHeight: col === 'content' ? 200 : 80 }} />
                                    ) : col === 'published_at' ? (
                                        <input type="datetime-local" value={formData[col] ? formData[col].slice(0, 16) : ''} onChange={e => setFormData({ ...formData, [col]: e.target.value })} style={styles.input} />
                                    ) : col === 'icon_name' ? (
                                        <select value={formData[col] || ''} onChange={e => setFormData({ ...formData, [col]: e.target.value })} style={styles.input}>
                                            <option value="">Select icon</option>
                                            {['Baby', 'HeartPulse', 'Activity', 'Stethoscope', 'Shield', 'Microscope'].map(i => (
                                                <option key={i} value={i}>{i}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input type={col === 'sort_order' || col === 'rating' ? 'number' : col === 'date' ? 'date' : 'text'}
                                            value={formData[col] ?? ''} onChange={e => setFormData({ ...formData, [col]: e.target.value })} style={styles.input}
                                            placeholder={col.includes('url') ? 'https://...' : ''} />
                                    )}
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                            <button onClick={handleSave} style={styles.primaryBtn}><Save size={16} /> {editingId ? 'Update' : 'Create'}</button>
                            <button onClick={() => { setShowForm(false); resetForm(); }} style={styles.secondaryBtn}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            {loading ? <p>Loading...</p> : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                {getDisplayColumns().map(col => <th key={col} style={styles.th}>{formatLabel(col)}</th>)}
                                <th style={styles.th}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.length === 0 ? (
                                <tr><td colSpan={getDisplayColumns().length + 1} style={{ ...styles.td, textAlign: 'center', color: '#9ca3af' }}>No items yet</td></tr>
                            ) : rows.map(row => (
                                <tr key={row.id}>
                                    {getDisplayColumns().map(col => (
                                        <td key={col} style={styles.td}>
                                            {typeof row[col] === 'boolean' ? (row[col] ? <Eye size={16} style={{ color: '#22c55e' }} /> : <EyeOff size={16} style={{ color: '#ef4444' }} />) :
                                                col.includes('image_url') && row[col] ? <img src={row[col]} alt="" style={{ width: 50, height: 35, objectFit: 'cover', borderRadius: 4 }} /> :
                                                    String(row[col] || '—').substring(0, 60) + (String(row[col] || '').length > 60 ? '...' : '')}
                                        </td>
                                    ))}
                                    <td style={styles.td}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleEdit(row)} style={styles.iconBtn} title="Edit"><Edit2 size={15} /></button>
                                            <button onClick={() => handleDelete(row.id)} style={{ ...styles.iconBtn, color: '#ef4444' }} title="Delete"><Trash2 size={15} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

/* ===== SINGLE ROW PANEL (for about_content & site_settings) ===== */
const SingleRowPanel = ({ table, columns }: { table: string; columns: string[] }) => {
    const [data, setData] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [rowId, setRowId] = useState<string | null>(null);

    useEffect(() => {
        const fetch = async () => {
            const { data: rows } = await supabase.from(table).select('*').limit(1);
            if (rows && rows.length > 0) {
                setData(rows[0]);
                setRowId(rows[0].id);
            }
            setLoading(false);
        };
        fetch();
    }, [table]);

    const handleSave = async () => {
        setSaving(true);
        const saveData: Record<string, any> = {};
        columns.forEach(c => saveData[c] = data[c] ?? '');
        saveData.updated_at = new Date().toISOString();

        if (rowId) {
            await supabase.from(table).update(saveData).eq('id', rowId);
        } else {
            const { data: inserted } = await supabase.from(table).insert([saveData]).select();
            if (inserted?.[0]) setRowId(inserted[0].id);
        }
        setSaving(false);
        alert('Saved successfully!');
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div style={{ background: 'white', borderRadius: 12, padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {columns.map(col => (
                    <div key={col} style={{ gridColumn: ['description', 'mission', 'vision', 'address', 'google_maps_embed'].includes(col) ? '1 / -1' : undefined }}>
                        <label style={styles.label}>{formatLabel(col)}</label>
                        {['description', 'mission', 'vision', 'address', 'google_maps_embed'].includes(col) ? (
                            <textarea value={data[col] || ''} onChange={e => setData({ ...data, [col]: e.target.value })} style={{ ...styles.input, minHeight: 80 }} />
                        ) : (
                            <input type="text" value={data[col] || ''} onChange={e => setData({ ...data, [col]: e.target.value })} style={styles.input} placeholder={col.includes('url') ? 'https://...' : ''} />
                        )}
                    </div>
                ))}
            </div>
            <button onClick={handleSave} disabled={saving} style={{ ...styles.primaryBtn, marginTop: '1.5rem' }}>
                <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
        </div>
    );
};

/* ===== HELPERS ===== */
const formatLabel = (col: string) => col.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()).replace('Url', 'URL').replace('Id', 'ID');

/* ===== STYLES ===== */
const styles: Record<string, React.CSSProperties> = {
    wrapper: { display: 'flex', minHeight: '100vh', background: '#f3f4f6', fontFamily: "'Inter', -apple-system, sans-serif" },
    loadingScreen: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontSize: '1.2rem', color: '#6b7280' },
    sidebar: { background: '#1a1a2e', color: 'white', display: 'flex', flexDirection: 'column', transition: 'width 0.3s ease, padding 0.3s ease', flexShrink: 0 },
    sidebarHeader: { padding: '0.5rem 0.5rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '1rem' },
    sidebarTitle: { fontSize: '1.2rem', fontWeight: 700, fontFamily: "'Inter', sans-serif", whiteSpace: 'nowrap' },
    nav: { display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, overflowY: 'auto' },
    navItem: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0.75rem', border: 'none', background: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left' as const, whiteSpace: 'nowrap' },
    navItemActive: { background: 'rgba(233,30,140,0.15)', color: '#f472b6' },
    logoutBtn: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', border: 'none', background: 'rgba(239,68,68,0.1)', color: '#f87171', fontSize: '0.85rem', borderRadius: 8, cursor: 'pointer', marginTop: '0.5rem', whiteSpace: 'nowrap' },
    main: { flex: 1, overflow: 'auto' },
    header: { background: 'white', padding: '1rem 2rem', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '1rem', position: 'sticky' as const, top: 0, zIndex: 10 },
    menuBtn: { background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', padding: '0.25rem' },
    headerTitle: { fontSize: '1.4rem', fontWeight: 700, color: '#1f2937', fontFamily: "'Inter', sans-serif" },
    content: { padding: '2rem' },
    tableContainer: { background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
    table: { width: '100%', borderCollapse: 'collapse' as const },
    th: { padding: '0.85rem 1rem', textAlign: 'left' as const, fontSize: '0.8rem', fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e5e7eb', background: '#f9fafb', textTransform: 'uppercase' as const, letterSpacing: '0.05em' },
    td: { padding: '0.85rem 1rem', fontSize: '0.9rem', borderBottom: '1px solid #f3f4f6', color: '#374151' },
    input: { width: '100%', padding: '0.6rem 0.75rem', border: '1.5px solid #d1d5db', borderRadius: 8, fontSize: '0.9rem', fontFamily: 'inherit', transition: 'border-color 0.2s', outline: 'none' },
    label: { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#4b5563', marginBottom: '0.3rem', textTransform: 'uppercase' as const, letterSpacing: '0.04em' },
    primaryBtn: { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: '#e91e8c', color: 'white', border: 'none', borderRadius: 8, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' },
    secondaryBtn: { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: '#f3f4f6', color: '#374151', border: '1px solid #d1d5db', borderRadius: 8, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' },
    iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '0.35rem', borderRadius: 6, color: '#6b7280', transition: 'color 0.2s' },
    modal: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
    modalContent: { background: 'white', borderRadius: 16, padding: '2rem', width: '100%', maxWidth: 600, maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
    closeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', padding: '0.25rem' },
};

export default AdminDashboard;
