import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/router-compat';
import { Card3D, Card3DContent, Card3DHeader, Card3DTitle, Card3DDescription, Card3DImage } from '@/components/ui/card-3d';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { usePageView } from '@/hooks/usePageView';
import { Calendar, Clock, Search, Tag, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { SITE_OWNER_ID } from '@/config/owner';
import NuclearPageHero from '@/components/NuclearPageHero';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image: string | null;
  published_at: string;
  read_time: number;
  views: number;
}

const Blog = () => {
  usePageView('Blog');
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: postsData } = await supabase
          .from('posts')
          .select('id, title, slug, excerpt, featured_image, published_at, read_time, views')
          .eq('published', true)
          .eq('user_id', SITE_OWNER_ID)
          .order('published_at', { ascending: false });

        setPosts(postsData || []);
        setFilteredPosts(postsData || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    document.title = 'Blog - Leul Ayfokru';
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute('content', 'Read articles and tutorials by Leul Ayfokru, full-stack developer based in Ethiopia.');
  }, []);

  useEffect(() => {
    let filtered = posts;
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedTag) {
      // Tag filtering logic pending proper implementation
    }

    setFilteredPosts(filtered);
    setCurrentPage(1);
  }, [posts, searchTerm, selectedTag]);

  // Placeholder: tags will be implemented when relation is added
  const allTags: string[] = [];

  if (loading) {
    return (
      <main className="min-h-screen pb-20">
        <NuclearPageHero
          variant="blog"
          spec="SPEC.05 — RESEARCH TRANSMISSIONS"
          title="Blog"
          description="Notes from the lab and the code editor: practical tutorials, technical discoveries and ideas from my development journey."
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="animate-pulse max-w-6xl mx-auto" aria-label="Loading posts">
            <div className="h-10 bg-muted rounded w-1/3 mb-10 mx-auto" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="bg-muted rounded-lg h-80" />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-20">
      <NuclearPageHero
        variant="blog"
        spec="SPEC.05 — RESEARCH TRANSMISSIONS"
        title="Blog"
        description="Notes from the lab and the code editor: practical tutorials, technical discoveries and ideas from my development journey."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col border-y border-border py-4 md:flex-row md:items-center md:gap-4 space-y-3 md:space-y-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full"
            />
          </div>

          <div className="flex gap-2 flex-wrap items-center">
            <Button
              variant={selectedTag === '' ? 'default' : 'outline'}
              onClick={() => setSelectedTag('')}
              size="sm"
              className="text-xs sm:text-sm"
            >
              <Tag className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden xs:inline">All Tags</span>
              <span className="xs:hidden">All</span>
            </Button>
            {allTags.slice(0, 4).map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? 'default' : 'outline'}
                onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                size="sm"
                className="text-xs sm:text-sm"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground text-lg">
              {posts.length === 0
                ? 'No blog posts published yet. Posts will appear here once they\'re published.'
                : 'No posts found matching your criteria.'}
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentPosts.map((post) => (
                <Card3D key={post.id} className="bp-card bp-card-nuclear overflow-hidden">
                  <Card3DImage
                    src={post.featured_image || undefined}
                    alt={post.title}
                  />

                  <Card3DHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(post.published_at), 'MMM dd, yyyy')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.read_time} min read
                      </div>
                    </div>

                    <Card3DTitle>
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </Card3DTitle>

                    {post.excerpt && (
                      <Card3DDescription className="line-clamp-3">{post.excerpt}</Card3DDescription>
                    )}
                  </Card3DHeader>

                  <Card3DContent>
                    <Button variant="outline" size="sm" asChild className="w-full group/btn">
                      <Link to={`/blog/${post.slug}`} className="flex items-center justify-center gap-2">
                        Read More
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </Card3DContent>
                </Card3D>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center overflow-x-auto px-2">
                <Pagination>
                  <PaginationContent className="flex-wrap justify-center gap-1">
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) setCurrentPage(currentPage - 1);
                        }}
                        className={currentPage === 1 ? 'opacity-50 pointer-events-none' : ''}
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter((page) => {
                        if (totalPages <= 5) return true;
                        if (page === 1 || page === totalPages) return true;
                        if (page >= currentPage - 1 && page <= currentPage + 1) return true;
                        return false;
                      })
                      .map((page, index, array) => {
                        const prevPage = array[index - 1];
                        const showEllipsis = prevPage && page - prevPage > 1;

                        return (
                          <React.Fragment key={page}>
                            {showEllipsis && (
                              <PaginationItem>
                                <span className="px-2">...</span>
                              </PaginationItem>
                            )}
                            <PaginationItem>
                              <PaginationLink
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setCurrentPage(page);
                                }}
                                isActive={currentPage === page}
                                className="min-w-[2.5rem]"
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          </React.Fragment>
                        );
                      })}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                        }}
                        className={currentPage === totalPages ? 'opacity-50 pointer-events-none' : ''}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}

            {/* Results summary */}
            <div className="mt-4 text-center text-xs sm:text-sm text-muted-foreground px-4">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredPosts.length)} of {filteredPosts.length} posts
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default Blog;
