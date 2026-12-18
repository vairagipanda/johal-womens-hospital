import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/supabase';
import { ArrowLeft } from 'lucide-react';

const BlogDetail = () => {
    const { slug } = useParams();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            const { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).eq('is_published', true).single();
            if (data) setPost(data);
            setLoading(false);
        };
        if (slug) fetchPost();
    }, [slug]);

    if (loading) return <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>Loading...</div>;
    if (!post) return (
        <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>
            <h2>Post not found</h2>
            <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Blog</Link>
        </div>
    );

    return (
        <div>
            <section style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-mid) 100%)', padding: '5rem 0 4rem' }}>
                <div className="container" style={{ maxWidth: 800 }}>
                    <Link to="/blog" style={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        <ArrowLeft size={16} /> Back to Blog
                    </Link>
                    <h1 style={{ color: 'white', fontSize: '2.2rem' }}>{post.title}</h1>
                    <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.75rem', fontSize: '0.9rem' }}>
                        {post.published_at ? new Date(post.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : ''} • By {post.author}
                    </p>
                </div>
            </section>
            <section className="section">
                <div className="container" style={{ maxWidth: 800 }}>
                    {post.image_url && <img src={post.image_url} alt={post.title} style={{ width: '100%', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }} />}
                    <div style={{ color: 'var(--text-body)', fontSize: '1.05rem', lineHeight: 2, whiteSpace: 'pre-wrap' }}>
                        {post.content}
                    </div>
                    {post.tags && post.tags.length > 0 && (
                        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {post.tags.map(tag => (
                                <span key={tag} style={{ background: 'var(--accent-light)', color: 'var(--accent)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600 }}>{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BlogDetail;
