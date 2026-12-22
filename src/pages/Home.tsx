import { useEffect, useState } from 'react';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, ChevronDown, Code2, Send, Smartphone } from 'lucide-react';
import { format } from 'date-fns';
import { SITE_OWNER_ID } from '@/config/owner';
import CountUp from '@/components/CountUp';
import Tilet from '@/components/Tilet';
import basket from '@/assets/basket.png.asset.json';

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
      <section className="woven-hero" aria-labelledby="hero-heading">
        <Tilet />
        <div className="woven-hero-inner">
          <div className="woven-intro">
            <p className="woven-eyebrow"><span className="woven-spark" aria-hidden="true">✳</span> CODE WITH INTENT. ENGINEERING WITH CURIOSITY.</p>
            <h1 id="hero-heading">Rooted in curiosity.<br />Built for <em>possibility.</em></h1>
            <p className="woven-name">Hello, I’m {homeContent?.name || 'Leul Ayfokru'}.</p>
            <p className="woven-summary">A software developer and nuclear engineering student. I turn ambitious ideas into thoughtful web apps, Telegram bots, and mobile experiences.</p>
            <div className="woven-actions">
              <Link to="/contact" className="woven-button" aria-label="Start a project: contact me">Let’s build something <ArrowUpRight aria-hidden="true" size={18} /></Link>
              <Link to="/projects" className="woven-text-link" aria-label="See my works: browse all projects">Explore my work <ArrowRight aria-hidden="true" size={17} /></Link>
            </div>
            <dl className="woven-stats" aria-label="Quick stats">
              <div><dt>Projects built</dt><dd><CountUp value={counts.projects} /></dd></div>
              <div><dt>Articles written</dt><dd><CountUp value={counts.posts} /></dd></div>
              <div className="woven-stat-note"><span aria-hidden="true">↗</span><p>Two worlds.<br />One curious mind.</p></div>
            </dl>
          </div>
          <div className="woven-portrait-scene">
            <img src={basket.url} alt="" width={512} height={512} className="woven-basket-image" />
            <svg className="woven-orbits" viewBox="0 0 500 540" fill="none" aria-hidden="true">
              <ellipse cx="250" cy="260" rx="230" ry="92" transform="rotate(-35 250 260)" />
              <ellipse cx="250" cy="260" rx="230" ry="92" transform="rotate(35 250 260)" />
              <circle cx="438" cy="140" r="6" className="woven-electron" /><circle cx="77" cy="405" r="5" className="woven-electron" />
              <path d="M35 80h40M55 60v40M435 445h30M450 430v30" />
            </svg>
            <img src="/leul-portrait.png" width="600" height="780" fetchPriority="high" className="woven-portrait" alt="Black-and-white portrait of Leul Ayfokru, software developer and nuclear engineering student" />
            <span className="woven-figure-label">FIG. 01 / THE HUMAN BEHIND THE CODE</span>
            <div className="woven-atom-note"><span aria-hidden="true">⚛</span><div>STUDYING THE ATOM.<br /><strong>BUILDING WHAT’S NEXT.</strong></div></div>
          </div>
        </div>
        <div className="woven-hero-bottom"><a href="#services">A little more about what I do <ChevronDown aria-hidden="true" size={16} /></a><span>SOFTWARE × NUCLEAR ENGINEERING</span></div>
      </section>

      <section id="services" className="woven-section woven-services" aria-labelledby="services-heading">
        <div className="woven-section-head"><div><p className="woven-eyebrow">01 / FROM IDEA TO REALITY</p><h2 id="services-heading">Good ideas deserve<br /><em>great execution.</em></h2></div><p>I connect the pieces — design, code, and the systems behind them — to make something genuinely useful.</p></div>
        <div className="woven-service-grid" aria-label="Services">
          {[
            { n: '01', title: 'Full-stack development', icon: Code2, desc: 'From a fast, thoughtful interface to the APIs and systems that power it. Websites, dashboards, and web applications built around your needs.', tags: 'WEB APPS / DASHBOARDS / APIs' },
            { n: '02', title: 'Telegram bot development', icon: Send, desc: 'Give your community or business a helpful companion. Custom bots for shops, bookings, payments, and everyday automation.', tags: 'BOTS / PAYMENTS / AUTOMATION' },
            { n: '03', title: 'Mobile app development', icon: Smartphone, desc: 'Your idea, right in someone’s pocket. Clear, purposeful mobile experiences for iOS and Android, from one shared codebase.', tags: 'iOS / ANDROID / CROSS-PLATFORM' },
          ].map(({ n, title, icon: Icon, desc, tags }) => <article className="woven-service-card" key={n}><div className="woven-service-top"><Icon size={27} strokeWidth={1.3} aria-hidden="true" /><span>{n}</span></div><h3>{title}</h3><p>{desc}</p><span className="woven-service-tags">{tags}</span></article>)}
        </div>
      </section>

      <section id="featured" className="woven-section woven-work" aria-labelledby="work-heading">
        <div className="woven-section-head"><div><p className="woven-eyebrow">02 / SELECTED WORK</p><h2 id="work-heading">Ideas made <em>real.</em></h2></div><Link to="/projects" className="woven-text-link">View all projects <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        {loading ? <p role="status" className="woven-loading">Gathering my latest work…</p> : <div className="woven-project-grid">{featuredProjects.map((project, i) => <article className="woven-project-card" key={project.id}>
          <Link to={`/projects/${project.id}`} className="woven-project-image" aria-label={`Open ${project.title}`}>{project.image_url ? <img src={project.image_url} alt={`${project.title} project screenshot`} width="640" height="400" loading="lazy" /> : <Code2 size={48} aria-hidden="true" />}<span>PROJECT / {String(i + 1).padStart(2, '0')}</span></Link>
          <div className="woven-project-info"><div className="woven-project-title"><h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3><ArrowUpRight size={20} aria-hidden="true" /></div><p>{project.description}</p><div className="woven-tech">{project.tech_stack.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}{project.tech_stack.length > 3 && <span>+{project.tech_stack.length - 3} more</span>}</div><div className="woven-project-links">{project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> Code</a>}{project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={14} aria-hidden="true" /></a>}</div></div>
        </article>)}</div>}
      </section>

      <section className="woven-section woven-story" aria-labelledby="story-heading">
        <div className="woven-science" aria-hidden="true"><svg viewBox="0 0 300 260" fill="none"><path d="M70 105C26 83 46 48 86 54C96 13 140 24 152 38C184 9 232 38 226 66C271 70 277 110 233 122C205 137 191 131 177 127L179 171L220 204H85L125 171L124 127C103 136 82 125 70 105Z" /><ellipse cx="150" cy="214" rx="117" ry="20" /><ellipse cx="150" cy="214" rx="76" ry="12" /><path d="M34 35v130M24 35h20M24 165h20M255 38v130M245 38h20M245 168h20" strokeDasharray="3 6" /></svg><span>FIG. 02 / A DIFFERENT KIND OF ENERGY</span></div>
        <div><p className="woven-eyebrow">THE PERSON, NOT JUST THE PORTFOLIO</p><h2 id="story-heading">A curious mind.<br /><em>In more than one field.</em></h2><p>One part of my world is code. The other is nuclear engineering. Both start with the same question: how does this work — and how could it work better?</p><Link to="/about" className="woven-text-link">A little more about me <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </section>

      <section className="woven-section woven-journal" aria-labelledby="journal-heading">
        <div className="woven-section-head"><div><p className="woven-eyebrow">03 / NOTES FROM THE JOURNEY</p><h2 id="journal-heading">Learning out <em>loud.</em></h2></div><Link to="/blog" className="woven-text-link">Read all posts <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        {loading ? <p role="status" className="woven-loading">Gathering my latest articles…</p> : <div className="woven-post-grid">{latestPosts.map(post => <article key={post.id} className="woven-post-card"><div className="woven-post-meta"><span>{format(new Date(post.created_at), 'MMM dd, yyyy')}</span><span>{post.read_time} min read</span></div><h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>{post.excerpt && <p>{post.excerpt}</p>}<Link to={`/blog/${post.slug}`} className="woven-text-link" aria-label={`Read ${post.title}`}>Read the story <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>}
      </section>
      <Tilet className="woven-closing-band" />
    </div>
  );
};

export default Home;
