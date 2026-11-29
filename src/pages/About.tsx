
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { Download, MapPin, Mail, ExternalLink, Calendar, ArrowUpRight, Code2 } from 'lucide-react';
import { format } from 'date-fns';
import { FaXTwitter } from "react-icons/fa6";
import { SITE_OWNER_ID } from '@/config/owner';
import ExperienceTimeline from '@/components/ExperienceTimeline';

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

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM yyyy');
  };

  if (loading) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

        {/* Header */}
        <div className="text-center mb-16 mt-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get to know more about my journey, experience, and passion for development
          </p>
        </div>

        {/* Profile and Story */}
        <div className="grid lg:grid-cols-3 gap-10 mb-12">

          {/* Profile Card */}
          <Card className="rounded-lg shadow-md">
            <div className="p-6 text-center">
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />

              <h2 className="text-2xl font-bold text-foreground mb-1">
                {profile.name}
              </h2>

              <div className="space-y-3 text-muted-foreground text-sm mt-3">
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="h-5 w-5 text-indigo-600" />
                  <span>{profile.location}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Mail className="h-5 w-5 text-indigo-600" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-indigo-700 transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <Button className="mt-6 w-full" asChild>
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Resume</span>
                </a>
              </Button>

              <div className="flex justify-center gap-5 mt-8">
                <SocialButton
                  url={profile.website}
                  icon={<ExternalLink className="h-5 w-5" />}
                />
                <SocialButton
                  url={profile.github_url}
                  icon={<GithubIcon />}
                />
                <SocialButton
                  url={profile.linkedin_url}
                  icon={<LinkedinIcon />}
                />
                <SocialButton
                  url={profile.twitter_url}
                  icon={<FaXTwitter className="h-5 w-5" />}
                />
              </div>
            </div>
          </Card>

          {/* My Story */}
          <div className="lg:col-span-2">
            <Card className="rounded-lg shadow-md h-full">
              <CardHeader>
                <CardTitle>My Story</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-foreground text-lg font-medium leading-snug mb-4">
                  I build things for the web, for Telegram and for your pocket — and I genuinely enjoy it.
                </p>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    It started with curiosity: how does a button on a screen actually <em>do</em> something? That question turned into years of building websites, apps and bots for real people with real problems. Today I take messy ideas and turn them into products that feel simple to use.
                  </p>

                  <p>
                    I care about the small things — a page that loads fast, a form that doesn't confuse you, a bot that answers like it knows you. If you've got an idea you keep thinking about, I'd love to help you build it.
                  </p>

                  <p>
                    Off the keyboard, I'm usually trying out something new, writing about what I've learned, or sketching the next thing I want to make.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* GitHub Languages Showcase */}
        <section className="mb-20">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-indigo-500/[0.07] via-background to-violet-500/[0.09] shadow-sm">

            {/* Decorative background elements */}
            <div className="absolute -top-24 -right-16 w-72 h-72 bg-indigo-500/[0.08] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-violet-500/[0.08] rounded-full blur-3xl pointer-events-none" />

            <div className="relative grid md:grid-cols-[0.85fr_1.15fr] items-center gap-6 md:gap-10 p-6 sm:p-8 lg:p-10">

              {/* Left: GitHub Introduction */}
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Developer activity
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-foreground text-background shadow-sm">
                      <GithubIcon />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">
                        Open Source
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                        Behind the Code.
                      </h2>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed max-w-md">
                    A glimpse into the technologies I work with, the languages I write, and the things I build across my GitHub repositories.
                  </p>
                </div>

                <a
                  href="https://github.com/akl-leul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors group"
                >
                  Explore my GitHub
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Right: Language Statistics */}
              <div className="relative min-w-0 rounded-xl border border-border/70 bg-background/80 backdrop-blur-sm p-4 sm:p-5 shadow-sm">

                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-semibold text-foreground">
                      Most Used Languages
                    </span>
                  </div>

                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    GitHub Stats
                  </span>
                </div>

                <a
                  href="https://github.com/akl-leul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                  aria-label="View GitHub repositories"
                >
                  <img
                    src="https://github-readme-stats.vercel.app/api/top-langs/?username=akl-leul&layout=compact&theme=transparent&hide_border=true"
                    alt="Most used programming languages on GitHub"
                    loading="lazy"
                    className="block w-full max-h-[170px] object-contain object-left"
                  />
                </a>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/70">
                  <span className="text-xs text-muted-foreground">
                    Language distribution across repositories
                  </span>
                  <GithubIcon />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Work Experience
          </h2>

          {experiences.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No work experience added yet.
              </CardContent>
            </Card>
          ) : (
            <ExperienceTimeline
              experiences={experiences}
              formatDate={formatDate}
            />
          )}
        </section>

      </div>
    </div>
  );
};

const SocialButton = ({
  url,
  icon,
}: {
  url: string;
  icon: React.ReactElement;
}) => (
  <Button variant="outline" size="icon" asChild>
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-indigo-600 transition-colors"
    >
      {icon}
    </a>
  </Button>
);

const GithubIcon = () => (
  <svg
    className="h-5 w-5"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.207 11.388.599.112.793-.262.793-.58v-2.164C6.144 20.09 5.473 18.63 5.473 18.63c-.546-1.38-1.333-1.75-1.333-1.75-1.09-.744.083-.73.083-.73 1.205.086 1.838 1.238 1.838 1.238 1.07 1.832 2.807 1.304 3.492 1 .107-.78.42-1.306.763-1.607-2.664-.307-5.467-1.336-5.467-5.933 0-1.31.467-2.38 1.236-3.22-.125-.303-.535-1.526.118-3.178 0 0 1.008-.322 3.3 1.23a11.485 11.485 0 013.003-.404c1.02.005 2.047.14 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.243 2.875.118 3.178.77.84 1.235 1.91 1.235 3.22v3.313c0 .32.192.695.8.58C20.565 21.8 24 17.303 24 12c0-6.63-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    className="h-5 w-5"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.028-3.037-1.853-3.037-1.85 0-2.136 1.444-2.136 2.939v5.667h-3.563V9h3.561v1.561h.045c.478-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.064-.926-2.064-2.065 0-1.138.92-2.063 2.064-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.018H3.557V9H7.12v11.451zM22.225 0H1.77C.79 0 0 .774 0 1.729v20.542C.79 23.228.79 24 1.77 24h20.453C23.206 24 24 23.228 24 22.271V1.729C23.206.774 23.206 0 22.225 0z" />
  </svg>
);

export default About;
