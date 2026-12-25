import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import FloatingChatButton from '@/components/FloatingChatButton';
import { MetaTags } from '@/components/MetaTags';
import { useLocation } from '@/lib/router-compat';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();
  if (pathname === '/admin') return <>{children}</>;
  return (
    <div className="blueprint dark woven-home min-h-screen flex flex-col relative">
      <MetaTags />
      
      <div className="relative flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
      
      <FloatingChatButton />
    </div>
  );
};

export default Layout;
