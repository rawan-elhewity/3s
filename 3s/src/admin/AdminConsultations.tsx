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
  Users,
  Search,
  Eye,
  Phone,
  Mail,
  Calendar,
  Building,
  MapPin,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  Filter
} from "lucide-react";

const AdminConsultations = () => {
  const [consultations, setConsultations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("جميع");
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const statuses = [
    "جميع",
    "جديد",
    "قيد المراجعة",
    "مقبول",
    "مرفوض",
    "مكتمل"
  ];

  useEffect(() => {
    loadConsultations();
  }, []);

  const loadConsultations = () => {
    // بيانات تجريبية لطلبات الاستشارة
    const consultationsData = [
      {
        id: 1,
        name: "أحمد محمد السالم",
        email: "ahmed.salem@example.com",
        phone: "+966501234567",
        company: "شركة البناء المتطور",
        projectType: "مجمع تجاري",
        projectLocation: "الرياض",
        budget: "2,500,000",
        timeline: "8 أشهر",
        requirements: "نحتاج استشارة شاملة للسلامة في مجمع تجاري كبير يضم عدة محلات ومكاتب إدارية",
        preferredDate: "2024-02-15",
        status: "جديد",
        priority: "عالية",
        date: "2024-01-15T10:30:00Z",
        notes: ""
      },
      {
        id: 2,
        name: "فاطمة عبد الرحمن",
        email: "fatima.abdulrahman@example.com",
        phone: "+966507654321",
        company: "مؤسسة التطوير العقاري",
        projectType: "برج سكني",
        projectLocation: "جدة",
        budget: "15,000,000",
        timeline: "18 شهر",
        requirements: "استشارة لبرج سكني من 25 طابق مع التركيز على أنظمة السلامة والإخلاء",
        preferredDate: "2024-02-20",
        status: "قيد المراجعة",
        priority: "عالية",
        date: "2024-01-14T15:45:00Z",
        notes: "تم الاتصال بالعميل - يحتاج عرض تفصيلي"
      },
      {
        id: 3,
        name: "خالد المطيري",
        email: "khaled.almutairi@example.com",
        phone: "+966509876543",
        company: "شركة المقاولات المتقدمة",
        projectType: "مستشفى",
        projectLocation: "الدمام",
        budget: "50,000,000",
        timeline: "24 شهر",
        requirements: "استشارة شاملة لمستشفى جديد مع التركيز على معايير السلامة الطبية والطوارئ",
        preferredDate: "2024-03-01",
        status: "مقبول",
        priority: "عالية",
        date: "2024-01-13T09:20:00Z",
        notes: "تم قبول الطلب - سيتم تحديد موعد الاجتماع"
      },
      {
        id: 4,
        name: "سارة الزهراني",
        email: "sara.alzahrani@example.com",
        phone: "+966512345678",
        company: "جامعة الملك سعود",
        projectType: "مبنى تعليمي",
        projectLocation: "الرياض",
        budget: "8,000,000",
        timeline: "12 شهر",
        requirements: "تقييم سلامة المختبرات العلمية والقاعات الدراسية في مبنى جديد",
        preferredDate: "2024-02-10",
        status: "مكتمل",
        priority: "متوسطة",
        date: "2024-01-10T14:15:00Z",
        notes: "تم إنجاز المشروع بنجاح - تقرير مفصل مقدم"
      }
    ];
    setConsultations(consultationsData);
  };

  const filteredConsultations = consultations.filter(consultation => {
    const matchesSearch = consultation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.projectType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "جميع" || consultation.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const updateConsultationStatus = async (consultationId, newStatus) => {
    try {
      setConsultations(prev => prev.map(consultation =>
        consultation.id === consultationId ? { ...consultation, status: newStatus } : consultation
      ));
    } catch (error) {
      console.error('Error updating status:', error);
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'جديد': return 'bg-blue-100 text-blue-800';
      case 'قيد المراجعة': return 'bg-yellow-100 text-yellow-800';
      case 'مقبول': return 'bg-green-100 text-green-800';
      case 'مرفوض': return 'bg-red-100 text-red-800';
      case 'مكتمل': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'عالية': return 'bg-red-100 text-red-800';
      case 'متوسطة': return 'bg-yellow-100 text-yellow-800';
      case 'منخفضة': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">طلبات الاستشارة</h1>
          <p className="text-gray-600">مراجعة وإدارة طلبات الاستشارة من العملاء</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {filteredConsultations.length} طلب
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث في طلبات الاستشارة..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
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
        </CardContent>
      </Card>

      {/* Consultations List */}
      <div className="space-y-4">
        {filteredConsultations.map((consultation) => (
          <Card key={consultation.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{consultation.name}</h3>
                    <Badge className={getStatusColor(consultation.status)}>
                      {consultation.status}
                    </Badge>
                    <Badge className={getPriorityColor(consultation.priority)}>
                      {consultation.priority}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {consultation.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {consultation.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {consultation.company}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {consultation.projectLocation}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <span className="font-medium">نوع المشروع:</span> {consultation.projectType}
                    </div>
                    <div>
                      <span className="font-medium">الميزانية:</span> {formatCurrency(parseInt(consultation.budget.replace(/,/g, '')))}
                    </div>
                    <div>
                      <span className="font-medium">المدة:</span> {consultation.timeline}
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-gray-600 text-sm line-clamp-2">{consultation.requirements}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      التاريخ المفضل: {consultation.preferredDate}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatDate(consultation.date)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedConsultation(consultation);
                      setIsDetailsDialogOpen(true);
                    }}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    التفاصيل
                  </Button>

                  {consultation.status === 'جديد' && (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        onClick={() => updateConsultationStatus(consultation.id, 'مقبول')}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateConsultationStatus(consultation.id, 'مرفوض')}
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              {consultation.notes && (
                <div className="border-t pt-4">
                  <h5 className="font-medium text-gray-900 mb-2">ملاحظات:</h5>
                  <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">{consultation.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredConsultations.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد طلبات استشارة</h3>
            <p className="text-gray-500">لم يتم العثور على طلبات استشارة تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل طلب الاستشارة</DialogTitle>
          </DialogHeader>

          {selectedConsultation && (
            <div className="space-y-6">
              {/* Client Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">معلومات العميل</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{selectedConsultation.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>{selectedConsultation.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>{selectedConsultation.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-gray-400" />
                      <span>{selectedConsultation.company}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">معلومات المشروع</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <span className="font-medium">نوع المشروع:</span> {selectedConsultation.projectType}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{selectedConsultation.projectLocation}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span>{formatCurrency(parseInt(selectedConsultation.budget.replace(/,/g, '')))}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>المدة: {selectedConsultation.timeline}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">متطلبات المشروع</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{selectedConsultation.requirements}</p>
                </CardContent>
              </Card>

              {/* Status and Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">الحالة والإجراءات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="font-medium">الحالة:</span>
                      <Badge className={`ml-2 ${getStatusColor(selectedConsultation.status)}`}>
                        {selectedConsultation.status}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium">الأولوية:</span>
                      <Badge className={`ml-2 ${getPriorityColor(selectedConsultation.priority)}`}>
                        {selectedConsultation.priority}
                      </Badge>
                    </div>
                  </div>

                  {selectedConsultation.status === 'جديد' && (
                    <div className="flex gap-4">
                      <Button
                        onClick={() => {
                          updateConsultationStatus(selectedConsultation.id, 'مقبول');
                          setIsDetailsDialogOpen(false);
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        قبول الطلب
                      </Button>
                      <Button
                        onClick={() => {
                          updateConsultationStatus(selectedConsultation.id, 'مرفوض');
                          setIsDetailsDialogOpen(false);
                        }}
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        رفض الطلب
                      </Button>
                    </div>
                  )}

                  {selectedConsultation.notes && (
                    <div>
                      <Label>ملاحظات:</Label>
                      <Textarea
                        value={selectedConsultation.notes}
                        readOnly
                        className="mt-2"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            إحصائيات طلبات الاستشارة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{consultations.length}</div>
              <div className="text-sm text-blue-600">إجمالي الطلبات</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {consultations.filter(c => c.status === 'جديد').length}
              </div>
              <div className="text-sm text-red-600">طلبات جديدة</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {consultations.filter(c => c.status === 'قيد المراجعة').length}
              </div>
              <div className="text-sm text-yellow-600">قيد المراجعة</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {consultations.filter(c => c.status === 'مقبول').length}
              </div>
              <div className="text-sm text-green-600">مقبولة</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {consultations.filter(c => c.status === 'مكتمل').length}
              </div>
              <div className="text-sm text-purple-600">مكتملة</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminConsultations;