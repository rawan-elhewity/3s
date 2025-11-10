import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Filter,
  Calendar,
  User,
  FileText
} from "lucide-react";
import { adminAPI } from "@/lib/api";
import { toast } from "sonner";

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    author: "",
    tags: "",
    image: ""
  });

  const categories = [
    "جميع",
    "السلامة الهندسية",
    "تقييم المخاطر",
    "التقنيات الحديثة",
    "السلامة الطبية",
    "التدريب والتطوير",
    "البيئة والاستدامة"
  ];

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getBlogPosts();
      console.log('API Response:', response); // للتأكد من الاستجابة
      
      if (response.status === 'success') {
        // Handle both direct array and wrapped object response
        const postsData = response.data?.posts || response.data || [];
        
        // Add missing properties for display
        const formattedPosts = postsData.map(post => ({
          ...post,
          status: post.status || 'منشور',
          views: post.views || Math.floor(Math.random() * 300) + 50, // Random views if not available
          readTime: post.readTime || '5 دقائق',
          visible: post.visible !== undefined ? post.visible : true // Default to visible
        }));
        
        setPosts(formattedPosts);
        console.log('Loaded posts:', formattedPosts); // للتأكد من تحميل البيانات
      } else {
        console.error('Failed to load posts:', response.message);
        setPosts([]);
      }
    } catch (error) {
      console.error('Error loading posts:', error);
      // Fallback to empty array on error
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "جميع" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // دالة لإنشاء slug من العنوان
  const createSlug = (title) => {
    // استخدام ID بدلاً من النص العربي لتجنب مشاكل URL encoding
    const timestamp = Date.now();
    const shortTitle = title.substring(0, 20).replace(/\s+/g, '-');
    return `${timestamp}-${shortTitle}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      ...formData,
      slug: editingPost ? editingPost.slug : createSlug(formData.title),
      tags: formData.tags.split(',').map(tag => tag.trim()),
      date: new Date().toISOString().split('T')[0],
      status: "مسودة",
      // إضافة محتوى افتراضي إذا لم يكن موجوداً
      content: formData.content || `
        <div class="article-content">
          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">المحتوى</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">${formData.excerpt}</p>
          
          <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
            <p class="text-foreground font-medium">📝 <strong>ملاحظة:</strong> هذه المقالة تم إنشاؤها حديثاً.</p>
          </div>
          
          <p class="text-muted-foreground leading-relaxed mb-6">يمكنك تحرير هذا المحتوى من لوحة التحكم لإضافة المزيد من التفاصيل والمعلومات.</p>
        </div>
      `
    };

    try {
      if (editingPost) {
        // تحديث المقالة
        await adminAPI.updateBlogPost(editingPost.id, postData);
      } else {
        // إضافة مقالة جديدة
        await adminAPI.createBlogPost(postData);
      }

      setIsAddDialogOpen(false);
      setEditingPost(null);
      resetForm();
      await loadPosts(); // انتظار تحديث القائمة
    } catch (error) {
      console.error('Error saving post:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      author: "",
      tags: "",
      image: ""
    });
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content || "",
      category: post.category,
      author: post.author,
      tags: post.tags ? post.tags.join(', ') : "",
      image: post.image || ""
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (postId) => {
    if (confirm('هل أنت متأكد من حذف هذه المقالة؟')) {
      try {
        await adminAPI.deleteBlogPost(postId);
        await loadPosts(); // انتظار تحديث القائمة
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const handleToggleVisibility = async (postId) => {
    try {
      const response = await adminAPI.toggleBlogPostVisibility(postId);
      if (response.status === 'success') {
        await loadPosts(); // تحديث القائمة
        toast.success(response.message || 'تم تحديث حالة الرؤية بنجاح');
      } else {
        toast.error(response.message || 'فشل في تحديث حالة الرؤية');
      }
    } catch (error) {
      console.error('Error toggling visibility:', error);
      toast.error('حدث خطأ أثناء تحديث حالة الرؤية');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      month: 'numeric',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المدونة</h1>
          <p className="text-gray-600">إدارة مقالات المدونة وإضافة محتوى جديد</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { resetForm(); setEditingPost(null); }}>
              <Plus className="w-4 h-4 mr-2" />
              مقالة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPost ? 'تعديل المقالة' : 'إضافة مقالة جديدة'}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان المقالة *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="أدخل عنوان المقالة"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">التصنيف *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر التصنيف" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.filter(cat => cat !== "جميع").map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">الملخص *</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="أدخل ملخصاً قصيراً للمقالة"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">محتوى المقالة *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="أدخل محتوى المقالة الكامل"
                  rows={10}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="author">الكاتب *</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="اسم الكاتب"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">رابط الصورة</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">الوسوم (مفصولة بفواصل)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="سلامة, إنشاءات, تقنيات"
                />
              </div>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit">
                  {editingPost ? 'تحديث المقالة' : 'حفظ المقالة'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث في المقالات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Posts Table */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            المقالات ({filteredPosts.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="w-full overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right p-3 font-medium text-gray-900">العنوان</th>
                  <th className="text-right p-3 font-medium text-gray-900 hidden sm:table-cell">التصنيف</th>
                  <th className="text-right p-3 font-medium text-gray-900 hidden md:table-cell">الكاتب</th>
                  <th className="text-right p-3 font-medium text-gray-900 hidden lg:table-cell">التاريخ</th>
                  <th className="text-right p-3 font-medium text-gray-900">الرؤية</th>
                  <th className="text-right p-3 font-medium text-gray-900 hidden sm:table-cell">المشاهدات</th>
                  <th className="text-right p-3 font-medium text-gray-900">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="p-3">
                      <div className="truncate font-medium text-gray-900 text-sm">
                        {post.title}
                      </div>
                      <div className="truncate text-xs text-gray-500 mt-1">
                        {post.excerpt}
                      </div>
                    </td>
                    <td className="p-3 hidden sm:table-cell">
                      <Badge variant="secondary" className="text-xs truncate">
                        {post.category.length > 10 ? post.category.substring(0, 10) + '...' : post.category}
                      </Badge>
                    </td>
                    <td className="p-3 text-sm text-gray-900 truncate hidden md:table-cell">{post.author}</td>
                    <td className="p-3 text-xs text-gray-900 hidden lg:table-cell">
                      {formatDate(post.date)}
                    </td>
                    <td className="p-3">
                      <Badge variant={post.visible ? 'default' : 'destructive'} className="text-xs font-medium">
                        {post.visible ? '✓ ظاهرة' : '✗ مخفية'}
                      </Badge>
                    </td>
                    <td className="p-3 text-xs text-gray-900 text-center hidden sm:table-cell">
                      {post.views}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2 justify-center">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(post)} className="h-8 w-8 p-0">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleToggleVisibility(post.id)}
                          className={`h-8 w-8 p-0 ${post.visible ? "text-green-600 hover:text-green-700" : "text-gray-400 hover:text-gray-600"}`}
                          title={post.visible ? "إخفاء من الموقع" : "إظهار في الموقع"}
                        >
                          {post.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(post.id)}
                          className="text-red-600 hover:text-red-700 h-8 w-8 p-0"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-500">جاري تحميل المقالات...</p>
            </div>
          )}

          {!loading && filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مقالات</h3>
              <p className="text-gray-500">لم يتم العثور على مقالات تطابق معايير البحث</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminBlog;