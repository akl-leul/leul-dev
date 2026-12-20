import { useEffect, useState } from "react";
import { useParams } from "@/lib/router-compat";
import { Card3D, Card3DContent, Card3DHeader, Card3DTitle } from "@/components/ui/card-3d";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Star, ArrowLeft, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ProjectFeedback } from "@/components/ProjectFeedback";
import { Link } from "@/lib/router-compat";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { ImageLightbox } from "@/components/ui/image-lightbox";
import { ShareDropdown } from "@/components/ui/share-dropdown";
import { NuclearCloud } from "@/components/NuclearPageHero";

interface Project {
  id: string;
  title: string;
  description: string;
  content: string | null;
  image_url: string | null;
  gallery_images: string[] | null;
  github_url: string | null;
  demo_url: string | null;
  tech_stack: string[];
  featured: boolean;
  status: string;
  created_at: string;
}

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allImages = project ? [
    ...(project.image_url ? [project.image_url] : []),
    ...(project.gallery_images || [])
  ] : [];

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setProject(data);
      } catch (error) {
        console.error("Error fetching project:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  if (loading) {
    return (
      <main className="min-h-screen py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="animate-pulse space-y-6 mt-16">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-96 bg-muted rounded-xl" />
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Card3D className="mt-24">
            <Card3DContent className="p-8 text-center">
              <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
              <p className="text-muted-foreground mb-6">
                The project you're looking for doesn't exist or has been removed.
              </p>
              <Button asChild>
                <Link to="/projects">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Projects
                </Link>
              </Button>
            </Card3DContent>
          </Card3D>
        </div>
      </main>
    );
  }

  return (
    <main className="detail-page relative isolate min-h-screen overflow-hidden pb-20 pt-28 md:pt-36">
      <NuclearCloud variant="projects" className="nuclear-detail-cloud" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="detail-navigation">
          <Button variant="ghost" asChild><Link to="/projects"><ArrowLeft className="mr-2 h-4 w-4" />Back to Projects</Link></Button>
          <span className="bp-mono text-[10px] text-muted-foreground">Portfolio / Project file</span>
        </div>
        <header className="detail-masthead">
          <p className="bp-mono mb-5 flex items-center gap-3 text-[10px] text-nuclear"><span className="nuclear-hazard h-2 w-10" aria-hidden="true" />Deployed systems / Project dossier</p>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <h1 className="detail-title max-w-4xl">{project.title}<span className="text-nuclear">.</span></h1>
            <ShareDropdown title={project.title} description={project.description} />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{project.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="border-nuclear/40 text-nuclear">{project.status}</Badge>
            {project.featured && <span className="flex items-center gap-2 text-xs text-nuclear"><Star className="h-3.5 w-3.5" />Featured build</span>}
          </div>
        </header>

        {allImages.length > 0 && (
          <section aria-label="Project gallery" className="detail-panel mb-10 overflow-hidden">
            <div className="detail-panel-label"><span>01 / Visual documentation</span><span>{currentImageIndex + 1} / {allImages.length}</span></div>
            <div className="relative bg-background">
              <button type="button" className="block w-full focus-visible:outline-2 focus-visible:outline-nuclear" onClick={() => openLightbox(currentImageIndex)} aria-label="Open project image fullscreen">
                <img src={allImages[currentImageIndex]} alt={`${project.title} - Image ${currentImageIndex + 1}`} width={1440} height={810} fetchPriority="high" className="aspect-video max-h-[36rem] w-full object-contain" />
              </button>
              <Button variant="secondary" size="icon" aria-label="Expand project image" className="absolute right-3 top-3 border border-border bg-background/90" onClick={() => openLightbox(currentImageIndex)}><Expand className="h-4 w-4" /></Button>
              {allImages.length > 1 && <>
                <Button variant="secondary" size="icon" aria-label="Previous project image" className="absolute left-3 top-1/2 -translate-y-1/2 border border-border bg-background/90" onClick={prevImage}><ChevronLeft className="h-5 w-5" /></Button>
                <Button variant="secondary" size="icon" aria-label="Next project image" className="absolute right-3 top-1/2 -translate-y-1/2 border border-border bg-background/90" onClick={nextImage}><ChevronRight className="h-5 w-5" /></Button>
              </>}
            </div>
            {allImages.length > 1 && <div className="flex gap-3 overflow-x-auto border-t border-border p-4">
              {allImages.map((img, index) => <button type="button" key={index} onClick={() => setCurrentImageIndex(index)} onDoubleClick={() => openLightbox(index)} aria-label={`Show project image ${index + 1}`} aria-pressed={index === currentImageIndex} className={`shrink-0 overflow-hidden border-2 focus-visible:outline-2 focus-visible:outline-nuclear ${index === currentImageIndex ? 'border-nuclear' : 'border-border'}`}>
                <img src={img} alt="" width={112} height={70} loading="lazy" className="h-[70px] w-28 object-cover" />
              </button>)}
            </div>}
          </section>
        )}
        <ImageLightbox images={allImages} initialIndex={lightboxIndex} open={lightboxOpen} onOpenChange={setLightboxOpen} alt={project.title} />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
          <div className="min-w-0 space-y-10">
            {project.content && <section className="detail-panel">
              <div className="detail-panel-label">02 / Behind the build</div>
              <div className="p-5 sm:p-8 lg:p-10">
                <h2 className="mb-7 text-2xl font-semibold">About This Project</h2>
                <div className="detail-prose prose max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(project.content.startsWith('<') ? project.content : marked(project.content) as string) }} />
              </div>
            </section>}
            <section aria-label="Project feedback" className="detail-feedback">
              <p className="bp-mono mb-5 text-[10px] text-nuclear">03 / Field notes</p>
              <ProjectFeedback projectId={project.id} projectTitle={project.title} showForm={true} showFeedbacks={true} />
            </section>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28">
            <section className="detail-panel">
              <div className="detail-panel-label">System specification</div>
              <div className="p-6">
                <h2 className="mb-5 text-lg font-semibold">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">{project.tech_stack.map(tech => <Badge key={tech} variant="outline" className="rounded-none border-nuclear/25 bg-nuclear/5 px-3 py-1.5 text-xs">{tech}</Badge>)}</div>
              </div>
            </section>
            {(project.github_url || project.demo_url) && <section className="detail-panel">
              <div className="detail-panel-label">Explore the build</div>
              <div className="space-y-3 p-6">
                {project.demo_url && <Button asChild className="w-full bg-nuclear text-background hover:bg-nuclear/90"><a href={project.demo_url} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Live Demo</a></Button>}
                {project.github_url && <Button asChild variant="outline" className="w-full"><a href={project.github_url} target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4" />View Code</a></Button>}
              </div>
            </section>}
            <p className="bp-mono px-1 text-[9px] leading-relaxed text-muted-foreground">Code × Atom / Leul Ayfokru</p>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
