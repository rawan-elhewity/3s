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
  Search,
  Filter,
  Calendar,
  User,
  FileText
} from "lucide-react";
import { adminAPI } from "@/lib/api";

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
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

  const loadPosts = () => {
    // في التطبيق الحقيقي، هذا سيأتي من API
    const blogPosts = [
      {
        id: 1,
        title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
        excerpt: "تعرف على أحدث معايير السلامة الهندسية...",
        category: "السلامة الهندسية",
        author: "م. أحمد السعيد",
        date: "2024-01-15",
        status: "منشور",
        views: 245
      },
      {
        id: 2,
        title: "دليل شامل لتقييم المخاطر في المباني التجارية",
        excerpt: "خطوات عملية لتحديد وتقييم المخاطر...",
        category: "تقييم المخاطر",
        author: "م. فاطمة النوري",
        date: "2024-01-10",
        status: "منشور",
        views: 189
      }
    ];
    setPosts(blogPosts);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "جميع" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()),
      date: new Date().toISOString().split('T')[0],
      status: "مسودة"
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
      loadPosts();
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
        loadPosts();
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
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
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            المقالات ({filteredPosts.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right p-4 font-medium text-gray-900">العنوان</th>
                  <th className="text-right p-4 font-medium text-gray-900">التصنيف</th>
                  <th className="text-right p-4 font-medium text-gray-900">الكاتب</th>
                  <th className="text-right p-4 font-medium text-gray-900">التاريخ</th>
                  <th className="text-right p-4 font-medium text-gray-900">الحالة</th>
                  <th className="text-right p-4 font-medium text-gray-900">المشاهدات</th>
                  <th className="text-right p-4 font-medium text-gray-900">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="max-w-xs truncate font-medium text-gray-900">
                        {post.title}
                      </div>
                      <div className="max-w-xs truncate text-sm text-gray-500">
                        {post.excerpt}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary">{post.category}</Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-900">{post.author}</td>
                    <td className="p-4 text-sm text-gray-900">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.date)}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={post.status === 'منشور' ? 'default' : 'secondary'}>
                        {post.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-900">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(post.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPosts.length === 0 && (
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