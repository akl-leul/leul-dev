import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { Download, MapPin, Mail, ExternalLink, ArrowUpRight, Code2 } from 'lucide-react';
import { format } from 'date-fns';
import { FaXTwitter } from 'react-icons/fa6';
import { SITE_OWNER_ID } from '@/config/owner';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import NuclearPageHero from '@/components/NuclearPageHero';

interface Profile {
  name: string;
  bio: string;
  location: string;
  email: string;
  website: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  resume_url: string;
  avatar_url: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  company_url: string | null;
  location: string | null;
  start_date: string;
  end_date: string | null;
  current: boolean;
  description: string | null;
  achievements: string[] | null;
  tech_used: string[] | null;
}

const defaultProfile: Profile = {
  name: 'Leul Ayfokru',
  bio: 'Full-stack Website and Application Developer',
  location: 'Addis Ababa, Ethiopia',
  email: 'layfokru@gmail.com',
  website: 'https://leul-dev.vercel.app',
  github_url: 'https://github.com/akl-leul',
  linkedin_url: 'https://linkedin.com/in/leul-ayfokru',
  twitter_url: 'https://x.com/LAyfokru44401?t=5FkoLuXg7Z_1KaUzneFbGQ&s=09',
  resume_url: 'https://leul-dev.vercel.app/about',
  avatar_url: '/placeholder.svg',
};

const About = () => {
  usePageView('About');
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [languagesUnavailable, setLanguagesUnavailable] = useState(false);
  const [avatarUnavailable, setAvatarUnavailable] = useState(false);
  const languagesImage = useRef<HTMLImageElement>(null);
  const avatarImage = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = languagesImage.current;
    if (image?.complete && image.naturalWidth === 0) setLanguagesUnavailable(true);
  }, []);

  useEffect(() => {
    const image = avatarImage.current;
    if (image?.complete && image.naturalWidth === 0) setAvatarUnavailable(true);
  }, [profile.avatar_url]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', SITE_OWNER_ID)
          .maybeSingle();

        if (profileData) {
          setProfile({
            name: profileData.name || defaultProfile.name,
            bio: profileData.bio || defaultProfile.bio,
            location: profileData.location || defaultProfile.location,
            email: profileData.email || defaultProfile.email,
            website: profileData.website || defaultProfile.website,
            github_url: profileData.github_url || defaultProfile.github_url,
            linkedin_url: profileData.linkedin_url || defaultProfile.linkedin_url,
            twitter_url: profileData.twitter_url || defaultProfile.twitter_url,
            resume_url: profileData.resume_url || defaultProfile.resume_url,
            avatar_url: profileData.avatar_url || defaultProfile.avatar_url,
          });
        } else {
          setProfile(defaultProfile);
        }

        const { data: experiencesData } = await supabase
          .from('experiences')
          .select('*')
          .eq('user_id', SITE_OWNER_ID)
          .order('start_date', { ascending: false });

        setExperiences(experiencesData || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        setProfile(defaultProfile);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (dateString: string) => format(new Date(dateString), 'MMM yyyy');

  return (
    <main className="min-h-screen pb-20">
      <NuclearPageHero
        variant="about"
        spec="SPEC.02 — ORIGIN FILE"
        title="About Me"
        description="A nuclear engineering student and software developer shaped by curiosity, careful thinking and the joy of making useful things."
      />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <p className="border-y border-border py-8 text-sm text-muted-foreground" role="status">Loading profile…</p>
        ) : (
          <>
            <section aria-label="Profile and personal story" className="mb-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <Card className="bp-card overflow-hidden">
                <CardContent className="p-6 sm:p-7">
                  <div className="mb-6 flex items-center justify-between bp-mono text-[10px] text-muted-foreground">
                    <span>Personnel file</span>
                    <span className="text-nuclear">ID / LA-01</span>
                  </div>
                  <div className="relative mx-auto aspect-square w-full max-w-[260px] border border-border bg-muted p-2">
                    <span className="absolute -left-px -top-px z-10 h-5 w-5 border-l-2 border-t-2 border-nuclear" aria-hidden="true" />
                    <span className="absolute -bottom-px -right-px z-10 h-5 w-5 border-b-2 border-r-2 border-nuclear" aria-hidden="true" />
                    <img
                      ref={avatarImage}
                      src={avatarUnavailable ? '/leul-portrait.png' : profile.avatar_url}
                      alt={`Portrait of ${profile.name}`}
                      width={260}
                      height={260}
                      loading="lazy"
                      onError={() => setAvatarUnavailable(true)}
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>
                  <div className="mt-6 text-center">
                    <h2 className="text-2xl font-medium text-foreground">{profile.name}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{profile.bio}</p>
                  </div>
                  <div className="mt-5 space-y-3 border-y border-border py-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-nuclear" aria-hidden="true" />
                      <span>{profile.location}</span>
                    </div>
                    <div className="flex min-w-0 items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0 text-nuclear" aria-hidden="true" />
                      <a href={`mailto:${profile.email}`} className="truncate underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-nuclear">
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <Button className="mt-5 w-full rounded-none" asChild>
                    <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  </Button>
                  <div className="mt-5 flex justify-center gap-2">
                    <SocialButton label="Personal website" url={profile.website} icon={<ExternalLink className="h-4 w-4" />} />
                    <SocialButton label="GitHub" url={profile.github_url} icon={<GithubIcon />} />
                    <SocialButton label="LinkedIn" url={profile.linkedin_url} icon={<LinkedinIcon />} />
                    <SocialButton label="X / Twitter" url={profile.twitter_url} icon={<FaXTwitter className="h-4 w-4" />} />
                  </div>
                </CardContent>
              </Card>

              <Card className="bp-card overflow-hidden">
                <CardContent className="relative p-7 sm:p-10">
                  <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
                    <div>
                      <p className="bp-mono text-[10px] text-nuclear">Chapter 00 / The beginning</p>
                      <h2 className="mt-2 text-3xl font-light text-foreground">My Story</h2>
                    </div>
                    <span className="hidden text-5xl font-light text-border sm:block" aria-hidden="true">01</span>
                  </div>
                  <p className="text-xl font-medium leading-snug text-foreground sm:text-2xl">
                    I build things for the web, for Telegram and for your pocket — and I genuinely enjoy it.
                  </p>
                  <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
                    <p>
                      It started with curiosity: how does a button on a screen actually <em className="text-foreground">do</em> something? That question turned into years of building websites, apps and bots for real people with real problems. Today I take messy ideas and turn them into products that feel simple to use.
                    </p>
                    <p>
                      Nuclear engineering feeds the same curiosity from another direction: understand the system, respect the details and never guess when you can measure. I bring that mindset to every interface, API and automation I build.
                    </p>
                    <p>
                      I care about the small things — a page that loads fast, a form that doesn't confuse you, a bot that answers like it knows you. If you've got an idea you keep thinking about, I'd love to help you build it.
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-3 border-t border-border pt-5 bp-mono text-[9px] text-muted-foreground">
                    <span className="h-2 w-2 bg-nuclear" aria-hidden="true" />
                    Curiosity remains the core reaction
                  </div>
                </CardContent>
              </Card>
            </section>

            <section aria-labelledby="about-github-heading" className="mb-20 border-y border-border py-8 sm:py-10">
              <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <p className="bp-mono text-[10px] text-nuclear">Source notes / GitHub</p>
                  <h2 id="about-github-heading" className="mt-3 text-3xl font-light text-foreground">Behind the Code.</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    A glimpse into the languages behind my public repositories — another record of curiosity turning into working software.
                  </p>
                  <a
                    href="https://github.com/akl-leul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-xs text-foreground underline decoration-nuclear underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nuclear"
                  >
                    Explore my GitHub <ArrowUpRight className="h-4 w-4 text-nuclear" aria-hidden="true" />
                  </a>
                </div>
                <div className="border border-border bg-background/70 p-5">
                  <div className="mb-4 flex items-center justify-between gap-3 border-b border-border pb-3">
                    <span className="flex items-center gap-2 text-xs text-foreground"><Code2 className="h-4 w-4 text-nuclear" aria-hidden="true" />Most Used Languages</span>
                    <span className="bp-mono text-[9px] text-muted-foreground">Live source data</span>
                  </div>
                  {languagesUnavailable ? (
                    <p role="status" className="flex min-h-[165px] items-center justify-center text-center text-xs text-muted-foreground">Language stats are temporarily unavailable. Explore my repositories on GitHub instead.</p>
                  ) : (
                    <a href="https://github.com/akl-leul" target="_blank" rel="noopener noreferrer" aria-label="View GitHub repositories" className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-nuclear">
                      <img
                        ref={languagesImage}
                        src="https://github-readme-stats.vercel.app/api/top-langs/?username=akl-leul&layout=compact&theme=dark&hide_border=true"
                        alt="Most used programming languages on GitHub"
                        width={460}
                        height={165}
                        loading="lazy"
                        onError={() => setLanguagesUnavailable(true)}
                        className="h-auto max-h-[170px] w-full object-contain object-left grayscale"
                      />
                    </a>
                  )}
                </div>
              </div>
            </section>

            <section aria-labelledby="experience-heading">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="bp-mono text-[10px] text-nuclear">Chronological record</p>
                  <h2 id="experience-heading" className="mt-2 text-3xl font-light text-foreground">Work Experience</h2>
                </div>
                <span className="bp-mono text-[9px] text-muted-foreground">Select a chapter to inspect</span>
              </div>
              {experiences.length === 0 ? (
                <Card className="bp-card"><CardContent className="p-8 text-center text-sm text-muted-foreground">No work experience added yet.</CardContent></Card>
              ) : (
                <ExperienceTimeline experiences={experiences} formatDate={formatDate} />
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
};

const SocialButton = ({ url, icon, label }: { url: string; icon: React.ReactElement; label: string }) => (
  <Button variant="outline" size="icon" className="rounded-none hover:border-nuclear hover:text-nuclear" asChild>
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>{icon}</a>
  </Button>
);

const GithubIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.207 11.388.599.112.793-.262.793-.58v-2.164C6.144 20.09 5.473 18.63 5.473 18.63c-.546-1.38-1.333-1.75-1.333-1.75-1.09-.744.083-.73.083-.73 1.205.086 1.838 1.238 1.838 1.238 1.07 1.832 2.807 1.304 3.492 1 .107-.78.42-1.306.763-1.607-2.664-.307-5.467-1.336-5.467-5.933 0-1.31.467-2.38 1.236-3.22-.125-.303-.535-1.526.118-3.178 0 0 1.008-.322 3.3 1.23a11.485 11.485 0 013.003-.404c1.02.005 2.047.14 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.243 2.875.118 3.178.77.84 1.235 1.91 1.235 3.22v3.313c0 .32.192.695.8.58C20.565 21.8 24 17.303 24 12c0-6.63-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.028-3.037-1.853-3.037-1.85 0-2.136 1.444-2.136 2.939v5.667h-3.563V9h3.561v1.561h.045c.478-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.064-.926-2.064-2.065 0-1.138.92-2.063 2.064-2.063 1.14 0 2.064.925 2.064 2.065 0 1.139-.925 2.065-2.064 2.065zm1.782 13.018H3.557V9H7.12v11.451zM22.225 0H1.77C.79 0 0 .774 0 1.729v20.542C.79 23.228.79 24 1.77 24h20.453C23.206 24 24 23.228 24 22.271V1.729C23.206.774 23.206 0 22.225 0z" />
  </svg>
);

export default About;
