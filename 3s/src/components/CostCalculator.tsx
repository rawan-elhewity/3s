import { useState } from "react";
import { ArrowLeft, ArrowRight, Calculator, Building, MapPin, Users, CheckCircle, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { calculatorAPI } from "@/lib/api";

const CostCalculator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: "",
    buildingType: "",
    area: [1000],
    floors: [1],
    location: "",
    urgency: "",
    additionalServices: [] as string[]
  });

  const [estimatedCost, setEstimatedCost] = useState(0);

  const steps = [
    { id: 1, title: "نوع المشروع", icon: Building },
    { id: 2, title: "تفاصيل المبنى", icon: MapPin },
    { id: 3, title: "الخدمات الإضافية", icon: Users },
    { id: 4, title: "النتيجة", icon: Calculator }
  ];

  const projectTypes = [
    { value: "safety-assessment", label: "تقييم السلامة الهندسية", baseCost: 50000 },
    { value: "consulting", label: "الاستشارات الهندسية", baseCost: 75000 },
    { value: "training", label: "التدريب والتطوير", baseCost: 30000 }
  ];

  const buildingTypes = [
    { value: "residential", label: "سكني", multiplier: 1.0 },
    { value: "commercial", label: "تجاري", multiplier: 1.3 },
    { value: "industrial", label: "صناعي", multiplier: 1.5 },
    { value: "hospital", label: "طبي", multiplier: 1.8 },
    { value: "educational", label: "تعليمي", multiplier: 1.2 }
  ];

  const locations = [
    { value: "riyadh", label: "الرياض", multiplier: 1.0 },
    { value: "jeddah", label: "جدة", multiplier: 1.1 },
    { value: "dammam", label: "الدمام", multiplier: 0.9 },
    { value: "mecca", label: "مكة المكرمة", multiplier: 1.2 },
    { value: "medina", label: "المدينة المنورة", multiplier: 1.0 }
  ];

  const urgencies = [
    { value: "normal", label: "عادي (4-6 أسابيع)", multiplier: 1.0 },
    { value: "urgent", label: "عاجل (2-3 أسابيع)", multiplier: 1.3 },
    { value: "critical", label: "طارئ (1 أسبوع)", multiplier: 1.6 }
  ];

  const additionalServices = [
    { id: "site-visit", label: "زيارة ميدانية شاملة", cost: 15000 },
    { id: "detailed-report", label: "تقرير مفصل مع توصيات", cost: 25000 },
    { id: "implementation", label: "المساعدة في التطبيق", cost: 50000 },
    { id: "training", label: "برنامج تدريبي", cost: 35000 },
    { id: "follow-up", label: "متابعة لمدة 6 أشهر", cost: 20000 }
  ];

  const calculateCost = () => {
    const projectTypeData = projectTypes.find(pt => pt.value === formData.projectType);
    const buildingTypeData = buildingTypes.find(bt => bt.value === formData.buildingType);
    const locationData = locations.find(l => l.value === formData.location);
    const urgencyData = urgencies.find(u => u.value === formData.urgency);

    if (!projectTypeData || !buildingTypeData || !locationData || !urgencyData) return 0;

    let cost = projectTypeData.baseCost;

    // Area factor (cost per square meter)
    cost += formData.area[0] * 50;

    // Floors factor
    cost *= (1 + (formData.floors[0] - 1) * 0.1);

    // Building type multiplier
    cost *= buildingTypeData.multiplier;

    // Location multiplier
    cost *= locationData.multiplier;

    // Urgency multiplier
    cost *= urgencyData.multiplier;

    // Additional services
    const additionalCost = formData.additionalServices.reduce((total, serviceId) => {
      const service = additionalServices.find(s => s.id === serviceId);
      return total + (service ? service.cost : 0);
    }, 0);

    cost += additionalCost;

    return Math.round(cost);
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    const cost = calculateCost();
    setEstimatedCost(cost);

    // Save calculation result
    try {
      await calculatorAPI.saveResult({
        projectType: formData.projectType,
        buildingType: formData.buildingType,
        area: formData.area[0],
        floors: formData.floors[0],
        location: formData.location,
        urgency: formData.urgency,
        additionalServices: formData.additionalServices,
        estimatedCost: cost
      });
    } catch (error) {
      console.error('Error saving calculation:', error);
    }

    setCurrentStep(4);
  };

  const handleAdditionalServiceToggle = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(serviceId)
        ? prev.additionalServices.filter(id => id !== serviceId)
        : [...prev.additionalServices, serviceId]
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">اختر نوع المشروع</h3>
              <p className="text-muted-foreground">حدد نوع الخدمة التي تحتاجها</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {projectTypes.map((type) => (
                <Card
                  key={type.value}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    formData.projectType === type.value
                      ? 'ring-2 ring-primary bg-primary/5'
                      : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, projectType: type.value }))}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Building className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">{type.label}</h4>
                    <p className="text-sm text-muted-foreground">من {type.baseCost.toLocaleString()} ريال</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">تفاصيل المبنى</h3>
              <p className="text-muted-foreground">أدخل المعلومات الأساسية للمبنى</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="buildingType">نوع المبنى</Label>
                <Select value={formData.buildingType} onValueChange={(value) => setFormData(prev => ({ ...prev, buildingType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر نوع المبنى" />
                  </SelectTrigger>
                  <SelectContent>
                    {buildingTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">الموقع الجغرافي</Label>
                <Select value={formData.location} onValueChange={(value) => setFormData(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الموقع" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location.value} value={location.value}>
                        {location.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label>المساحة (متر مربع): {formData.area[0].toLocaleString()}</Label>
                <Slider
                  value={formData.area}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, area: value }))}
                  max={50000}
                  min={100}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>100 م²</span>
                  <span>50,000 م²</span>
                </div>
              </div>

              <div className="space-y-4">
                <Label>عدد الطوابق: {formData.floors[0]}</Label>
                <Slider
                  value={formData.floors}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, floors: value }))}
                  max={50}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>طابق واحد</span>
                  <span>50 طابق</span>
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="urgency">درجة الاستعجال</Label>
                <Select value={formData.urgency} onValueChange={(value) => setFormData(prev => ({ ...prev, urgency: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر درجة الاستعجال" />
                  </SelectTrigger>
                  <SelectContent>
                    {urgencies.map((urgency) => (
                      <SelectItem key={urgency.value} value={urgency.value}>
                        {urgency.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">الخدمات الإضافية</h3>
              <p className="text-muted-foreground">اختر الخدمات الإضافية التي تحتاجها (اختياري)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {additionalServices.map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                    formData.additionalServices.includes(service.id)
                      ? 'ring-2 ring-primary bg-primary/5'
                      : 'hover:bg-muted/50'
                  }`}
                  onClick={() => handleAdditionalServiceToggle(service.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{service.label}</h4>
                        <p className="text-sm text-muted-foreground">
                          {service.cost.toLocaleString()} ريال
                        </p>
                      </div>
                      {formData.additionalServices.includes(service.id) && (
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-foreground mb-4">تقدير التكلفة</h3>
              <p className="text-muted-foreground">بناءً على المعلومات التي قدمتها</p>
            </div>

            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="w-10 h-10 text-primary" />
                </div>
                <div className="text-5xl font-bold text-primary mb-4">
                  {estimatedCost.toLocaleString()} ريال
                </div>
                <p className="text-muted-foreground mb-6">
                  هذا تقدير أولي للتكلفة. التكلفة النهائية قد تختلف بناءً على المتطلبات التفصيلية
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="secondary">شامل الضريبة</Badge>
                  <Badge variant="secondary">تقدير أولي</Badge>
                  <Badge variant="secondary">قابل للتعديل</Badge>
                </div>
              </CardContent>
            </Card>

            <div className="bg-muted/30 rounded-lg p-6">
              <h4 className="font-semibold mb-4">ملخص المشروع:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">نوع المشروع:</span>
                  <span className="mr-2 font-medium">
                    {projectTypes.find(pt => pt.value === formData.projectType)?.label}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">نوع المبنى:</span>
                  <span className="mr-2 font-medium">
                    {buildingTypes.find(bt => bt.value === formData.buildingType)?.label}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">المساحة:</span>
                  <span className="mr-2 font-medium">{formData.area[0].toLocaleString()} م²</span>
                </div>
                <div>
                  <span className="text-muted-foreground">الطوابق:</span>
                  <span className="mr-2 font-medium">{formData.floors[0]} طابق</span>
                </div>
                <div>
                  <span className="text-muted-foreground">الموقع:</span>
                  <span className="mr-2 font-medium">
                    {locations.find(l => l.value === formData.location)?.label}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">الاستعجال:</span>
                  <span className="mr-2 font-medium">
                    {urgencies.find(u => u.value === formData.urgency)?.label}
                  </span>
                </div>
              </div>
              {formData.additionalServices.length > 0 && (
                <div className="mt-4">
                  <span className="text-muted-foreground">الخدمات الإضافية:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.additionalServices.map((serviceId) => {
                      const service = additionalServices.find(s => s.id === serviceId);
                      return service ? (
                        <Badge key={serviceId} variant="outline">
                          {service.label}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto" dir="rtl">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <div
                key={step.id}
                className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  step.id <= currentStep
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'border-muted-foreground/30 text-muted-foreground'
                }`}
              >
                <StepIcon className="w-6 h-6" />
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          {steps.map((step) => (
            <span
              key={step.id}
              className={`transition-colors duration-300 ${
                step.id <= currentStep ? 'text-primary font-medium' : ''
              }`}
            >
              {step.title}
            </span>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <Card className="min-h-[500px]">
        <CardContent className="p-8">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center gap-2"
        >
          <ArrowRight className="w-4 h-4" />
          السابق
        </Button>

        <div className="flex gap-4">
          {currentStep < steps.length - 1 ? (
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !formData.projectType) ||
                (currentStep === 2 && (!formData.buildingType || !formData.location || !formData.urgency))
              }
              className="flex items-center gap-2"
            >
              التالي
              <ArrowLeft className="w-4 h-4" />
            </Button>
          ) : currentStep === steps.length - 1 ? (
            <Button
              onClick={handleFinish}
              className="flex items-center gap-2"
            >
              احسب التكلفة
              <Calculator className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentStep(1)}
              variant="outline"
              className="flex items-center gap-2"
            >
              حساب جديد
              <Calculator className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CostCalculator;