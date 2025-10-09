import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Calculator,
  Search,
  Eye,
  Download,
  Mail,
  Calendar,
  Building,
  MapPin,
  DollarSign,
  User,
  Phone,
  Filter,
  TrendingUp,
  BarChart3
} from "lucide-react";

const AdminCalculations = () => {
  const [calculations, setCalculations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("جميع");
  const [selectedCalculation, setSelectedCalculation] = useState(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const statuses = [
    "جميع",
    "مرسلة",
    "قيد المراجعة",
    "مكتملة",
    "مرفوضة"
  ];

  useEffect(() => {
    loadCalculations();
  }, []);

  const loadCalculations = () => {
    // بيانات تجريبية لحسابات التكلفة
    const calculationsData = [
      {
        id: 1,
        name: "أحمد محمد",
        email: "ahmed@example.com",
        phone: "+966501234567",
        company: "شركة البناء الحديث",
        projectType: "مجمع تجاري",
        projectArea: "5000",
        projectLocation: "الرياض",
        buildingType: "تجاري",
        floors: "5",
        services: ["تقييم السلامة", "الاستشارات"],
        estimatedCost: "150,000",
        status: "مكتملة",
        date: "2024-01-15T10:30:00Z",
        details: {
          baseCost: 100000,
          additionalServices: 25000,
          taxes: 25000,
          total: 150000,
          breakdown: {
            "تقييم السلامة": 80000,
            "الاستشارات": 45000,
            "الضرائب والرسوم": 25000
          }
        }
      },
      {
        id: 2,
        name: "فاطمة السعيد",
        email: "fatima@example.com",
        phone: "+966507654321",
        company: "مؤسسة التطوير العقاري",
        projectType: "برج سكني",
        projectArea: "10000",
        projectLocation: "جدة",
        buildingType: "سكني",
        floors: "20",
        services: ["تقييم السلامة", "التدريب"],
        estimatedCost: "350,000",
        status: "قيد المراجعة",
        date: "2024-01-14T15:45:00Z",
        details: {
          baseCost: 250000,
          additionalServices: 75000,
          taxes: 25000,
          total: 350000,
          breakdown: {
            "تقييم السلامة": 150000,
            "التدريب": 150000,
            "الضرائب والرسوم": 50000
          }
        }
      },
      {
        id: 3,
        name: "خالد العمري",
        email: "khaled@example.com",
        phone: "+966509876543",
        company: "شركة المقاولات المتقدمة",
        projectType: "مستشفى",
        projectArea: "15000",
        projectLocation: "الدمام",
        buildingType: "طبي",
        floors: "8",
        services: ["تقييم السلامة", "الاستشارات", "التدريب"],
        estimatedCost: "500,000",
        status: "مرسلة",
        date: "2024-01-13T09:20:00Z",
        details: {
          baseCost: 350000,
          additionalServices: 100000,
          taxes: 50000,
          total: 500000,
          breakdown: {
            "تقييم السلامة": 200000,
            "الاستشارات": 150000,
            "التدريب": 100000,
            "الضرائب والرسوم": 50000
          }
        }
      }
    ];
    setCalculations(calculationsData);
  };

  const filteredCalculations = calculations.filter(calculation => {
    const matchesSearch = calculation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         calculation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         calculation.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         calculation.projectType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "جميع" || calculation.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const updateCalculationStatus = async (calculationId, newStatus) => {
    try {
      setCalculations(prev => prev.map(calculation =>
        calculation.id === calculationId ? { ...calculation, status: newStatus } : calculation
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
      case 'مرسلة': return 'bg-blue-100 text-blue-800';
      case 'قيد المراجعة': return 'bg-yellow-100 text-yellow-800';
      case 'مكتملة': return 'bg-green-100 text-green-800';
      case 'مرفوضة': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">حسابات التكلفة</h1>
          <p className="text-gray-600">مراجعة وإدارة حسابات التكلفة من حاسبة الموقع</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {filteredCalculations.length} حساب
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
                  placeholder="البحث في حسابات التكلفة..."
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

      {/* Calculations List */}
      <div className="space-y-4">
        {filteredCalculations.map((calculation) => (
          <Card key={calculation.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{calculation.name}</h3>
                    <Badge className={getStatusColor(calculation.status)}>
                      {calculation.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {calculation.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {calculation.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {calculation.company}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {calculation.projectLocation}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <span className="font-medium">نوع المشروع:</span> {calculation.projectType}
                    </div>
                    <div>
                      <span className="font-medium">المساحة:</span> {calculation.projectArea} م²
                    </div>
                    <div>
                      <span className="font-medium">الطوابق:</span> {calculation.floors}
                    </div>
                    <div>
                      <span className="font-medium">التكلفة المقدرة:</span>
                      <span className="font-bold text-primary mr-1">
                        {formatCurrency(parseInt(calculation.estimatedCost.replace(/,/g, '')))}
                      </span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="font-medium text-sm text-gray-700">الخدمات المطلوبة:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {calculation.services.map((service, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(calculation.date)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedCalculation(calculation);
                      setIsDetailsDialogOpen(true);
                    }}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    التفاصيل
                  </Button>

                  {calculation.status === 'مرسلة' && (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        onClick={() => updateCalculationStatus(calculation.id, 'مكتملة')}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Calculator className="w-4 h-4" />
                      </Button>
                    </div>
                  )}

                  <Button size="sm" variant="outline">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCalculations.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد حسابات تكلفة</h3>
            <p className="text-gray-500">لم يتم العثور على حسابات تكلفة تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل حساب التكلفة</DialogTitle>
          </DialogHeader>

          {selectedCalculation && (
            <div className="space-y-6">
              {/* Client & Project Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">معلومات العميل</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{selectedCalculation.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>{selectedCalculation.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>{selectedCalculation.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-gray-400" />
                      <span>{selectedCalculation.company}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">معلومات المشروع</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <span className="font-medium">نوع المشروع:</span> {selectedCalculation.projectType}
                    </div>
                    <div>
                      <span className="font-medium">نوع المبنى:</span> {selectedCalculation.buildingType}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{selectedCalculation.projectLocation}</span>
                    </div>
                    <div>
                      <span className="font-medium">المساحة:</span> {selectedCalculation.projectArea} م²
                    </div>
                    <div>
                      <span className="font-medium">عدد الطوابق:</span> {selectedCalculation.floors}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">الخدمات المطلوبة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selectedCalculation.services.map((service, index) => (
                      <Badge key={index} variant="outline">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cost Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    تفصيل التكلفة
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {Object.entries(selectedCalculation.details.breakdown).map(([item, cost]) => (
                      <div key={item} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-700">{item}</span>
                        <span className="font-medium">{formatCurrency(cost)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>المجموع الكلي</span>
                      <span className="text-primary">{formatCurrency(selectedCalculation.details.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex justify-end gap-4">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  تحميل التقرير
                </Button>
                <Button variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  إرسال بالبريد
                </Button>
                {selectedCalculation.status === 'مرسلة' && (
                  <Button
                    onClick={() => {
                      updateCalculationStatus(selectedCalculation.id, 'مكتملة');
                      setIsDetailsDialogOpen(false);
                    }}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    تأكيد الحساب
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            إحصائيات حسابات التكلفة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{calculations.length}</div>
              <div className="text-sm text-blue-600">إجمالي الحسابات</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {calculations.filter(c => c.status === 'مكتملة').length}
              </div>
              <div className="text-sm text-green-600">مكتملة</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {calculations.filter(c => c.status === 'قيد المراجعة').length}
              </div>
              <div className="text-sm text-yellow-600">قيد المراجعة</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {formatCurrency(calculations.reduce((sum, calc) => sum + parseInt(calc.estimatedCost.replace(/,/g, '')), 0) / calculations.length)}
              </div>
              <div className="text-sm text-purple-600">متوسط التكلفة</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminCalculations;