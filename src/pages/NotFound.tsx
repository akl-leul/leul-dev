import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { usePageView } from '@/hooks/usePageView';
import { NuclearCloud } from '@/components/NuclearPageHero';

const NotFound = () => {
  usePageView('404 Not Found');
  return (
    <main className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-28">
      <NuclearCloud variant="notfound" className="absolute left-1/2 top-1/2 -z-10 w-[min(700px,120vw)] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div className="relative w-full max-w-xl border-y border-border bg-background/80 py-10 text-center">
        <p className="bp-mono text-[10px] text-nuclear">Navigation error / Signal lost</p>
        <h1 className="mt-4 text-7xl font-light text-foreground">404<span className="text-nuclear">.</span></h1>
        <h2 className="mt-2 text-2xl font-light text-foreground">Page Not Found</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          This coordinate doesn't exist or has moved. Return to the main console and continue exploring.
        </p>
        <Button asChild className="mt-7 rounded-none">
          <Link to="/"><Home className="mr-2 h-4 w-4" />Back to Home</Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFound;