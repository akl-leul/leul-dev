import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Pencil, Trash2, Eye, Plus, Tag, Search, X, Clock3, FileText, Globe2, Image as ImageIcon, Save, Settings2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from '@/lib/router-compat';
import { ImageCropUpload } from './ImageCropUpload';
import { RichTextEditor } from './RichTextEditor';
import { usePagination } from '@/hooks/usePagination';
import { TablePagination } from './TablePagination';
import { BulkActions, useBulkSelection, createBulkDeleteAction, createBulkPublishAction, createBulkUnpublishAction } from './BulkActions';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  category_id?: number;
  status: string;
  published: boolean;
  read_time: number;
  views: number;
  likes_count: number;
  user_id?: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface TagType {
  id: number;
  name: string;
  slug: string;
}

export const BlogPostsManager = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<TagType[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  const [contentHtml, setContentHtml] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('none');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [newTagName, setNewTagName] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || post.status === filterStatus ||
        (filterStatus === 'published' && post.published) ||
        (filterStatus === 'unpublished' && !post.published);
      return matchesSearch && matchesStatus;
    });
  }, [posts, searchQuery, filterStatus]);

  const {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    setItemsPerPage,
    itemsPerPage,
    startIndex,
    endIndex,
    totalItems,
  } = usePagination({ data: filteredPosts, itemsPerPage: 10 });

  const {
    selectedIds,
    toggleSelect,
    selectAll,
    clearSelection,
    isSelected,
    allSelected,
    someSelected,
  } = useBulkSelection(paginatedData);

  const loadPosts = async () => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setLoading(false);
      return;
    }
    
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', userData.user.id)
      .order('created_at', { ascending: false });
    
    if (error) {
      toast({ title: 'Error loading posts', variant: 'destructive' });
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const loadCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
  };

  const loadTags = async () => {
    const { data } = await supabase.from('tags').select('*').order('name');
    setTags(data || []);
  };

  const loadPostTags = async (postId: number) => {
    const { data } = await supabase
      .from('post_tags')
      .select('tag_id')
      .eq('post_id', postId);
    return data?.map(pt => pt.tag_id) || [];
  };

  useEffect(() => {
    loadPosts();
    loadCategories();
    loadTags();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error deleting post', variant: 'destructive' });
    } else {
      toast({ title: 'Post deleted successfully' });
      loadPosts();
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const { error } = await supabase
      .from('posts')
      .update({ 
        published: !post.published,
        published_at: !post.published ? new Date().toISOString() : null
      })
      .eq('id', post.id);
    
    if (error) {
      toast({ title: 'Error updating post', variant: 'destructive' });
    } else {
      toast({ title: `Post ${!post.published ? 'published' : 'unpublished'} successfully` });
      loadPosts();
    }
  };

  const handleBulkDelete = async (ids: string[]) => {
    const numericIds = ids.map(id => parseInt(id));
    const { error } = await supabase.from('posts').delete().in('id', numericIds);
    if (error) {
      toast({ title: 'Error deleting posts', variant: 'destructive' });
    } else {
      toast({ title: `${ids.length} posts deleted successfully` });
      clearSelection();
      loadPosts();
    }
  };

  const handleBulkPublish = async (ids: string[], published: boolean) => {
    const numericIds = ids.map(id => parseInt(id));
    const { error } = await supabase.from('posts').update({ 
      published,
      published_at: published ? new Date().toISOString() : null
    }).in('id', numericIds);
    if (error) {
      toast({ title: 'Error updating posts', variant: 'destructive' });
    } else {
      toast({ title: `${ids.length} posts ${published ? 'published' : 'unpublished'}` });
      clearSelection();
      loadPosts();
    }
  };

  const bulkActions = [
    createBulkDeleteAction(handleBulkDelete, 'posts'),
    createBulkPublishAction(handleBulkPublish),
    createBulkUnpublishAction(handleBulkPublish),
  ];

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    const postData = {
      title,
      slug,
      excerpt: formData.get('excerpt') as string,
      content: contentHtml,
      featured_image: featuredImage || null,
      category_id: selectedCategoryId && selectedCategoryId !== 'none' ? parseInt(selectedCategoryId) : null,
      read_time: parseInt(formData.get('read_time') as string) || 5,
      status: formData.get('status') as string,
      published: formData.get('published') === 'true',
    };

    let postId: number;

    if (editingPost) {
      const { error } = await supabase
        .from('posts')
        .update(postData)
        .eq('id', editingPost.id);
      
      if (error) {
        toast({ title: 'Error updating post', variant: 'destructive' });
        return;
      }
      postId = editingPost.id;
      toast({ title: 'Post updated successfully' });
    } else {
      // Create new post
      const { data: user } = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from('posts')
        .insert([{ 
          ...postData, 
          user_id: user.user?.id,
          published_at: postData.published ? new Date().toISOString() : null
        }])
        .select('id')
        .single();
      
      if (error) {
        toast({ title: 'Error creating post', description: error.message, variant: 'destructive' });
        return;
      }
      postId = data.id;
      toast({ title: 'Post created successfully' });
    }

    // Update post tags
    await supabase.from('post_tags').delete().eq('post_id', postId);
    if (selectedTags.length > 0) {
      const tagInserts = selectedTags.map(tagId => ({ post_id: postId, tag_id: tagId }));
      await supabase.from('post_tags').insert(tagInserts);
    }
    
    setIsDialogOpen(false);
    setEditingPost(null);
    setFeaturedImage(null);
    setContentHtml('');
    setSelectedTags([]);
    setSelectedCategoryId('none');
    loadPosts();
  };

  const openEditDialog = async (post: BlogPost) => {
    setEditingPost(post);
    setFeaturedImage(post.featured_image || null);
    setContentHtml(post.content || '');
    setSelectedCategoryId(post.category_id?.toString() || 'none');
    const postTags = await loadPostTags(post.id);
    setSelectedTags(postTags);
    setIsDialogOpen(true);
  };

  const openNewDialog = () => {
    setEditingPost(null);
    setFeaturedImage(null);
    setContentHtml('');
    setSelectedTags([]);
    setSelectedCategoryId('none');
    setIsDialogOpen(true);
  };

  const toggleTag = (tagId: number) => {
    setSelectedTags(prev => 
      prev.includes(tagId) 
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleAddNewTag = async () => {
    if (!newTagName.trim()) return;
    
    const slug = newTagName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const { data, error } = await supabase
      .from('tags')
      .insert([{ name: newTagName.trim(), slug }])
      .select()
      .single();
    
    if (error) {
      toast({ title: 'Error creating tag', description: error.message, variant: 'destructive' });
    } else if (data) {
      setTags(prev => [...prev, data]);
      setSelectedTags(prev => [...prev, data.id]);
      setNewTagName('');
      toast({ title: 'Tag created and selected' });
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold">Blog Posts Management</h2>
        <Button onClick={openNewDialog}>
          <Plus className="w-4 h-4 mr-2" /> Add Post
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
              onClick={() => setSearchQuery('')}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Posts</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="unpublished">Unpublished</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bulk Actions */}
      <BulkActions
        selectedIds={selectedIds}
        onSelectAll={selectAll}
        allSelected={allSelected}
        someSelected={someSelected}
        actions={bulkActions}
        totalCount={paginatedData.length}
      />

      <div className="border rounded-lg overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={selectAll}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="hidden sm:table-cell">Category</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead>Published</TableHead>
              <TableHead className="hidden md:table-cell">Views</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((post) => (
              <TableRow key={post.id} className={isSelected(post.id) ? "bg-muted/50" : ""}>
                <TableCell>
                  <Checkbox
                    checked={isSelected(post.id)}
                    onCheckedChange={() => toggleSelect(post.id)}
                    aria-label={`Select ${post.title}`}
                  />
                </TableCell>
                <TableCell className="font-medium max-w-[150px] truncate">{post.title}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant="outline">
                    {categories.find(c => c.id === post.category_id)?.name || 'None'}
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                    {post.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={post.published ? 'default' : 'secondary'}>
                    {post.published ? 'Yes' : 'No'}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{post.views}</TableCell>
                <TableCell className="hidden md:table-cell">{new Date(post.created_at).toLocaleDateString()}</TableCell>
                <TableCell>
                  <div className="flex gap-1 flex-wrap">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/blog/${post.slug}`)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(post)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => togglePublish(post)}
                    >
                      {post.published ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(post.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={goToPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-[1320px] h-[92vh] max-h-[92vh] p-0 gap-0 overflow-hidden sm:rounded-2xl">
          <div className="flex h-full min-h-0 flex-col">
            <DialogHeader className="shrink-0 border-b bg-muted/20 px-5 py-5 pr-14 text-left sm:px-8">
              <div className="flex items-center gap-4">
                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-background text-nuclear shadow-sm sm:flex">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Content studio / {editingPost ? 'Edit entry' : 'New entry'}
                    </span>
                    <Badge variant="outline" className="h-5 px-2 text-[10px] font-normal">
                      {editingPost ? 'Editing' : 'Draft'}
                    </Badge>
                  </div>
                  <DialogTitle className="text-xl sm:text-2xl">
                    {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
                  </DialogTitle>
                  <DialogDescription className="mt-1">
                    Shape your story, add the finishing details, and share it when it is ready.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <form onSubmit={handleSave} className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto lg:overflow-hidden">
                <div className="grid lg:h-full lg:grid-cols-[minmax(0,1fr)_340px]">
                  <main className="min-w-0 space-y-8 p-5 sm:p-8 lg:h-full lg:overflow-y-auto">
                    <section aria-labelledby="story-details-heading" className="space-y-5">
                      <div className="flex items-center gap-3 border-b pb-3">
                        <span className="font-mono text-xs text-nuclear">01</span>
                        <div>
                          <h3 id="story-details-heading" className="font-semibold">Story details</h3>
                          <p className="text-xs text-muted-foreground">The essentials readers see first.</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="title">Post title <span className="text-destructive">*</span></Label>
                        <Input
                          id="title"
                          name="title"
                          defaultValue={editingPost?.title || ''}
                          placeholder="Give your story a clear, memorable title"
                          required
                          className="h-auto border-0 bg-transparent px-0 py-1 text-2xl font-semibold tracking-tight shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-3xl"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="slug">URL slug <span className="text-destructive">*</span></Label>
                        <div className="flex h-10 items-center rounded-md border bg-muted/20 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
                          <span className="border-r px-3 font-mono text-xs text-muted-foreground">/blog/</span>
                          <Input
                            id="slug"
                            name="slug"
                            placeholder="url-friendly-title"
                            defaultValue={editingPost?.slug || ''}
                            required
                            className="border-0 bg-transparent font-mono text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="excerpt">Short excerpt <span className="text-destructive">*</span></Label>
                        <Textarea
                          id="excerpt"
                          name="excerpt"
                          defaultValue={editingPost?.excerpt || ''}
                          placeholder="Summarize the post in two or three sentences. This appears on your blog cards."
                          required
                          rows={3}
                          className="resize-none bg-muted/20 leading-relaxed"
                        />
                        <p className="text-xs text-muted-foreground">A concise summary helps readers decide to dive in.</p>
                      </div>
                    </section>

                    <section aria-labelledby="post-content-heading" className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-nuclear">02</span>
                          <div>
                            <h3 id="post-content-heading" className="font-semibold">Your story</h3>
                            <p className="text-xs text-muted-foreground">Write and format the full article.</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="font-normal">Rich text</Badge>
                      </div>
                      <RichTextEditor
                        content={contentHtml}
                        onChange={setContentHtml}
                        placeholder="Start with a thought worth sharing..."
                      />
                    </section>
                  </main>

                  <aside className="min-w-0 space-y-4 border-t bg-muted/20 p-5 lg:h-full lg:overflow-y-auto lg:border-l lg:border-t-0">
                    <div className="flex items-center gap-2 px-1 pb-1">
                      <Settings2 className="h-4 w-4 text-muted-foreground" />
                      <h3 className="text-sm font-semibold">Post settings</h3>
                    </div>

                    <section aria-labelledby="publishing-heading" className="space-y-4 rounded-xl border bg-background p-4 shadow-sm">
                      <div className="flex items-center gap-2">
                        <Globe2 className="h-4 w-4 text-nuclear" />
                        <h4 id="publishing-heading" className="text-sm font-medium">Publishing</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label htmlFor="status">Status</Label>
                          <Select name="status" defaultValue={editingPost?.status || 'draft'}>
                            <SelectTrigger id="status" className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="published">Published</SelectItem>
                              <SelectItem value="archived">Archived</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="published">Visible</Label>
                          <Select name="published" defaultValue={editingPost?.published ? 'true' : 'false'}>
                            <SelectTrigger id="published" className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="true">Yes</SelectItem>
                              <SelectItem value="false">No</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="read_time" className="flex items-center gap-2">
                          <Clock3 className="h-3.5 w-3.5" /> Read time
                        </Label>
                        <div className="flex items-center gap-2">
                          <Input id="read_time" name="read_time" type="number" min="1" defaultValue={editingPost?.read_time || 5} required className="w-24" />
                          <span className="text-sm text-muted-foreground">minutes</span>
                        </div>
                      </div>
                    </section>

                    <section aria-labelledby="organization-heading" className="space-y-4 rounded-xl border bg-background p-4 shadow-sm">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-nuclear" />
                        <h4 id="organization-heading" className="text-sm font-medium">Organization</h4>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select value={selectedCategoryId} onValueChange={setSelectedCategoryId}>
                          <SelectTrigger id="category" className="w-full">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No Category</SelectItem>
                            {categories.map(cat => (
                              <SelectItem key={cat.id} value={cat.id.toString()}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Tags</Label>
                        <div className="flex gap-2">
                          <Input
                            aria-label="New tag name"
                            placeholder="Add a tag..."
                            value={newTagName}
                            onChange={(e) => setNewTagName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddNewTag())}
                            className="min-w-0 flex-1"
                          />
                          <Button type="button" variant="secondary" size="icon" onClick={handleAddNewTag} disabled={!newTagName.trim()} aria-label="Add tag">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex max-h-32 flex-wrap gap-2 overflow-y-auto rounded-lg border bg-muted/20 p-3">
                          {tags.map(tag => (
                            <label
                              key={tag.id}
                              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                                selectedTags.includes(tag.id)
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'bg-background hover:bg-muted'
                              }`}
                            >
                              <Checkbox
                                checked={selectedTags.includes(tag.id)}
                                onCheckedChange={() => toggleTag(tag.id)}
                                className="sr-only"
                              />
                              {tag.name}
                            </label>
                          ))}
                          {tags.length === 0 && (
                            <span className="text-xs text-muted-foreground">No tags yet. Create one above.</span>
                          )}
                        </div>
                      </div>
                    </section>

                    <section aria-labelledby="cover-image-heading" className="space-y-3 rounded-xl border bg-background p-4 shadow-sm">
                      <div className="flex items-center gap-2">
                        <ImageIcon className="h-4 w-4 text-nuclear" />
                        <div>
                          <h4 id="cover-image-heading" className="text-sm font-medium">Cover image</h4>
                          <p className="text-xs text-muted-foreground">Landscape works best at 16:9.</p>
                        </div>
                      </div>
                      <ImageCropUpload
                        bucketName="blog-media"
                        label="Featured Image"
                        currentImageUrl={featuredImage || undefined}
                        onImageUpdate={(url) => setFeaturedImage(url)}
                        aspectRatio={16 / 9}
                      />
                    </section>

                    {editingPost && (
                      <section aria-label="Post statistics" className="space-y-3 rounded-xl border bg-background p-4 text-sm shadow-sm">
                        <h4 className="font-medium">Post activity</h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-lg bg-muted/40 p-3">
                            <span className="block text-xs text-muted-foreground">Views</span>
                            <strong className="text-lg">{editingPost.views}</strong>
                          </div>
                          <div className="rounded-lg bg-muted/40 p-3">
                            <span className="block text-xs text-muted-foreground">Likes</span>
                            <strong className="text-lg">{editingPost.likes_count}</strong>
                          </div>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          Published: {editingPost.published_at ? new Date(editingPost.published_at).toLocaleString() : 'Not published yet'}
                        </p>
                      </section>
                    )}
                  </aside>
                </div>
              </div>

              <div className="flex shrink-0 flex-col-reverse gap-3 border-t bg-background px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="hidden text-xs text-muted-foreground md:block">
                  Your post is saved only when you select {editingPost ? 'Save changes' : 'Create post'}.
                </p>
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="sm:min-w-36">
                    <Save className="mr-2 h-4 w-4" />
                    {editingPost ? 'Save Changes' : 'Create Post'}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
