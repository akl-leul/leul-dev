import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { SITE_OWNER_ID } from '@/config/owner';
import { getSkillIcon } from '@/lib/skill-icons';
import NuclearPageHero from '@/components/NuclearPageHero';

interface Skill { id: string; name: string; category: string; }

const Skills = () => {
  usePageView('Skills & Technologies');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [languagesUnavailable, setLanguagesUnavailable] = useState(false);
  const languagesImage = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = languagesImage.current;
    if (image?.complete && image.naturalWidth === 0) setLanguagesUnavailable(true);
  }, []);

  useEffect(() => {
    supabase.from('skills').select('id, name, category').eq('user_id', SITE_OWNER_ID)
      .order('category').order('name')
      .then(({ data }) => { setSkills(data || []); setLoading(false); });
  }, []);

  const groups = skills.reduce((acc, s) => {
    const c = s.category || 'Other';
    (acc[c] ||= []).push(s);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <main className="min-h-screen pb-20">
      <NuclearPageHero
        variant="skills"
        spec={`SPEC.03 — TOOLKIT / ${skills.length} TOOLS`}
        title="Skills & Technologies"
        description={`${skills.length} tools across ${Object.keys(groups).length} areas, arranged as a clear technical inventory rather than a proficiency score.`}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <section aria-labelledby="github-languages-heading" className="bp-corners relative mb-10 grid gap-6 border border-border bg-card/70 p-5 sm:p-6 md:grid-cols-[1fr_300px] md:items-center">
          <span className="nuclear-hazard absolute left-0 top-0 h-1 w-24" aria-hidden="true" />
          <div>
            <p className="bp-mono text-[12px] text-muted-foreground mb-2">SOURCE NOTES — GITHUB</p>
            <h2 id="github-languages-heading" className="text-lg font-medium text-foreground">The languages behind my code</h2>
            <p className="mt-2 max-w-sm text-[12px] leading-relaxed text-muted-foreground">A snapshot of the languages in my public repositories. It reflects my code on GitHub, not a proficiency score.</p>
            <a href="https://github.com/akl-leul" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[12px] text-foreground underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Explore my GitHub ↗</a>
          </div>
          <div className="min-h-[165px] w-full max-w-[300px] mx-auto flex items-center justify-center">
            {languagesUnavailable ? (
              <p role="status" className="text-[12px] text-muted-foreground">Language stats are temporarily unavailable. Explore my repositories on GitHub instead.</p>
            ) : (
              <img ref={languagesImage} src="https://github-readme-stats.vercel.app/api/top-langs/?username=akl-leul&layout=compact&theme=dark&hide_border=true" alt="Most used languages in akl-leul’s public GitHub repositories" width={300} height={165} className="w-full h-auto grayscale" loading="lazy" onError={() => setLanguagesUnavailable(true)} />
            )}
          </div>
        </section>

        {loading ? (
          <p className="text-[12px] text-muted-foreground">Loading skills…</p>
        ) : (
          <div className="divide-y divide-border border-y border-border">
            {Object.entries(groups).map(([category, list], i) => (
              <section key={category} className="grid md:grid-cols-[220px_1fr] gap-4 py-6" aria-labelledby={`cat-${i}`}>
                <div className="flex md:flex-col gap-2 items-baseline">
                  <span className="bp-mono text-[12px] text-nuclear">{String(i + 1).padStart(2, '0')}</span>
                  <h2 id={`cat-${i}`} className="text-[12px] font-semibold uppercase tracking-wider text-foreground">{category}</h2>
                  <span className="text-[12px] text-muted-foreground">{list.length}</span>
                </div>
                <ul className="flex flex-wrap content-start items-start gap-2">
                  {list.map((s) => { const Icon = getSkillIcon(s.name); return (
                    <li key={s.id} className="inline-flex items-center gap-2 border border-border bg-background/45 px-3 py-1.5 text-[12px] text-foreground"><Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-nuclear" />{s.name}</li>
                  ); })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Skills;
