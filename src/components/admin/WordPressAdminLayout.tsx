import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import Tilet from '@/components/Tilet';
import { useTheme } from '@/contexts/ThemeProvider';

import {
  Settings,
  Menu,
  Sun,
  Moon,
  LogOut,
  User,
  MessageSquare,
  Home,
  Info,
  Phone,
  FolderOpen,
  PenLine,
  Award,
  Briefcase,
  Mail,
  MessageCircle,
  FileCode,
  BarChart3,
  Link as LinkIcon,
  ChevronRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface WordPressAdminLayoutProps {
  children: React.ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function WordPressAdminLayout({
  children,
  activeSection,
  onSectionChange,
}: WordPressAdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    document.body.classList.add('admin-studio-portals');
    document.body.dataset.adminTheme = theme;
    return () => {
      document.body.classList.remove('admin-studio-portals');
      delete document.body.dataset.adminTheme;
    };
  }, [theme]);

  const menuSections = [
    {
      title: 'Overview',
      items: [
        { id: 'analytics', icon: BarChart3, label: 'Analytics' },
      ],
    },
    {
      title: 'Content',
      items: [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'about', icon: Info, label: 'About' },
        { id: 'contact', icon: Phone, label: 'Contact' },
      ],
    },
    {
      title: 'Management',
      items: [
        { id: 'projects', icon: FolderOpen, label: 'Projects' },
        { id: 'posts', icon: PenLine, label: 'Blog Posts' },
        { id: 'categories', icon: FolderOpen, label: 'Categories' },
        { id: 'tags', icon: Award, label: 'Tags' },
        { id: 'skills', icon: Sparkles, label: 'Skills' },
        { id: 'experiences', icon: Briefcase, label: 'Experience' },
        { id: 'achievements', icon: Award, label: 'Certificates' },
        { id: 'dynamic-pages', icon: FileCode, label: 'Pages' },
        { id: 'navigation', icon: LinkIcon, label: 'Navigation' },
      ],
    },
    {
      title: 'Communication',
      items: [
        { id: 'contacts', icon: Mail, label: 'Messages' },
        { id: 'form-submissions', icon: MessageSquare, label: 'Form Submissions' },
        { id: 'comments', icon: MessageCircle, label: 'Comments' },
        { id: 'feedback', icon: MessageSquare, label: 'Feedback' },
      ],
    },
    {
      title: 'System',
      items: [
        { id: 'settings', icon: Settings, label: 'Settings' },
      ],
    },
  ];

  const getUserInitials = () => {
    if (!user?.email) return 'U';
    return user.email.substring(0, 2).toUpperCase();
  };

  const handleSectionChange = (section: string) => {
    onSectionChange(section);
    const url = new URL(window.location.href);
    url.searchParams.set('section', section);
    window.history.pushState({}, '', url.toString());

    if (isMobile) {
      setMobileSheetOpen(false);
    }
  };

  const activeItem = menuSections.flatMap(section => section.items).find(item => item.id === activeSection);
  const activeGroup = menuSections.find(section => section.items.some(item => item.id === activeSection));

  const SidebarContent = () => (
    <nav aria-label="Dashboard sections" className="studio-navigation">
      <div className="studio-brand">
        <span className="studio-eyebrow">LEUL / WORKSPACE</span>
        <Link to="/" className="studio-brand-link">The studio <ExternalLink className="h-4 w-4" /></Link>
        <p>A little order. More possibility.</p>
      </div>
      <Tilet className="studio-stitch" />
      {menuSections.map((section) => (
        <div key={section.title} className="studio-nav-group">
          <h3>{section.title}</h3>
          {section.items.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button type="button" key={item.id} onClick={() => handleSectionChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn('studio-nav-item', isActive && 'studio-nav-active')}>
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {isActive && <ChevronRight className="h-3.5 w-3.5 ml-auto" />}
              </button>
            );
          })}
        </div>
      ))}
      <Link to="/" className="studio-site-link"><ExternalLink className="h-4 w-4" /> View website</Link>
    </nav>
  );

  return (
    <div className="admin-studio" data-theme={theme}>
      <header className="studio-topbar">
        <div className="flex items-center gap-3 min-w-0">
          {isMobile ? (
            <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
              <SheetTrigger asChild>
                <Button type="button" variant="ghost" size="icon" aria-label="Open dashboard navigation"><Menu className="h-5 w-5" /></Button>
              </SheetTrigger>
              <SheetContent side="left" className="studio-mobile-nav w-72 p-0">
                <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
                <SheetDescription className="sr-only">Choose a section to manage your website.</SheetDescription>
                <ScrollArea className="h-full"><SidebarContent /></ScrollArea>
              </SheetContent>
            </Sheet>
          ) : (
            <Button type="button" variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Collapse dashboard navigation' : 'Expand dashboard navigation'} aria-expanded={sidebarOpen}>
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="studio-breadcrumb"><span>Studio</span><ChevronRight className="h-3 w-3" /><strong>{activeItem?.label || 'Dashboard'}</strong></div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild className="studio-view-site"><Link to="/">View website <ExternalLink className="h-3.5 w-3.5 ml-2" /></Link></Button>
          <Button type="button" variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="ghost" aria-label="Open account menu" className="studio-account">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.user_metadata?.avatar_url || user?.user_metadata?.picture || ''} alt="" />
                  <AvatarFallback className="bg-primary/15 text-primary text-xs font-medium">{getUserInitials()}</AvatarFallback>
                </Avatar>
                <span className="hidden md:inline truncate max-w-[120px] text-xs">{user?.email?.split('@')[0]}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <DropdownMenuLabel className="font-normal"><p className="text-sm font-medium">Your account</p><p className="text-xs text-muted-foreground truncate mt-1">{user?.email}</p></DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleSectionChange('settings')}><User className="h-4 w-4 mr-2" />Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSectionChange('settings')}><Settings className="h-4 w-4 mr-2" />Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => signOut()} className="text-destructive focus:text-destructive"><LogOut className="h-4 w-4 mr-2" />Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <div className="studio-body">
        {!isMobile && <aside className={cn('studio-sidebar', !sidebarOpen && 'studio-sidebar-collapsed')}><ScrollArea className="h-full"><SidebarContent /></ScrollArea></aside>}
        <main aria-label="Dashboard workspace" className="studio-main">
          <div className="studio-workspace-heading"><span className="studio-eyebrow">{activeGroup?.title || 'Workspace'} / {activeItem?.label || 'Dashboard'}</span><span className="studio-workspace-note">Your website, thoughtfully managed.</span></div>
          <div className="studio-content" key={activeSection}>{children}</div>
          <div className="studio-bottom-note"><span>LEUL / CONTENT STUDIO</span><span>Make something worth sharing.</span></div>
        </main>
      </div>
    </div>
  );
}
