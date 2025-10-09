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
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Building,
  MapPin,
  Calendar,
  DollarSign,
  Users
} from "lucide-react";
import { adminAPI } from "@/lib/api";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    client: "",
    location: "",
    duration: "",
    value: "",
    area: "",
    floors: "",
    status: "مكتمل",
    features: "",
    achievements: "",
    image: ""
  });

  const categories = [
    "جميع",
    "مباني تجارية",
    "مباني إدارية",
    "مباني صحية",
    "مباني صناعية",
    "مباني تعليمية",
    "مباني فندقية"
  ];

  const statuses = [
    "مكتمل",
    "قيد التنفيذ",
    "مخطط له",
    "ملغي"
  ];

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    // في التطبيق الحقيقي، هذا سيأتي من API
    const projectsData = [
      {
        id: "1",
        title: "مجمع الرياض التجاري الكبير",
        category: "مباني تجارية",
        description: "تقييم شامل للسلامة الهندسية لمجمع تجاري كبير",
        client: "شركة البناء المتطور",
        location: "الرياض، المملكة العربية السعودية",
        duration: "8 أشهر",
        value: "2500000",
        area: "50000",
        floors: "5",
        status: "مكتمل",
        features: ["تقييم شامل للهيكل", "فحص أنظمة السلامة", "تقييم المخاطر"],
        achievements: ["تحسين معايير السلامة بنسبة 95%", "تقليل المخاطر بنسبة 80%"],
        date: "2024-01-15"
      },
      {
        id: "2",
        title: "برج الأعمال المتطور",
        category: "مباني إدارية",
        description: "استشارات هندسية متقدمة لبرج أعمال حديث",
        client: "مجموعة الاستثمار الخليجي",
        location: "جدة، المملكة العربية السعودية",
        duration: "12 شهر",
        value: "4200000",
        area: "75000",
        floors: "25",
        status: "مكتمل",
        features: ["تصميم أنظمة السلامة", "استشارات الأمان السيبراني"],
        achievements: ["تطبيق أحدث معايير السلامة", "تدريب أكثر من 200 موظف"],
        date: "2024-01-10"
      }
    ];
    setProjects(projectsData);
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "جميع" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const projectData = {
      ...formData,
      value: parseInt(formData.value),
      area: parseInt(formData.area),
      floors: parseInt(formData.floors),
      features: formData.features.split('\n').filter(f => f.trim()),
      achievements: formData.achievements.split('\n').filter(a => a.trim())
    };

    try {
      if (editingProject) {
        await adminAPI.updateProject(editingProject.id, projectData);
      } else {
        await adminAPI.createProject(projectData);
      }

      setIsAddDialogOpen(false);
      setEditingProject(null);
      resetForm();
      loadProjects();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      client: "",
      location: "",
      duration: "",
      value: "",
      area: "",
      floors: "",
      status: "مكتمل",
      features: "",
      achievements: "",
      image: ""
    });
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      client: project.client,
      location: project.location,
      duration: project.duration,
      value: project.value.toString(),
      area: project.area.toString(),
      floors: project.floors.toString(),
      status: project.status,
      features: project.features ? project.features.join('\n') : "",
      achievements: project.achievements ? project.achievements.join('\n') : "",
      image: project.image || ""
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (projectId) => {
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
      try {
        await adminAPI.deleteProject(projectId);
        loadProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0
    }).format(amount);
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
          <h1 className="text-2xl font-bold text-gray-900">إدارة المشاريع</h1>
          <p className="text-gray-600">إضافة وتحديث المشاريع المنجزة</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { resetForm(); setEditingProject(null); }}>
              <Plus className="w-4 h-4 mr-2" />
              مشروع جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProject ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">اسم المشروع *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="أدخل اسم المشروع"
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
                <Label htmlFor="description">وصف المشروع *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="وصف مختصر للمشروع"
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client">العميل *</Label>
                  <Input
                    id="client"
                    value={formData.client}
                    onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
                    placeholder="اسم العميل أو الشركة"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">الموقع *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="الموقع الجغرافي"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">المدة الزمنية</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="مثال: 8 أشهر"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="value">قيمة المشروع (ريال)</Label>
                  <Input
                    id="value"
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">حالة المشروع</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="area">المساحة (م²)</Label>
                  <Input
                    id="area"
                    type="number"
                    value={formData.area}
                    onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="floors">عدد الطوابق</Label>
                  <Input
                    id="floors"
                    type="number"
                    value={formData.floors}
                    onChange={(e) => setFormData(prev => ({ ...prev, floors: e.target.value }))}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="features">المميزات (كل ميزة في سطر منفصل)</Label>
                  <Textarea
                    id="features"
                    value={formData.features}
                    onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
                    placeholder="ميزة 1&#10;ميزة 2&#10;ميزة 3"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="achievements">الإنجازات (كل إنجاز في سطر منفصل)</Label>
                  <Textarea
                    id="achievements"
                    value={formData.achievements}
                    onChange={(e) => setFormData(prev => ({ ...prev, achievements: e.target.value }))}
                    placeholder="إنجاز 1&#10;إنجاز 2&#10;إنجاز 3"
                    rows={4}
                  />
                </div>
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

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit">
                  {editingProject ? 'تحديث المشروع' : 'حفظ المشروع'}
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
                  placeholder="البحث في المشاريع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <Building className="w-4 h-4 mr-2" />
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{project.category}</Badge>
                <Badge variant={project.status === 'مكتمل' ? 'default' : 'secondary'}>
                  {project.status}
                </Badge>
              </div>
              <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{project.client}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{project.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{project.duration}</span>
                </div>
                {project.value && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 font-medium">{formatCurrency(project.value)}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-4">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEdit(project)}>
                  <Edit className="w-4 h-4 mr-1" />
                  تعديل
                </Button>
                <Button size="sm" variant="outline" onClick={() => {}}>
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDelete(project.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مشاريع</h3>
            <p className="text-gray-500">لم يتم العثور على مشاريع تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            إحصائيات المشاريع
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{projects.length}</div>
              <div className="text-sm text-blue-600">إجمالي المشاريع</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {projects.filter(p => p.status === 'مكتمل').length}
              </div>
              <div className="text-sm text-green-600">مشاريع مكتملة</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {projects.filter(p => p.status === 'قيد التنفيذ').length}
              </div>
              <div className="text-sm text-orange-600">قيد التنفيذ</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {projects.reduce((sum, p) => sum + (p.value || 0), 0) > 0 ?
                  formatCurrency(projects.reduce((sum, p) => sum + (p.value || 0), 0) / projects.length) :
                  '0 ريال'
                }
              </div>
              <div className="text-sm text-purple-600">متوسط قيمة المشروع</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProjects;