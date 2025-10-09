import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  MessageSquare,
  Calendar,
  DollarSign,
  Target,
  Activity,
  Globe
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const AdminAnalytics = () => {
  // بيانات تجريبية للتحليلات
  const visitorData = [
    { name: 'يناير', visitors: 1200, pageViews: 3400 },
    { name: 'فبراير', visitors: 1400, pageViews: 3800 },
    { name: 'مارس', visitors: 1100, pageViews: 3200 },
    { name: 'أبريل', visitors: 1600, pageViews: 4200 },
    { name: 'مايو', visitors: 1800, pageViews: 4800 },
    { name: 'يونيو', visitors: 2000, pageViews: 5200 },
  ];

  const serviceData = [
    { name: 'تقييم السلامة', value: 35, color: '#3B82F6' },
    { name: 'الاستشارات', value: 25, color: '#10B981' },
    { name: 'التدريب', value: 20, color: '#F59E0B' },
    { name: 'الفحص', value: 20, color: '#EF4444' },
  ];

  const deviceData = [
    { name: 'الهواتف', value: 60, color: '#3B82F6' },
    { name: 'الحواسيب', value: 30, color: '#10B981' },
    { name: 'التابلت', value: 10, color: '#F59E0B' },
  ];

  const stats = [
    {
      title: 'إجمالي الزوار',
      value: '12,543',
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'مشاهدات الصفحات',
      value: '45,231',
      change: '+8.2%',
      changeType: 'positive',
      icon: Eye,
      color: 'text-green-600'
    },
    {
      title: 'طلبات الاستشارة',
      value: '156',
      change: '+15.3%',
      changeType: 'positive',
      icon: MessageSquare,
      color: 'text-purple-600'
    },
    {
      title: 'معدل التحويل',
      value: '3.2%',
      change: '-0.5%',
      changeType: 'negative',
      icon: Target,
      color: 'text-orange-600'
    }
  ];

  const topPages = [
    { page: '/', views: 8420, bounce: '35%' },
    { page: '/services', views: 6230, bounce: '42%' },
    { page: '/about', views: 4890, bounce: '28%' },
    { page: '/projects', views: 3450, bounce: '38%' },
    { page: '/contact', views: 2890, bounce: '22%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">التحليلات والإحصائيات</h1>
          <p className="text-gray-600">مراقبة أداء الموقع وتحليل البيانات</p>
        </div>
        <Badge variant="outline" className="text-sm">
          آخر تحديث: {new Date().toLocaleDateString('ar-SA')}
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={`w-4 h-4 mr-1 ${
                        stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                      }`} />
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 mr-2">من الشهر الماضي</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visitors Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              إحصائيات الزوار والمشاهدات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="visitors"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  name="الزوار"
                />
                <Line
                  type="monotone"
                  dataKey="pageViews"
                  stroke="#10B981"
                  strokeWidth={2}
                  name="مشاهدات الصفحات"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Services Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              توزيع الخدمات المطلوبة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {serviceData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              الصفحات الأكثر زيارة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{page.page}</p>
                    <p className="text-sm text-gray-500">{page.views.toLocaleString()} مشاهدة</p>
                  </div>
                  <Badge variant="outline">{page.bounce}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              استخدام الأجهزة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deviceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              النشاط الأخير
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">طلب استشارة جديد</p>
                  <p className="text-xs text-gray-500">منذ 5 دقائق</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">مقالة جديدة نشرت</p>
                  <p className="text-xs text-gray-500">منذ 2 ساعات</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">تحديث خدمة</p>
                  <p className="text-xs text-gray-500">منذ 4 ساعات</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">مستخدم جديد مسجل</p>
                  <p className="text-xs text-gray-500">منذ يوم واحد</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAnalytics;