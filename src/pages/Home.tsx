import { useEffect, useState } from 'react';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Code2 } from 'lucide-react';
import { format } from 'date-fns';
import { SITE_OWNER_ID } from '@/config/owner';
import CountUp from '@/components/CountUp';
import Tilet from '@/components/Tilet';

interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  github_url: string | null;
  demo_url: string | null;
  tech_stack: string[];
  featured: boolean;
}

interface Post {
  id: number;
  title: string;
  excerpt: string | null;
  slug: string;
  created_at: string;
  read_time: number;
}

interface HomeContent {
  id: string;
  name: string;
  tagline: string;
  hero_image: string | null;
  background_image: string | null;
  background_gradient: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  text_color: string | null;
  accent_color: string | null;
}

const Home = () => {
  usePageView('Home');
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);
  const [homeContent, setHomeContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({ projects: 0, posts: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: projects } = await supabase
          .from('projects')
          .select('*')
          .eq('featured', true)
          .eq('user_id', SITE_OWNER_ID)
          .limit(3);

        const { data: posts } = await supabase
          .from('posts')
          .select('id, title, excerpt, slug, created_at, read_time')
          .eq('published', true)
          .eq('user_id', SITE_OWNER_ID)
          .order('created_at', { ascending: false })
          .limit(3);

        const { data: content } = await supabase
          .from('home_content')
          .select('*')
          .limit(1)
          .maybeSingle();

        const [{ count: pc }, { count: bc }] = await Promise.all([
          supabase.from('projects').select('id', { count: 'exact', head: true }).eq('user_id', SITE_OWNER_ID),
          supabase.from('posts').select('id', { count: 'exact', head: true }).eq('published', true).eq('user_id', SITE_OWNER_ID),
        ]);
        setCounts({ projects: pc ?? 0, posts: bc ?? 0 });
        setFeaturedProjects(projects || []);
        setLatestPosts(posts || []);
        setHomeContent(content);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="woven-landing">
      <section className="woven-hero woven-hero-simple" aria-labelledby="hero-heading">
        <Tilet />
        <div className="woven-hero-inner">
          <div className="woven-intro">
            <div className="work-first-identity"><img src="/leul-portrait.png" width="48" height="48" alt="Leul Ayfokru" /><p>{homeContent?.name || 'Leul Ayfokru'}<span>Software developer · Nuclear engineering student</span></p></div>
            <h1 id="hero-heading">Your idea.<br /><em>Built to work.</em></h1>
            <p className="woven-summary">Web apps, Telegram bots, and mobile apps — from first idea to launch.</p>
            <div className="woven-actions">
              <Link to="/contact" className="woven-button" aria-label="Start a project: contact me">Let’s talk <ArrowUpRight aria-hidden="true" size={18} /></Link>
              <a href="#featured" className="woven-text-link">See my work <ArrowRight aria-hidden="true" size={17} /></a>
            </div>
            <dl className="woven-stats" aria-label="Quick stats">
              <div><dt>Projects built</dt><dd><CountUp value={counts.projects} /></dd></div>
              <div><dt>Articles written</dt><dd><CountUp value={counts.posts} /></dd></div>
            </dl>
          </div>
          <div className="work-first-preview">
            {loading ? <p role="status" className="woven-loading">Loading selected work…</p> : featuredProjects[0] ? <>
              <div className="work-first-preview-label"><span>SELECTED BUILD / 01</span><ArrowUpRight size={17} aria-hidden="true" /></div>
              <Link to={`/projects/${featuredProjects[0].id}`} className="work-first-preview-image" aria-label={`Explore ${featuredProjects[0].title}`}>
                {featuredProjects[0].image_url ? <img src={featuredProjects[0].image_url} alt={`${featuredProjects[0].title} project preview`} width="800" height="500" fetchPriority="high" /> : <Code2 size={64} aria-hidden="true" />}
              </Link>
              <Link to={`/projects/${featuredProjects[0].id}`} className="work-first-preview-title">{featuredProjects[0].title}<ArrowRight size={18} aria-hidden="true" /></Link>
            </> : <Link to="/projects" className="woven-text-link">Explore my projects <ArrowUpRight size={18} aria-hidden="true" /></Link>}
          </div>
        </div>
      </section>

      <section id="featured" className="woven-section woven-work" aria-labelledby="work-heading">
        <div className="woven-section-head"><div><p className="woven-eyebrow">01 / SELECTED WORK</p><h2 id="work-heading">Ideas made <em>real.</em></h2></div><Link to="/projects" className="woven-text-link">View all projects <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        {loading ? <p role="status" className="woven-loading">Gathering my latest work…</p> : <div className="woven-project-grid">{featuredProjects.map((project, i) => <article className="woven-project-card" key={project.id}>
          <Link to={`/projects/${project.id}`} className="woven-project-image" aria-label={`Open ${project.title}`}>{project.image_url ? <img src={project.image_url} alt={`${project.title} project screenshot`} width="640" height="400" loading="lazy" /> : <Code2 size={48} aria-hidden="true" />}<span>PROJECT / {String(i + 1).padStart(2, '0')}</span></Link>
          <div className="woven-project-info"><div className="woven-project-title"><h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3><ArrowUpRight size={20} aria-hidden="true" /></div><p>{project.description}</p><div className="woven-tech">{project.tech_stack.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}{project.tech_stack.length > 3 && <span>+{project.tech_stack.length - 3} more</span>}</div><div className="woven-project-links">{project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> Code</a>}{project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={14} aria-hidden="true" /></a>}</div></div>
        </article>)}</div>}
      </section>

      <section className="woven-section woven-journal" aria-labelledby="journal-heading">
        <div className="woven-section-head"><div><p className="woven-eyebrow">02 / RECENT WRITING</p><h2 id="journal-heading">Learning out <em>loud.</em></h2></div><Link to="/blog" className="woven-text-link">Read all posts <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        {loading ? <p role="status" className="woven-loading">Gathering my latest articles…</p> : <div className="woven-post-grid">{latestPosts.map(post => <article key={post.id} className="woven-post-card"><div className="woven-post-meta"><span>{format(new Date(post.created_at), 'MMM dd, yyyy')}</span><span>{post.read_time} min read</span></div><h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3><Link to={`/blog/${post.slug}`} className="woven-text-link" aria-label={`Read ${post.title}`}>Read the story <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>}
      </section>
      <Tilet className="woven-closing-band" />
    </div>
  );
};

export default Home;
