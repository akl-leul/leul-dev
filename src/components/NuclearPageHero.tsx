import { cn } from '@/lib/utils';
import Tilet from '@/components/Tilet';
import basket from '@/assets/basket.png.asset.json';

export type NuclearPageVariant = 'about' | 'achievements' | 'blog' | 'skills' | 'projects' | 'contact' | 'notfound' | 'auth';

// Retain the shared export for existing detail pages, without decorative clouds.
export const NuclearCloud = (_props: { variant: NuclearPageVariant; className?: string }) => null;

interface NuclearPageHeroProps {
  variant: NuclearPageVariant;
  spec: string;
  title: string;
  description: string;
  className?: string;
}

const NuclearPageHero = ({ variant, spec, title, description, className }: NuclearPageHeroProps) => (
  <header className={cn('nuclear-page-hero relative mb-12 overflow-hidden border-b border-border', `nuclear-page-hero--${variant}`, className)}>
    <Tilet />
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid min-h-[390px] items-center gap-4 pb-10 pt-24 md:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] md:gap-8 md:pb-8 md:pt-28">
        <div className="relative z-10 py-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="nuclear-hazard inline-block h-3 w-12" aria-hidden="true" />
            <p className="bp-mono text-[10px] text-nuclear">{spec}</p>
          </div>
          <h1 className="max-w-3xl text-4xl font-light leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
            {title}<span className="text-nuclear" aria-hidden="true">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 bp-mono text-[9px] text-muted-foreground">
            <span>Nuclear engineering student</span>
            <span className="text-nuclear" aria-hidden="true">×</span>
            <span>Software developer</span>
          </div>
        </div>
        <div className="woven-page-diagram relative">
          <img src={basket.url} alt="" width={512} height={512} className="woven-page-basket woven-page-basket-only" />
        </div>
      </div>
    </div>
    <Tilet />
  </header>
);

export default NuclearPageHero;
