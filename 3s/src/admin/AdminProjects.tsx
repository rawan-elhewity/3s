import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Building,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Upload,
  X,
  Image as ImageIcon,
  Move,
  Star,
  Info,
  Settings
} from "lucide-react";
import { toast } from "sonner";
import { adminAPI } from "@/lib/api";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [activeTab, setActiveTab] = useState("basic");
  const [draggedImageIndex, setDraggedImageIndex] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    // معلومات أساسية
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
    
    // معلومات مفصلة
    startDate: "",
    endDate: "",
    rating: "5.0",
    team: "",
    features: "",
    achievements: "",
    challenges: "",
    solutions: "",
    
    // إدارة الصور
    images: [],
    mainImage: "",
    imageAlts: {},
    imageCaptions: {}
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

  // تتبع التغييرات غير المحفوظة
  useEffect(() => {
    if (editingProject || isAddDialogOpen) {
      setHasUnsavedChanges(true);
    }
  }, [formData]);

  // إعادة تعيين حالة التغييرات عند فتح النافذة
  useEffect(() => {
    if (isAddDialogOpen) {
      setHasUnsavedChanges(false);
    }
  }, [isAddDialogOpen]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getProjects();
      if (response.status === 'success') {
        // Handle both direct array and wrapped object response
        const projectsData = response.data?.projects || response.data || [];
        
        // Add missing properties for display
        const formattedProjects = projectsData.map(project => ({
          ...project,
          status: project.status || 'مكتمل',
          features: project.features || [],
          achievements: project.achievements || [],
          visible: project.visible !== undefined ? project.visible : true // Default to visible
        }));
        
        setProjects(formattedProjects);
        console.log('Loaded projects:', formattedProjects);
      } else {
        console.error('Failed to load projects:', response.message);
        setProjects([]);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
      // Fallback to empty array on error
      setProjects([]);
    } finally {
      setLoading(false);
    }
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
    setIsSaving(true);

    const projectData = {
      ...formData,
      value: formData.value ? parseInt(formData.value) : 0,
      area: formData.area ? parseInt(formData.area) : 0,
      floors: formData.floors ? parseInt(formData.floors) : 0,
      rating: formData.rating ? parseFloat(formData.rating) : 5.0,
      
      // تحويل النصوص إلى مصفوفات
      team: formData.team.split('\n').filter(t => t.trim()),
      features: formData.features.split('\n').filter(f => f.trim()),
      achievements: formData.achievements.split('\n').filter(a => a.trim()),
      challenges: formData.challenges.split('\n').filter(c => c.trim()),
      solutions: formData.solutions.split('\n').filter(s => s.trim()),
      
      // معالجة الصور
      images: formData.images.map(img => img.url),
      mainImage: formData.mainImage,
      imageAlts: formData.imageAlts,
      imageCaptions: formData.imageCaptions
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
      await loadProjects();
      setHasUnsavedChanges(false);
      toast.success(editingProject ? 'تم تحديث المشروع بنجاح' : 'تم إضافة المشروع بنجاح');
    } catch (error) {
      console.error('Error saving project:', error);
      toast.error('حدث خطأ أثناء حفظ المشروع');
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      // معلومات أساسية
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
      
      // معلومات مفصلة
      startDate: "",
      endDate: "",
      rating: "5.0",
      team: "",
      features: "",
      achievements: "",
      challenges: "",
      solutions: "",
      
      // إدارة الصور
      images: [],
      mainImage: "",
      imageAlts: {},
      imageCaptions: {}
    });
    setActiveTab("basic");
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      // معلومات أساسية
      title: project.title || "",
      description: project.description || "",
      category: project.category || "",
      client: project.client || "",
      location: project.location || "",
      duration: project.duration || "",
      value: project.value?.toString() || "",
      area: project.area?.toString() || "",
      floors: project.floors?.toString() || "",
      status: project.status || "مكتمل",
      
      // معلومات مفصلة
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      rating: project.rating?.toString() || "5.0",
      team: project.team ? project.team.join('\n') : "",
      features: project.features ? project.features.join('\n') : "",
      achievements: project.achievements ? project.achievements.join('\n') : "",
      challenges: project.challenges ? project.challenges.join('\n') : "",
      solutions: project.solutions ? project.solutions.join('\n') : "",
      
      // إدارة الصور
      images: project.images ? project.images.map((img, index) => ({
        id: index,
        url: img,
        name: `صورة ${index + 1}`
      })) : [],
      mainImage: project.mainImage || "",
      imageAlts: project.imageAlts || {},
      imageCaptions: project.imageCaptions || {}
    });
    setActiveTab("basic");
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (projectId) => {
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
      try {
        await adminAPI.deleteProject(projectId);
        await loadProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  const handleToggleVisibility = async (projectId) => {
    try {
      const response = await adminAPI.toggleProjectVisibility(projectId);
      if (response.status === 'success') {
        await loadProjects();
        toast.success(response.message || 'تم تحديث حالة الرؤية بنجاح');
      } else {
        toast.error(response.message || 'فشل في تحديث حالة الرؤية');
      }
    } catch (error) {
      console.error('Error toggling visibility:', error);
      toast.error('حدث خطأ أثناء تحديث حالة الرؤية');
    }
  };

  // دوال إدارة الصور
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = {
          id: Date.now() + Math.random(),
          url: e.target.result,
          file: file,
          name: file.name
        };
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, newImage]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleImageDelete = (imageId) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== imageId),
      mainImage: prev.mainImage === imageId ? "" : prev.mainImage
    }));
  };

  const handleSetMainImage = (imageId) => {
    setFormData(prev => ({
      ...prev,
      mainImage: imageId
    }));
  };

  const handleImageReorder = (dragIndex, hoverIndex) => {
    const draggedImage = formData.images[dragIndex];
    const newImages = [...formData.images];
    newImages.splice(dragIndex, 1);
    newImages.splice(hoverIndex, 0, draggedImage);
    
    setFormData(prev => ({
      ...prev,
      images: newImages
    }));
  };

  const handleImageCaptionChange = (imageId, caption) => {
    setFormData(prev => ({
      ...prev,
      imageCaptions: {
        ...prev.imageCaptions,
        [imageId]: caption
      }
    }));
  };

  const handleImageAltChange = (imageId, alt) => {
    setFormData(prev => ({
      ...prev,
      imageAlts: {
        ...prev.imageAlts,
        [imageId]: alt
      }
    }));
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
          <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col p-0">
            <DialogHeader className="flex-shrink-0 p-6 pb-4 border-b">
              <DialogTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                {editingProject ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
              </DialogTitle>
            </DialogHeader>

            <div className="flex-1 flex flex-col min-h-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                <TabsList className="grid w-full grid-cols-3 flex-shrink-0 mx-6 mt-4">
                  <TabsTrigger value="basic" className="flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    المعلومات الأساسية
                  </TabsTrigger>
                  <TabsTrigger value="detailed" className="flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    المعلومات المفصلة
                  </TabsTrigger>
                  <TabsTrigger value="images" className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    إدارة الصور
                  </TabsTrigger>
                </TabsList>

                <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                  <div 
                    className="flex-1 overflow-y-auto px-6 py-4" 
                    style={{ 
                      maxHeight: 'calc(90vh - 200px)',
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#cbd5e1 #f1f5f9'
                    }}
                  >
                  
                  {/* التبويب الأول: المعلومات الأساسية */}
                  <TabsContent value="basic" className="space-y-6 mt-0">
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
                    </TabsContent>

                    {/* التبويب الثاني: المعلومات المفصلة */}
                    <TabsContent value="detailed" className="space-y-6 mt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="startDate">تاريخ البداية</Label>
                          <Input
                            id="startDate"
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="endDate">تاريخ الانتهاء</Label>
                          <Input
                            id="endDate"
                            type="date"
                            value={formData.endDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="rating">التقييم (من 1 إلى 5)</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            id="rating"
                            type="number"
                            min="1"
                            max="5"
                            step="0.1"
                            value={formData.rating}
                            onChange={(e) => setFormData(prev => ({ ...prev, rating: e.target.value }))}
                            className="w-24"
                          />
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-5 h-5 ${
                                  star <= parseFloat(formData.rating || "0")
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="team">فريق العمل (كل عضو في سطر منفصل)</Label>
                        <Textarea
                          id="team"
                          value={formData.team}
                          onChange={(e) => setFormData(prev => ({ ...prev, team: e.target.value }))}
                          placeholder="م. أحمد السعيد&#10;م. فاطمة النوري&#10;م. خالد المطيري"
                          rows={4}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="features">الخدمات المقدمة (كل خدمة في سطر منفصل)</Label>
                          <Textarea
                            id="features"
                            value={formData.features}
                            onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
                            placeholder="تقييم شامل للهيكل الإنشائي&#10;فحص أنظمة السلامة والإطفاء&#10;تقييم المخاطر البيئية"
                            rows={5}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="achievements">الإنجازات (كل إنجاز في سطر منفصل)</Label>
                          <Textarea
                            id="achievements"
                            value={formData.achievements}
                            onChange={(e) => setFormData(prev => ({ ...prev, achievements: e.target.value }))}
                            placeholder="تحسين معايير السلامة بنسبة 95%&#10;تقليل المخاطر المحتملة بنسبة 80%&#10;حصول على شهادة السلامة الدولية"
                            rows={5}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="challenges">التحديات (كل تحدي في سطر منفصل)</Label>
                          <Textarea
                            id="challenges"
                            value={formData.challenges}
                            onChange={(e) => setFormData(prev => ({ ...prev, challenges: e.target.value }))}
                            placeholder="تعقيد الهيكل المعماري الكبير&#10;تنسيق مع عدد كبير من المستأجرين&#10;تطبيق معايير السلامة أثناء التشغيل"
                            rows={4}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="solutions">الحلول (كل حل في سطر منفصل)</Label>
                          <Textarea
                            id="solutions"
                            value={formData.solutions}
                            onChange={(e) => setFormData(prev => ({ ...prev, solutions: e.target.value }))}
                            placeholder="تطوير نظام تقييم متدرج&#10;برنامج تدريبي شامل للمستأجرين&#10;خطة طوارئ مخصصة للمجمع"
                            rows={4}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    {/* التبويب الثالث: إدارة الصور */}
                    <TabsContent value="images" className="space-y-6 mt-0">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label className="text-lg font-semibold">معرض صور المشروع</Label>
                          <div className="flex items-center gap-2">
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                              id="image-upload"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => document.getElementById('image-upload')?.click()}
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              رفع صور
                            </Button>
                          </div>
                        </div>

                        {formData.images.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {formData.images.map((image, index) => (
                              <div key={image.id} className="relative group border rounded-lg overflow-hidden">
                                <img
                                  src={image.url}
                                  alt={image.name}
                                  className="w-full h-48 object-cover"
                                />
                                
                                {/* أزرار التحكم */}
                                <div className="absolute top-2 right-2 flex gap-1">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant={formData.mainImage === image.id ? "default" : "secondary"}
                                    onClick={() => handleSetMainImage(image.id)}
                                    className="h-8 w-8 p-0"
                                    title="تعيين كصورة رئيسية"
                                  >
                                    <Star className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => handleImageDelete(image.id)}
                                    className="h-8 w-8 p-0"
                                    title="حذف الصورة"
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </div>

                                {/* معلومات الصورة */}
                                <div className="p-3 space-y-2">
                                  <Input
                                    placeholder="تسمية توضيحية للصورة"
                                    value={formData.imageCaptions[image.id] || ""}
                                    onChange={(e) => handleImageCaptionChange(image.id, e.target.value)}
                                    className="text-sm"
                                  />
                                  <Input
                                    placeholder="النص البديل (Alt text)"
                                    value={formData.imageAlts[image.id] || ""}
                                    onChange={(e) => handleImageAltChange(image.id, e.target.value)}
                                    className="text-sm"
                                  />
                                </div>

                                {/* مؤشر الصورة الرئيسية */}
                                {formData.mainImage === image.id && (
                                  <div className="absolute bottom-2 left-2">
                                    <Badge variant="default" className="text-xs">
                                      صورة رئيسية
                                    </Badge>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                            <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">لم يتم رفع أي صور بعد</p>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => document.getElementById('image-upload')?.click()}
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              رفع صور المشروع
                            </Button>
                          </div>
                        )}
                      </div>
                    </TabsContent>
                    </div>

                  {/* أزرار الحفظ والإلغاء - ثابتة في الأسفل */}
                  <div className="flex-shrink-0 px-6 py-4 border-t border-gray-200 bg-white shadow-lg">
                    <div className="flex justify-between items-center">
                      <div className="text-sm">
                        {hasUnsavedChanges ? (
                          <div className="flex items-center gap-2 text-orange-600 font-medium">
                            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                            <span>⚠️ يوجد تغييرات غير محفوظة</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-green-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>✅ جميع التغييرات محفوظة</span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => {
                            if (hasUnsavedChanges) {
                              if (confirm('يوجد تغييرات غير محفوظة. هل أنت متأكد من الإغلاق؟')) {
                                setIsAddDialogOpen(false);
                                setHasUnsavedChanges(false);
                              }
                            } else {
                              setIsAddDialogOpen(false);
                            }
                          }}
                          className="min-w-[100px] hover:bg-gray-100"
                        >
                          إلغاء
                        </Button>
                        <Button 
                          type="submit" 
                          className="min-w-[140px] bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                          disabled={isSaving}
                        >
                          <div className="flex items-center gap-2">
                            {isSaving ? (
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              '💾'
                            )}
                            <span>
                              {isSaving 
                                ? 'جاري الحفظ...' 
                                : editingProject 
                                  ? 'تحديث المشروع' 
                                  : 'حفظ المشروع'
                              }
                            </span>
                          </div>
                        </Button>
                      </div>
                    </div>
                  </div>
                  </form>
                </Tabs>
              </div>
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
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">جاري تحميل المشاريع...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{project.category}</Badge>
                <div className="flex gap-2">
                  <Badge variant={project.visible ? 'default' : 'destructive'} className="text-xs">
                    {project.visible ? 'ظاهر' : 'مخفي'}
                  </Badge>
                  <Badge variant={project.status === 'مكتمل' ? 'default' : 'secondary'}>
                    {project.status}
                  </Badge>
                </div>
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
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleToggleVisibility(project.id)}
                  className={project.visible ? "text-green-600 hover:text-green-700" : "text-gray-400 hover:text-gray-600"}
                  title={project.visible ? "إخفاء من الموقع" : "إظهار في الموقع"}
                >
                  {project.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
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
      )}

      {!loading && filteredProjects.length === 0 && (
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