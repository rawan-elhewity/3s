import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Search,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter,
  Video,
  MessageSquare,
  Building
} from "lucide-react";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("جميع");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const statuses = [
    "جميع",
    "مجدول",
    "مؤكد",
    "مكتمل",
    "ملغي",
    "لم يحضر"
  ];

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    // بيانات تجريبية للمواعيد
    const appointmentsData = [
      {
        id: 1,
        clientName: "أحمد محمد السالم",
        clientEmail: "ahmed.salem@example.com",
        clientPhone: "+966501234567",
        company: "شركة البناء المتطور",
        projectType: "مجمع تجاري",
        appointmentType: "استشارة مباشرة",
        date: "2024-01-20",
        time: "10:00",
        duration: "60",
        location: "مكتب الشركة - الرياض",
        status: "مؤكد",
        priority: "عالية",
        notes: "عميل مهتم بتقييم سلامة مجمع تجاري كبير",
        meetingLink: "",
        createdAt: "2024-01-15T10:30:00Z"
      },
      {
        id: 2,
        clientName: "فاطمة عبد الرحمن",
        clientEmail: "fatima.abdulrahman@example.com",
        clientPhone: "+966507654321",
        company: "مؤسسة التطوير العقاري",
        projectType: "برج سكني",
        appointmentType: "اجتماع عبر الإنترنت",
        date: "2024-01-22",
        time: "14:30",
        duration: "45",
        location: "عبر الإنترنت",
        status: "مجدول",
        priority: "متوسطة",
        notes: "مناقشة متطلبات برج سكني من 25 طابق",
        meetingLink: "https://meet.google.com/abc-defg-hij",
        createdAt: "2024-01-16T15:45:00Z"
      },
      {
        id: 3,
        clientName: "خالد المطيري",
        clientEmail: "khaled.almutairi@example.com",
        clientPhone: "+966509876543",
        company: "شركة المقاولات المتقدمة",
        projectType: "مستشفى",
        appointmentType: "زيارة ميدانية",
        date: "2024-01-18",
        time: "09:00",
        duration: "90",
        location: "موقع المستشفى - الدمام",
        status: "مكتمل",
        priority: "عالية",
        notes: "زيارة ميدانية لمستشفى قيد الإنشاء - تم تقييم السلامة الأولي",
        meetingLink: "",
        createdAt: "2024-01-10T09:20:00Z"
      },
      {
        id: 4,
        clientName: "سارة الزهراني",
        clientEmail: "sara.alzahrani@example.com",
        clientPhone: "+966512345678",
        company: "جامعة الملك سعود",
        projectType: "مبنى تعليمي",
        appointmentType: "استشارة هاتفية",
        date: "2024-01-25",
        time: "11:00",
        duration: "30",
        location: "هاتفي",
        status: "ملغي",
        priority: "منخفضة",
        notes: "تم إلغاء الموعد من قبل العميل - سيتم إعادة جدولة",
        meetingLink: "",
        createdAt: "2024-01-12T14:15:00Z"
      }
    ];
    setAppointments(appointmentsData);
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.projectType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "جميع" || appointment.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      setAppointments(prev => prev.map(appointment =>
        appointment.id === appointmentId ? { ...appointment, status: newStatus } : appointment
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
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString, timeString) => {
    const date = new Date(`${dateString}T${timeString}`);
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
      case 'مجدول': return 'bg-blue-100 text-blue-800';
      case 'مؤكد': return 'bg-green-100 text-green-800';
      case 'مكتمل': return 'bg-purple-100 text-purple-800';
      case 'ملغي': return 'bg-red-100 text-red-800';
      case 'لم يحضر': return 'bg-orange-100 text-orange-800';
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

  const getAppointmentTypeIcon = (type) => {
    switch (type) {
      case 'استشارة مباشرة': return <User className="w-4 h-4" />;
      case 'اجتماع عبر الإنترنت': return <Video className="w-4 h-4" />;
      case 'زيارة ميدانية': return <MapPin className="w-4 h-4" />;
      case 'استشارة هاتفية': return <Phone className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المواعيد</h1>
          <p className="text-gray-600">جدولة وإدارة مواعيد الاستشارات والاجتماعات</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {filteredAppointments.length} موعد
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
                  placeholder="البحث في المواعيد..."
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

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{appointment.clientName}</h3>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                    <Badge className={getPriorityColor(appointment.priority)}>
                      {appointment.priority}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {appointment.clientEmail}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {appointment.clientPhone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {appointment.company}
                    </div>
                    <div className="flex items-center gap-2">
                      {getAppointmentTypeIcon(appointment.appointmentType)}
                      {appointment.appointmentType}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <span className="font-medium">نوع المشروع:</span> {appointment.projectType}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDateTime(appointment.date, appointment.time)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{appointment.duration} دقيقة</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="font-medium text-sm text-gray-700">الموقع:</span>
                    <span className="mr-2">{appointment.location}</span>
                    {appointment.meetingLink && (
                      <a
                        href={appointment.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 mr-2"
                      >
                        (رابط الاجتماع)
                      </a>
                    )}
                  </div>

                  {appointment.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-700 text-sm">{appointment.notes}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedAppointment(appointment);
                      setIsDetailsDialogOpen(true);
                    }}
                  >
                    <AlertCircle className="w-4 h-4 mr-1" />
                    التفاصيل
                  </Button>

                  {appointment.status === 'مجدول' && (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        onClick={() => updateAppointmentStatus(appointment.id, 'مؤكد')}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateAppointmentStatus(appointment.id, 'ملغي')}
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  )}

                  {appointment.status === 'مؤكد' && (
                    <Button
                      size="sm"
                      onClick={() => updateAppointmentStatus(appointment.id, 'مكتمل')}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      تم
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مواعيد</h3>
            <p className="text-gray-500">لم يتم العثور على مواعيد تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الموعد</DialogTitle>
          </DialogHeader>

          {selectedAppointment && (
            <div className="space-y-6">
              {/* Client Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">معلومات العميل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{selectedAppointment.clientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>{selectedAppointment.clientEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{selectedAppointment.clientPhone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-gray-400" />
                    <span>{selectedAppointment.company}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Appointment Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">تفاصيل الموعد</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>نوع المشروع</Label>
                      <p className="text-gray-700">{selectedAppointment.projectType}</p>
                    </div>
                    <div>
                      <Label>نوع الموعد</Label>
                      <p className="text-gray-700 flex items-center gap-2">
                        {getAppointmentTypeIcon(selectedAppointment.appointmentType)}
                        {selectedAppointment.appointmentType}
                      </p>
                    </div>
                    <div>
                      <Label>التاريخ والوقت</Label>
                      <p className="text-gray-700">{formatDateTime(selectedAppointment.date, selectedAppointment.time)}</p>
                    </div>
                    <div>
                      <Label>المدة</Label>
                      <p className="text-gray-700">{selectedAppointment.duration} دقيقة</p>
                    </div>
                  </div>

                  <div>
                    <Label>الموقع</Label>
                    <p className="text-gray-700">{selectedAppointment.location}</p>
                    {selectedAppointment.meetingLink && (
                      <a
                        href={selectedAppointment.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 block mt-1"
                      >
                        رابط الاجتماع عبر الإنترنت
                      </a>
                    )}
                  </div>

                  <div>
                    <Label>الحالة</Label>
                    <Badge className={`${getStatusColor(selectedAppointment.status)} mt-1`}>
                      {selectedAppointment.status}
                    </Badge>
                  </div>

                  {selectedAppointment.notes && (
                    <div>
                      <Label>ملاحظات</Label>
                      <Textarea
                        value={selectedAppointment.notes}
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
            <Calendar className="w-5 h-5" />
            إحصائيات المواعيد
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{appointments.length}</div>
              <div className="text-sm text-blue-600">إجمالي المواعيد</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {appointments.filter(a => a.status === 'مؤكد').length}
              </div>
              <div className="text-sm text-green-600">مؤكدة</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {appointments.filter(a => a.status === 'مكتمل').length}
              </div>
              <div className="text-sm text-purple-600">مكتملة</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {appointments.filter(a => a.status === 'مجدول').length}
              </div>
              <div className="text-sm text-yellow-600">مجدولة</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {appointments.filter(a => a.status === 'ملغي').length}
              </div>
              <div className="text-sm text-red-600">ملغية</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAppointments;