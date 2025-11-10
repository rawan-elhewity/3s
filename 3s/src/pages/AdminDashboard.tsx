import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Users,
  FileText,
  Calculator,
  BarChart3,
  Mail,
  Phone,
  Calendar,
  Eye,
  Download,
  TrendingUp,
  Activity,
  LogOut,
  Settings,
  Bell,
  Search,
  Filter,
  X
} from "lucide-react";

interface DashboardStats {
  total_contacts: number;
  total_consultations: number;
  total_calculations: number;
  total_appointments: number;
  monthly_stats: {
    contacts: number[];
    consultations: number[];
  };
  status_distribution: {
    new: number;
    reviewing: number;
    completed: number;
    cancelled: number;
  };
}

interface Contact {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  message: string;
  service?: string;
  status: string;
  priority: string;
  date: string;
  replies: any[];
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [allContacts, setAllContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAllContacts, setShowAllContacts] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    loadDashboardData();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('auth_token');
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!token || isAuthenticated !== 'true') {
      navigate('/admin/login');
      return;
    }
  };

  const loadDashboardData = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const isAuthenticated = localStorage.getItem('isAuthenticated');
      if (!token || isAuthenticated !== 'true') {
        navigate('/admin/login');
        return;
      }

      try {
        // محاولة تحميل البيانات من الـ Backend
        const response = await fetch('http://localhost:8080/api/admin/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          if (data.status === 'success') {
            setStats(data.data);
          } else {
            throw new Error('Backend returned error');
          }
        } else {
          throw new Error('Backend request failed');
        }
      } catch (backendError) {
        console.warn('Backend not available, using mock data:', backendError);
        
        // استخدام البيانات الوهمية كـ fallback
        const mockStats: DashboardStats = {
          total_contacts: 150,
          total_consultations: 45,
          total_calculations: 78,
          total_appointments: 23,
          monthly_stats: {
            contacts: [12, 15, 18, 22, 28, 35, 42, 38, 45, 52, 48, 55],
            consultations: [3, 5, 7, 8, 12, 15, 18, 16, 20, 22, 19, 25]
          },
          status_distribution: {
            new: 25,
            reviewing: 15,
            completed: 85,
            cancelled: 5
          }
        };
        setStats(mockStats);
      }

      // تحميل جهات الاتصال من الـ Backend
      let contactsData: Contact[] = [];
      
      try {
        const contactsResponse = await fetch('http://localhost:8080/api/admin/contacts', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (contactsResponse.ok) {
          const contactsResult = await contactsResponse.json();
          if (contactsResult.status === 'success' && contactsResult.data.contacts) {
            contactsData = contactsResult.data.contacts;
          } else {
            throw new Error('Backend contacts data invalid');
          }
        } else {
          throw new Error('Backend contacts request failed');
        }
      } catch (contactsError) {
        console.warn('Backend contacts not available, using localStorage:', contactsError);
        
        // Fallback إلى localStorage
        const storedContacts = localStorage.getItem('3s_contacts');
        if (storedContacts) {
          contactsData = JSON.parse(storedContacts);
        } else {
          // بيانات وهمية للجهات
        contactsData = [
          {
            id: 1,
            name: "أحمد محمد السالم",
            email: "ahmed.salem@example.com",
            phone: "+966501234567",
            company: "شركة البناء الحديث",
            subject: "استفسار عن خدمات التقييم الهندسي",
            message: "نود معرفة المزيد عن خدمات تقييم السلامة الهندسية وتكلفتها للمباني التجارية الكبيرة...",
            service: "تقييم السلامة الهندسية",
            status: "جديد",
            priority: "عالية",
            date: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // منذ 30 دقيقة
            replies: []
          },
          {
            id: 2,
            name: "فاطمة عبد الرحمن",
            email: "fatima.ar@company.com",
            phone: "+966502345678",
            company: "مجموعة الإنشاءات المتطورة",
            subject: "طلب استشارة فنية عاجلة",
            message: "نحتاج إلى استشارة فنية عاجلة بخصوص مشروع برج سكني جديد في الرياض...",
            service: "استشارات فنية",
            status: "قيد المراجعة",
            priority: "عالية",
            date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // منذ ساعتين
            replies: [{ message: "تم استلام طلبكم وسيتم الرد خلال 24 ساعة", date: new Date().toISOString() }]
          },
          {
            id: 3,
            name: "خالد المطيري",
            email: "khalid.m@construction.sa",
            phone: "+966503456789",
            company: "شركة المطيري للمقاولات",
            subject: "تقييم مخاطر مشروع صناعي",
            message: "نرغب في الحصول على تقييم شامل للمخاطر لمشروع مصنع جديد في المنطقة الصناعية...",
            service: "تقييم المخاطر",
            status: "مكتمل",
            priority: "متوسطة",
            date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // منذ يوم
            replies: []
          },
          {
            id: 4,
            name: "نورا الأحمد",
            email: "nora.ahmed@hospital.gov.sa",
            phone: "+966504567890",
            company: "مستشفى الملك فهد",
            subject: "فحص أنظمة السلامة في المستشفى",
            message: "نحتاج إلى فحص شامل لأنظمة السلامة والإطفاء في المستشفى وفقاً للمعايير الدولية...",
            service: "فحص أنظمة السلامة",
            status: "جديد",
            priority: "عالية",
            date: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(), // منذ 6 ساعات
            replies: []
          },
          {
            id: 5,
            name: "محمد العتيبي",
            email: "mohammed.otaibi@mall.com",
            phone: "+966505678901",
            company: "مجمع الرياض التجاري",
            subject: "تحديث أنظمة الإنذار المبكر",
            message: "نود تحديث أنظمة الإنذار المبكر في المجمع التجاري وإضافة تقنيات حديثة...",
            service: "أنظمة الإنذار",
            status: "قيد المراجعة",
            priority: "متوسطة",
            date: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // منذ 12 ساعة
            replies: []
          },
          {
            id: 6,
            name: "سارة الزهراني",
            email: "sara.zahrani@school.edu.sa",
            phone: "+966506789012",
            company: "مدارس الأندلس الأهلية",
            subject: "تقييم السلامة للمباني المدرسية",
            message: "نحتاج إلى تقييم شامل للسلامة في مباني المدرسة الجديدة قبل بداية العام الدراسي...",
            service: "تقييم السلامة التعليمية",
            status: "مكتمل",
            priority: "متوسطة",
            date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // منذ يومين
            replies: []
          }
        ];
        // حفظ البيانات الوهمية في localStorage
        localStorage.setItem('3s_contacts', JSON.stringify(contactsData));
        }
      }
      
      setAllContacts(contactsData);
      setFilteredContacts(contactsData);
      setContacts(contactsData.slice(0, 5)); // أحدث 5 جهات اتصال

    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('حدث خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    navigate('/admin/login');
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterContacts(term, statusFilter);
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
    filterContacts(searchTerm, status);
  };

  const filterContacts = (search: string, status: string) => {
    let filtered = allContacts;

    if (search) {
      filtered = filtered.filter(contact =>
        contact.name.toLowerCase().includes(search.toLowerCase()) ||
        contact.email.toLowerCase().includes(search.toLowerCase()) ||
        contact.subject.toLowerCase().includes(search.toLowerCase()) ||
        contact.company?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "all") {
      filtered = filtered.filter(contact => contact.status === status);
    }

    setFilteredContacts(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'new':
      case 'جديد':
        return 'bg-blue-100 text-blue-800';
      case 'reviewing':
      case 'قيد المراجعة':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
      case 'مكتمل':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
      case 'ملغي':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {trend && (
              <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-4 h-4" />
                +12% من الشهر الماضي
              </p>
            )}
          </div>
          <div className={`p-3 rounded-full ${color}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900">لوحة التحكم</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                متصل
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white mb-8">
          <h1 className="text-2xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
          <p className="text-blue-100">إدارة شاملة لموقع شركة 3S للسلامة الهندسية</p>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="إجمالي الاستفسارات"
              value={stats.total_contacts}
              icon={Mail}
              color="bg-blue-500"
              trend={true}
            />
            <StatCard
              title="طلبات الاستشارة"
              value={stats.total_consultations}
              icon={Users}
              color="bg-green-500"
              trend={true}
            />
            <StatCard
              title="حسابات التكلفة"
              value={stats.total_calculations}
              icon={Calculator}
              color="bg-purple-500"
              trend={true}
            />
            <StatCard
              title="المواعيد"
              value={stats.total_appointments}
              icon={Calendar}
              color="bg-orange-500"
            />
          </div>
        )}

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                آخر الاستفسارات
              </CardTitle>
              <Dialog open={showAllContacts} onOpenChange={setShowAllContacts}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    عرض الكل
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh]" dir="rtl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      جميع الاستفسارات ({filteredContacts.length})
                    </DialogTitle>
                    <DialogDescription>
                      إدارة ومراجعة جميع الاستفسارات الواردة من العملاء
                    </DialogDescription>
                  </DialogHeader>
                  
                  {/* Search and Filter */}
                  <div className="flex gap-4 mb-4">
                    <div className="flex-1 relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في الاستفسارات..."
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => handleStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="all">جميع الحالات</option>
                      <option value="جديد">جديد</option>
                      <option value="قيد المراجعة">قيد المراجعة</option>
                      <option value="مكتمل">مكتمل</option>
                      <option value="ملغي">ملغي</option>
                    </select>
                  </div>

                  {/* Contacts List */}
                  <ScrollArea className="h-[400px] w-full">
                    <div className="space-y-4">
                      {filteredContacts.length > 0 ? (
                        filteredContacts.map((contact) => (
                          <div key={contact.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                  <Mail className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-900">{contact.name}</h4>
                                  <p className="text-sm text-gray-600">{contact.email}</p>
                                  {contact.phone && (
                                    <p className="text-sm text-gray-500 flex items-center gap-1">
                                      <Phone className="w-3 h-3" />
                                      {contact.phone}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-left">
                                <Badge className={getStatusColor(contact.status)}>
                                  {contact.status}
                                </Badge>
                                <p className="text-xs text-gray-500 mt-1">
                                  {formatDate(contact.date)}
                                </p>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <h5 className="font-medium text-gray-800 mb-1">{contact.subject}</h5>
                              {contact.company && (
                                <p className="text-sm text-gray-600 mb-2">
                                  <strong>الشركة:</strong> {contact.company}
                                </p>
                              )}
                              <p className="text-sm text-gray-700 line-clamp-2">{contact.message}</p>
                            </div>
                            
                            {contact.service && (
                              <div className="mb-3">
                                <Badge variant="secondary" className="text-xs">
                                  {contact.service}
                                </Badge>
                              </div>
                            )}
                            
                            {contact.replies && contact.replies.length > 0 && (
                              <div className="bg-green-50 border border-green-200 rounded p-2 text-sm">
                                <p className="text-green-800">
                                  <strong>آخر رد:</strong> {contact.replies[contact.replies.length - 1].message}
                                </p>
                              </div>
                            )}
                            
                            <div className="flex gap-2 mt-3">
                              <Button size="sm" variant="outline">
                                <Eye className="w-3 h-3 mr-1" />
                                عرض
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="w-3 h-3 mr-1" />
                                رد
                              </Button>
                              {contact.status === "جديد" && (
                                <Button size="sm" variant="default">
                                  بدء المراجعة
                                </Button>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <Mail className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500">لا توجد استفسارات تطابق البحث</p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contacts.length > 0 ? (
                  contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{contact.name}</p>
                          <p className="text-sm text-gray-600">{contact.email}</p>
                          <p className="text-xs text-gray-500">{contact.subject}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(contact.status)}>
                          {contact.status}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(contact.date)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8">لا توجد استفسارات حديثة</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Status Distribution */}
          {stats && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  توزيع الحالات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">جديد</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-blue-500 rounded-full" 
                          style={{ width: `${(stats.status_distribution.new / (stats.total_contacts || 1)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{stats.status_distribution.new}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">قيد المراجعة</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-yellow-500 rounded-full" 
                          style={{ width: `${(stats.status_distribution.reviewing / (stats.total_contacts || 1)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{stats.status_distribution.reviewing}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">مكتمل</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-green-500 rounded-full" 
                          style={{ width: `${(stats.status_distribution.completed / (stats.total_contacts || 1)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{stats.status_distribution.completed}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">ملغي</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-red-500 rounded-full" 
                          style={{ width: `${(stats.status_distribution.cancelled / (stats.total_contacts || 1)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{stats.status_distribution.cancelled}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;