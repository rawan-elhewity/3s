import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Activity
} from "lucide-react";
import { adminAPI, clearStoredData } from "@/lib/api";

const Admin = () => {
  const [stats, setStats] = useState({
    totalContacts: 0,
    totalConsultations: 0,
    totalCalculations: 0,
    recentContacts: [],
    recentConsultations: [],
    recentCalculations: []
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const dashboardStats = await adminAPI.getDashboardStats();
        setStats(dashboardStats);
      } catch (error) {
        console.error('Error loading dashboard stats:', error);
        // Set default values on error
        setStats({
          totalContacts: 0,
          totalConsultations: 0,
          totalCalculations: 0,
          recentContacts: [],
          recentConsultations: [],
          recentCalculations: []
        });
      }
    };

    loadStats();
  }, []);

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

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
        <p className="text-blue-100">إدارة شاملة لموقع شركة 3S للسلامة الهندسية</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي الاستفسارات"
          value={stats.totalContacts}
          icon={Mail}
          color="bg-blue-500"
          trend={true}
        />
        <StatCard
          title="طلبات الاستشارة"
          value={stats.totalConsultations}
          icon={Users}
          color="bg-green-500"
          trend={true}
        />
        <StatCard
          title="حسابات التكلفة"
          value={stats.totalCalculations}
          icon={Calculator}
          color="bg-purple-500"
          trend={true}
        />
        <StatCard
          title="إجمالي التفاعلات"
          value={stats.totalContacts + stats.totalConsultations + stats.totalCalculations}
          icon={BarChart3}
          color="bg-orange-500"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Contacts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              آخر الاستفسارات
            </CardTitle>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              تصدير
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentContacts.slice(0, 5).map((contact: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{contact.name}</p>
                      <p className="text-sm text-gray-600">{contact.email}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <Badge variant="secondary" className="text-xs mb-1">
                      {contact.service}
                    </Badge>
                    <p className="text-xs text-gray-500">
                      {formatDate(contact.submittedAt)}
                    </p>
                  </div>
                </div>
              ))}
              {stats.recentContacts.length === 0 && (
                <div className="text-center py-8">
                  <Mail className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">لا توجد استفسارات حديثة</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Consultations */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              آخر طلبات الاستشارة
            </CardTitle>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              تصدير
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentConsultations.slice(0, 5).map((consultation: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{consultation.name}</p>
                      <p className="text-sm text-gray-600">{consultation.company || 'غير محدد'}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <Badge variant="secondary" className="text-xs mb-1">
                      {consultation.service}
                    </Badge>
                    <p className="text-xs text-gray-500">
                      {formatDate(consultation.submittedAt)}
                    </p>
                  </div>
                </div>
              ))}
              {stats.recentConsultations.length === 0 && (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">لا توجد طلبات استشارة حديثة</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            إجراءات سريعة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="h-20 flex-col gap-2">
              <FileText className="w-6 h-6" />
              <span>إضافة مقالة جديدة</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Users className="w-6 h-6" />
              <span>إدارة الاستفسارات</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Calculator className="w-6 h-6" />
              <span>مراجعة الحسابات</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <BarChart3 className="w-6 h-6" />
              <span>عرض التقارير</span>
            </Button>
            <Button
              variant="destructive"
              className="h-20 flex-col gap-2"
              onClick={() => {
                if (confirm('هل أنت متأكد من مسح جميع البيانات المحفوظة؟')) {
                  clearStoredData();
                  window.location.reload();
                }
              }}
            >
              <Activity className="w-6 h-6" />
              <span>مسح البيانات (تطوير)</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Admin;