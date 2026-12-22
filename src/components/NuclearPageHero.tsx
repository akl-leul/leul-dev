import { cn } from '@/lib/utils';
import Tilet from '@/components/Tilet';
import basket from '@/assets/basket.png.asset.json';

export type NuclearPageVariant = 'about' | 'achievements' | 'blog' | 'skills' | 'projects' | 'contact' | 'notfound' | 'auth';

const diagramLabels: Record<NuclearPageVariant, { figure: string; caption: string; scale: string }> = {
  about: { figure: 'FIG. A / HUMAN ORIGIN', caption: 'CURIOSITY → KNOWLEDGE → CREATION', scale: 'PERSONAL HISTORY / ACTIVE' },
  achievements: { figure: 'FIG. B / MILESTONE YIELD', caption: 'PROGRESS, MEASURED AND VERIFIED', scale: 'RECOGNITION ARCHIVE / VERIFIED' },
  blog: { figure: 'FIG. C / TRANSMISSION LOG', caption: 'IDEAS WORTH SENDING INTO THE WORLD', scale: 'RESEARCH NOTES / OPEN CHANNEL' },
  skills: { figure: 'FIG. D / CORE ASSEMBLY', caption: 'TOOLS AROUND A CURIOUS MIND', scale: 'TECHNICAL INVENTORY / ONLINE' },
  projects: { figure: 'FIG. E / DEPLOYED SYSTEMS', caption: 'FROM FIRST SKETCH TO WORKING PRODUCT', scale: 'BUILD ARCHIVE / ACCESSIBLE' },
  contact: { figure: 'FIG. F / OPEN FREQUENCY', caption: 'EVERY GOOD PRODUCT STARTS WITH A SIGNAL', scale: 'COMMUNICATION LINK / READY' },
  notfound: { figure: 'FIG. X / SIGNAL LOST', caption: 'THIS COORDINATE DOES NOT EXIST', scale: 'NAVIGATION ERROR / 404' },
  auth: { figure: 'FIG. G / SECURE CORE', caption: 'AUTHORIZED PERSONNEL ONLY', scale: 'ACCESS CONTROL / LOCKED' },
};

interface NuclearCloudProps {
  variant: NuclearPageVariant;
  className?: string;
}

/** A static technical illustration, not a simulation or a logo. */
export const NuclearCloud = ({ variant, className }: NuclearCloudProps) => {
  const labels = diagramLabels[variant];

  return (
    <svg
      viewBox="0 0 520 350"
      fill="none"
      className={cn('nuclear-cloud text-nuclear', className)}
      aria-hidden="true"
      focusable="false"
      data-testid={`nuclear-cloud-${variant}`}
    >
      <rect x="1" y="1" width="518" height="348" className="fill-background/30 stroke-border" />
      <path d="M26 58H494M26 108H494M26 158H494M26 208H494M26 258H494M90 24V292M170 24V292M250 24V292M330 24V292M410 24V292" className="stroke-border" strokeWidth="0.7" opacity="0.65" />
      <path d="M26 24H50M26 24V48M494 24H470M494 24V48M26 292H50M26 292V268M494 292H470M494 292V268" stroke="currentColor" strokeWidth="1.5" />

      {variant === 'about' && (
        <g stroke="currentColor" opacity="0.35">
          <circle cx="266" cy="130" r="111" strokeDasharray="3 8" />
          <circle cx="266" cy="130" r="92" />
          <path d="M266 12V36M266 224V248M148 130H172M360 130H384" />
        </g>
      )}
      {variant === 'achievements' && (
        <g stroke="currentColor" opacity="0.5">
          <path d="M260 15V45M156 45L178 70M365 45L343 70M111 137H145M376 137H410M150 225L176 202M370 225L344 202" />
          <circle cx="260" cy="137" r="127" strokeDasharray="1 11" />
        </g>
      )}
      {variant === 'blog' && (
        <g stroke="currentColor" opacity="0.45">
          <path d="M40 238H82L94 224L109 251L126 231L140 238H178M342 238H374L386 224L401 251L418 231L432 238H480" />
          <path d="M42 253H157M363 253H478" strokeDasharray="4 6" />
        </g>
      )}
      {variant === 'skills' && (
        <g stroke="currentColor" opacity="0.4">
          <path d="M260 10L374 74V202L260 266L146 202V74L260 10Z" />
          <path d="M260 22L362 79V195L260 252L158 195V79L260 22Z" strokeDasharray="4 7" />
        </g>
      )}
      {variant === 'projects' && (
        <g stroke="currentColor" opacity="0.5">
          <path d="M116 72H76V214H116M404 72H444V214H404" />
          <path d="M64 92H52V78M64 194H52V208M456 92H468V78M456 194H468V208" />
        </g>
      )}
      {variant === 'contact' && (
        <g stroke="currentColor" strokeLinecap="round" opacity="0.55">
          <path d="M104 85C77 112 77 153 104 180M79 62C38 103 38 162 79 203M416 85C443 112 443 153 416 180M441 62C482 103 482 162 441 203" />
          <circle cx="68" cy="226" r="3" fill="currentColor" />
          <circle cx="452" cy="226" r="3" fill="currentColor" />
        </g>
      )}

      <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path
          d="M110 148C91 134 91 108 111 95C105 69 132 51 156 59C169 29 208 20 233 40C258 10 306 13 327 43C357 25 397 40 400 70C429 67 449 91 439 116C458 132 446 158 420 162H139C128 162 117 157 110 148Z"
          className="fill-nuclear/10"
        />
        <path d="M207 162C226 194 225 225 203 260H317C295 225 294 194 313 162M188 262H332M173 274H347M157 288H363" />
        <path d="M128 125C148 113 169 115 185 128M174 71C192 58 216 61 230 77M265 44C286 34 311 44 320 62M351 76C372 65 397 76 402 96M128 147H423M222 190H298M218 216H302M211 241H309" opacity="0.55" />
        <path d="M260 22V301M90 301H430" strokeDasharray="3 7" opacity="0.28" />
        <path d="M91 64V247M85 70L91 64L97 70M85 241L91 247L97 241" opacity="0.7" />
      </g>

      <g fill="currentColor" fontFamily="monospace">
        <text x="26" y="328" fontSize="9" letterSpacing="2">{labels.figure}</text>
        <text x="494" y="328" fontSize="8" letterSpacing="1.5" textAnchor="end" className="fill-muted-foreground">{labels.scale}</text>
        <text x="260" y="317" fontSize="7" letterSpacing="1.5" textAnchor="middle" opacity="0.75">{labels.caption}</text>
      </g>
    </svg>
  );
};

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
          <img src={basket.url} alt="" width={512} height={512} className="woven-page-basket" />
          <NuclearCloud variant={variant} className="relative mx-auto w-full max-w-[520px] md:max-w-none" />
        </div>
      </div>
    </div>
    <Tilet />
  </header>
);

export default NuclearPageHero;
