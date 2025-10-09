import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  FileText,
  Search,
  Edit,
  Eye,
  Save,
  Globe,
  Home,
  Info,
  Phone,
  Briefcase,
  BookOpen,
  Filter
} from "lucide-react";

const AdminPages = () => {
  const [pages, setPages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPage, setSelectedPage] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedContent, setEditedContent] = useState({
    title: "",
    content: "",
    metaDescription: "",
    metaKeywords: "",
    status: "منشور"
  });

  const pageTypes = [
    { id: "home", name: "الصفحة الرئيسية", icon: Home, path: "/" },
    { id: "about", name: "عن الشركة", icon: Info, path: "/about" },
    { id: "services", name: "الخدمات", icon: Briefcase, path: "/services" },
    { id: "projects", name: "المشاريع", icon: Globe, path: "/projects" },
    { id: "blog", name: "المدونة", icon: BookOpen, path: "/blog" },
    { id: "contact", name: "تواصل معنا", icon: Phone, path: "/contact" }
  ];

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = () => {
    // بيانات تجريبية للصفحات الثابتة
    const pagesData = [
      {
        id: "home",
        title: "الصفحة الرئيسية",
        slug: "/",
        content: "نحن شركة 3S للسلامة الهندسية - رواد في مجال السلامة الهندسية في المملكة العربية السعودية...",
        metaDescription: "شركة 3S للسلامة الهندسية - نقدم خدمات التقييم والاستشارات الهندسية المتخصصة",
        metaKeywords: "سلامة هندسية, تقييم مخاطر, استشارات, المملكة العربية السعودية",
        status: "منشور",
        lastModified: "2024-01-15T10:30:00Z",
        author: "مدير الموقع",
        views: 1250
      },
      {
        id: "about",
        title: "عن الشركة",
        slug: "/about",
        content: "تأسست شركة 3S للسلامة الهندسية في عام 2009 برؤية واضحة...",
        metaDescription: "تعرف على شركة 3S للسلامة الهندسية - خبرة 15 عاماً في مجال السلامة الهندسية",
        metaKeywords: "عن الشركة, تاريخ, رؤية, قيم",
        status: "منشور",
        lastModified: "2024-01-10T15:45:00Z",
        author: "مدير المحتوى",
        views: 890
      },
      {
        id: "services",
        title: "الخدمات",
        slug: "/services",
        content: "نقدم مجموعة شاملة من الخدمات المتخصصة في مجال السلامة الهندسية...",
        metaDescription: "خدمات شركة 3S للسلامة الهندسية - تقييم, استشارات, تدريب",
        metaKeywords: "خدمات, تقييم سلامة, استشارات, تدريب",
        status: "منشور",
        lastModified: "2024-01-12T09:20:00Z",
        author: "مدير الخدمات",
        views: 675
      },
      {
        id: "contact",
        title: "تواصل معنا",
        slug: "/contact",
        content: "نحن هنا لمساعدتك. تواصل معنا للحصول على استشارة مجانية...",
        metaDescription: "تواصل مع شركة 3S للسلامة الهندسية - استشارة مجانية",
        metaKeywords: "تواصل, استفسار, استشارة, دعم",
        status: "منشور",
        lastModified: "2024-01-08T14:15:00Z",
        author: "مدير العلاقات",
        views: 432
      }
    ];
    setPages(pagesData);
  };

  const filteredPages = pages.filter(page =>
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (page) => {
    setSelectedPage(page);
    setEditedContent({
      title: page.title,
      content: page.content,
      metaDescription: page.metaDescription,
      metaKeywords: page.metaKeywords,
      status: page.status
    });
    setIsEditDialogOpen(true);
  };

  const handleSave = async () => {
    if (!selectedPage) return;

    try {
      // في التطبيق الحقيقي، هذا سيحدث قاعدة البيانات
      setPages(prev => prev.map(page =>
        page.id === selectedPage.id
          ? {
              ...page,
              ...editedContent,
              lastModified: new Date().toISOString()
            }
          : page
      ));

      setIsEditDialogOpen(false);
      setSelectedPage(null);
    } catch (error) {
      console.error('Error saving page:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'منشور': return 'bg-green-100 text-green-800';
      case 'مسودة': return 'bg-yellow-100 text-yellow-800';
      case 'معطل': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الصفحات الثابتة</h1>
          <p className="text-gray-600">تحرير وإدارة محتوى الصفحات الثابتة للموقع</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {filteredPages.length} صفحة
          </Badge>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="البحث في الصفحات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPages.map((page) => {
          const pageType = pageTypes.find(type => type.id === page.id);
          const IconComponent = pageType?.icon || FileText;

          return (
            <Card key={page.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <Badge className={getStatusColor(page.status)}>
                    {page.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{page.title}</CardTitle>
                <p className="text-sm text-gray-500">{page.slug}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="text-sm text-gray-600 line-clamp-3">
                  {page.content}
                </div>

                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>{page.views} مشاهدة</span>
                  </div>
                  <div>
                    آخر تحديث: {formatDate(page.lastModified)}
                  </div>
                  <div>
                    بواسطة: {page.author}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEdit(page)}>
                    <Edit className="w-4 h-4 mr-1" />
                    تحرير
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPages.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد صفحات</h3>
            <p className="text-gray-500">لم يتم العثور على صفحات تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تحرير الصفحة: {selectedPage?.title}</DialogTitle>
          </DialogHeader>

          {selectedPage && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان الصفحة *</Label>
                  <Input
                    id="title"
                    value={editedContent.title}
                    onChange={(e) => setEditedContent(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="أدخل عنوان الصفحة"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">حالة الصفحة</Label>
                  <Select
                    value={editedContent.status}
                    onValueChange={(value) => setEditedContent(prev => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="منشور">منشور</SelectItem>
                      <SelectItem value="مسودة">مسودة</SelectItem>
                      <SelectItem value="معطل">معطل</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">محتوى الصفحة *</Label>
                <Textarea
                  id="content"
                  value={editedContent.content}
                  onChange={(e) => setEditedContent(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="أدخل محتوى الصفحة"
                  rows={8}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaDescription">وصف SEO (Meta Description)</Label>
                <Textarea
                  id="metaDescription"
                  value={editedContent.metaDescription}
                  onChange={(e) => setEditedContent(prev => ({ ...prev, metaDescription: e.target.value }))}
                  placeholder="وصف مختصر للصفحة (150-160 حرف)"
                  rows={2}
                />
                <p className="text-xs text-gray-500">
                  {editedContent.metaDescription.length}/160 حرف
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaKeywords">كلمات مفتاحية SEO</Label>
                <Input
                  id="metaKeywords"
                  value={editedContent.metaKeywords}
                  onChange={(e) => setEditedContent(prev => ({ ...prev, metaKeywords: e.target.value }))}
                  placeholder="كلمات مفتاحية مفصولة بفواصل"
                />
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">معلومات الصفحة</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">المسار:</span> {selectedPage.slug}
                  </div>
                  <div>
                    <span className="font-medium">آخر تحديث:</span> {formatDate(selectedPage.lastModified)}
                  </div>
                  <div>
                    <span className="font-medium">المشاهدات:</span> {selectedPage.views}
                  </div>
                  <div>
                    <span className="font-medium">المحرر:</span> {selectedPage.author}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  حفظ التغييرات
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            إحصائيات الصفحات
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{pages.length}</div>
              <div className="text-sm text-blue-600">إجمالي الصفحات</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {pages.filter(p => p.status === 'منشور').length}
              </div>
              <div className="text-sm text-green-600">منشورة</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {pages.filter(p => p.status === 'مسودة').length}
              </div>
              <div className="text-sm text-yellow-600">مسودات</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {pages.reduce((sum, page) => sum + page.views, 0)}
              </div>
              <div className="text-sm text-purple-600">إجمالي المشاهدات</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPages;