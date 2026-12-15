import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from '@/lib/router-compat';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, Loader2, ArrowRight, AlertTriangle } from 'lucide-react';
import { NuclearCloud } from '@/components/NuclearPageHero';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    if (error) {
      setAccessDenied(true);
      toast({
        title: 'Access Denied',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Authenticated',
        description: 'Welcome back to your command center.',
      });
    }
    setLoading(false);
  };

  return (
    <main className="relative isolate flex min-h-[85vh] w-full items-center justify-center overflow-hidden px-4 py-28">
      <NuclearCloud variant="auth" className="absolute left-1/2 top-1/2 -z-10 w-[min(760px,130vw)] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div className="nuclear-hazard absolute left-0 top-20 h-1 w-28" aria-hidden="true" />

      <AnimatePresence>
        {accessDenied && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-xl"
            role="alert"
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-md border-y border-border py-10 text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center border border-nuclear bg-nuclear/10">
                <AlertTriangle className="h-10 w-10 text-nuclear" aria-hidden="true" />
              </div>
              <p className="mt-6 bp-mono text-[10px] text-nuclear">Authentication interrupted</p>
              <h1 className="mt-3 text-4xl font-light text-foreground">Access Denied</h1>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Unauthorized attempt detected. Please verify your credentials or contact system administrator.
              </p>
              <Button onClick={() => setAccessDenied(false)} className="mt-7 rounded-none px-8">
                Try Again
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="bp-card overflow-hidden">
          <CardHeader className="px-7 pb-6 pt-8 text-center sm:px-9">
            <div className="mb-6 flex items-center justify-between bp-mono text-[9px] text-muted-foreground">
              <span>Restricted console</span>
              <span className="text-nuclear">AUTH / 01</span>
            </div>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-nuclear bg-nuclear/10">
              <ShieldCheck className="h-8 w-8 text-nuclear" aria-hidden="true" />
            </div>
            <CardTitle className="text-3xl font-light text-foreground">Admin Portal</CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground">
              Secure entry for Leul's Command Center
            </CardDescription>
          </CardHeader>

          <CardContent className="px-7 pb-8 sm:px-9">
            <form onSubmit={handleSignIn} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="admin-email" className="bp-mono text-[9px] text-muted-foreground">Admin email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nuclear" aria-hidden="true" />
                  <Input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 pl-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="admin-password" className="bp-mono text-[9px] text-muted-foreground">Security token</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nuclear" aria-hidden="true" />
                  <Input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Security Token"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 pl-11"
                  />
                </div>
              </div>

              <Button type="submit" className="h-12 w-full rounded-none text-sm" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Authenticating…</span>
                ) : (
                  <span className="flex items-center gap-2">Initialize Session<ArrowRight className="h-4 w-4" /></span>
                )}
              </Button>
            </form>

            <div className="mt-8 border-t border-border pt-5 text-center">
              <p className="bp-mono text-[8px] text-muted-foreground">Authorized personnel only</p>
            </div>
          </CardContent>
        </Card>
        <p className="mt-6 text-center bp-mono text-[8px] text-muted-foreground">
          &copy; {new Date().getFullYear()} Leul Ayfokru / Secure system
        </p>
      </motion.div>
    </main>
  );
};

export default Auth;
