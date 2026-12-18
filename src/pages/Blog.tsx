import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/supabase';

const Blog = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data } = await supabase.from('blog_posts').select('*').eq('is_published', true).order('published_at', { ascending: false });
            if (data) setPosts(data);
            setLoading(false);
        };
        fetchPosts();
    }, []);

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem', textAlign: 'center' }}>
                <div className="container">
                    <span className="section-label" style={{ background: 'rgba(233,30,140,0.2)', color: '#f472b6' }}>Our Blog</span>
                    <h1 style={{ color: 'white', fontSize: '2.5rem', marginTop: '0.5rem' }}>Health Tips & News</h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 550, margin: '1rem auto 0' }}>
                        Expert insights on women's health, maternity, and wellness.
                    </p>
                </div>
            </section>
            <section className="section" style={{ background: 'var(--off-white)' }}>
                <div className="container">
                    {loading ? <div className="text-center" style={{ padding: '3rem' }}>Loading...</div> : posts.length === 0 ? (
                        <div className="text-center" style={{ padding: '4rem' }}>
                            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>No blog posts yet. Check back soon!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 gap-8">
                            {posts.map(post => (
                                <Link to={`/blog/${post.slug}`} key={post.id} className="card" style={{ padding: 0, overflow: 'hidden', textDecoration: 'none' }}>
                                    {post.image_url && (
                                        <img src={post.image_url} alt={post.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                                    )}
                                    <div style={{ padding: '1.5rem' }}>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontFamily: "'Inter', sans-serif" }}>
                                            {post.published_at ? new Date(post.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : ''} • {post.author}
                                        </p>
                                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{post.title}</h3>
                                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7 }}>{post.excerpt}</p>
                                        <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem', marginTop: '0.75rem', display: 'inline-block' }}>Read More →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Blog;
