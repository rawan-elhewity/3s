import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Shield,
  Sparkles,
  GraduationCap,
  DollarSign,
  Users,
  Clock
} from "lucide-react";
import { adminAPI } from "@/lib/api";

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    longDescription: "",
    baseCost: [50000],
    features: "",
    icon: "Shield",
    color: "text-primary",
    bgGradient: "from-primary/10 to-primary-glow/5"
  });

  const serviceIcons = [
    { name: "Shield", icon: Shield, label: "الدرع" },
    { name: "Sparkles", icon: Sparkles, label: "البريق" },
    { name: "GraduationCap", icon: GraduationCap, label: "القبعة" }
  ];

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    // في التطبيق الحقيقي، هذا سيأتي من API
    const servicesData = [
      {
        id: "safety-assessment",
        title: "تقييم السلامة الهندسية",
        description: "تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية",
        baseCost: 50000,
        icon: "Shield",
        projects: 200,
        satisfaction: "98%",
        status: "نشط"
      },
      {
        id: "consulting",
        title: "الاستشارات الهندسية",
        description: "استشارات متخصصة في مجال السلامة الهندسية من فريق من الخبراء",
        baseCost: 75000,
        icon: "Sparkles",
        projects: 150,
        satisfaction: "96%",
        status: "نشط"
      },
      {
        id: "training",
        title: "التدريب والتطوير",
        description: "برامج تدريبية شاملة ومتطورة لتطوير قدرات فرق العمل",
        baseCost: 30000,
        icon: "GraduationCap",
        projects: 1000,
        satisfaction: "99%",
        status: "نشط"
      }
    ];
    setServices(servicesData);
  };

  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceData = {
      ...formData,
      baseCost: formData.baseCost[0],
      features: formData.features.split('\n').filter(f => f.trim()),
      stats: {
        projects: 0,
        satisfaction: "0%"
      },
      status: "نشط"
    };

    try {
      if (editingService) {
        await adminAPI.updateService(editingService.id, serviceData);
      } else {
        await adminAPI.createService(serviceData);
      }

      setIsAddDialogOpen(false);
      setEditingService(null);
      resetForm();
      loadServices();
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      longDescription: "",
      baseCost: [50000],
      features: "",
      icon: "Shield",
      color: "text-primary",
      bgGradient: "from-primary/10 to-primary-glow/5"
    });
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description,
      longDescription: service.longDescription || "",
      baseCost: [service.baseCost],
      features: service.features ? service.features.join('\n') : "",
      icon: service.icon,
      color: service.color || "text-primary",
      bgGradient: service.bgGradient || "from-primary/10 to-primary-glow/5"
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (serviceId) => {
    if (confirm('هل أنت متأكد من حذف هذه الخدمة؟')) {
      try {
        await adminAPI.deleteService(serviceId);
        loadServices();
      } catch (error) {
        console.error('Error deleting service:', error);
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

  const getIconComponent = (iconName) => {
    const iconObj = serviceIcons.find(icon => icon.name === iconName);
    return iconObj ? iconObj.icon : Shield;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الخدمات</h1>
          <p className="text-gray-600">تحديث تفاصيل الخدمات والأسعار</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { resetForm(); setEditingService(null); }}>
              <Plus className="w-4 h-4 mr-2" />
              خدمة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingService ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">اسم الخدمة *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="أدخل اسم الخدمة"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="icon">الأيقونة</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {serviceIcons.map((icon) => {
                      const IconComponent = icon.icon;
                      return (
                        <button
                          key={icon.name}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, icon: icon.name }))}
                          className={`p-3 border rounded-lg flex flex-col items-center gap-2 hover:bg-gray-50 ${
                            formData.icon === icon.name ? 'border-primary bg-primary/5' : 'border-gray-200'
                          }`}
                        >
                          <IconComponent className="w-6 h-6" />
                          <span className="text-xs">{icon.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">وصف مختصر *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="وصف مختصر للخدمة"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="longDescription">وصف مفصل</Label>
                <Textarea
                  id="longDescription"
                  value={formData.longDescription}
                  onChange={(e) => setFormData(prev => ({ ...prev, longDescription: e.target.value }))}
                  placeholder="وصف مفصل للخدمة"
                  rows={5}
                />
              </div>

              <div className="space-y-4">
                <Label>السعر الأساسي: {formatCurrency(formData.baseCost[0])}</Label>
                <Slider
                  value={formData.baseCost}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, baseCost: value }))}
                  max={200000}
                  min={10000}
                  step={5000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>10,000 ريال</span>
                  <span>200,000 ريال</span>
                </div>
              </div>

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

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit">
                  {editingService ? 'تحديث الخدمة' : 'حفظ الخدمة'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="البحث في الخدمات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => {
          const IconComponent = getIconComponent(service.icon);

          return (
            <Card key={service.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant={service.status === 'نشط' ? 'default' : 'secondary'}>
                    {service.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">السعر الأساسي:</span>
                    <span className="font-medium text-primary">{formatCurrency(service.baseCost)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">عدد المشاريع:</span>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{service.projects}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">رضا العملاء:</span>
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-green-600">{service.satisfaction}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEdit(service)}>
                    <Edit className="w-4 h-4 mr-1" />
                    تعديل
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => {}}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(service.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredServices.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد خدمات</h3>
            <p className="text-gray-500">لم يتم العثور على خدمات تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            إحصائيات الخدمات
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{services.length}</div>
              <div className="text-sm text-blue-600">إجمالي الخدمات</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {services.reduce((sum, service) => sum + service.projects, 0)}
              </div>
              <div className="text-sm text-green-600">إجمالي المشاريع</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(services.reduce((sum, service) => sum + parseInt(service.satisfaction), 0) / services.length)}%
              </div>
              <div className="text-sm text-purple-600">متوسط الرضا</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {formatCurrency(services.reduce((sum, service) => sum + service.baseCost, 0) / services.length)}
              </div>
              <div className="text-sm text-orange-600">متوسط السعر</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminServices;