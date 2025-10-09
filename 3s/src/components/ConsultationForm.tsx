import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Phone, Mail, Calendar, Sparkles } from "lucide-react";
import { consultationFormAPI, emailService } from "@/lib/api";

interface ConsultationFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

const ConsultationForm = ({ onSuccess, compact = false }: ConsultationFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    "تقييم السلامة الهندسية",
    "الاستشارات الهندسية المتقدمة",
    "التدريب والتطوير المهني",
    "فحص المباني والهياكل",
    "تقييم المخاطر البيئية",
    "إدارة السلامة المهنية",
    "أخرى"
  ];

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors };

    switch (name) {
      case "name":
        if (!value.trim()) {
          newErrors.name = "الاسم مطلوب";
        } else if (value.trim().length < 2) {
          newErrors.name = "الاسم يجب أن يكون على الأقل حرفين";
        } else {
          delete newErrors.name;
        }
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          newErrors.email = "البريد الإلكتروني مطلوب";
        } else if (!emailRegex.test(value)) {
          newErrors.email = "يرجى إدخال بريد إلكتروني صحيح";
        } else {
          delete newErrors.email;
        }
        break;

      case "phone":
        const phoneRegex = /^(\+966|0)?[5][0-9]{8}$/;
        if (!value.trim()) {
          newErrors.phone = "رقم الهاتف مطلوب";
        } else if (!phoneRegex.test(value.replace(/\s/g, ""))) {
          newErrors.phone = "يرجى إدخال رقم هاتف سعودي صحيح";
        } else {
          delete newErrors.phone;
        }
        break;

      case "service":
        if (!value) {
          newErrors.service = "يرجى اختيار الخدمة المطلوبة";
        } else {
          delete newErrors.service;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const fieldsToValidate = ["name", "email", "phone", "service"];
    fieldsToValidate.forEach(field => validateField(field, formData[field as keyof typeof formData]));

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await consultationFormAPI.submitForm(formData);

      if (result.success) {
        // Send email notification
        await emailService.sendNotification('consultation', formData);

        setIsSubmitted(true);
        if (onSuccess) {
          onSuccess();
        }
      } else {
        // Handle error - could show error message
        console.error("Form submission failed:", result.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <Card className="border-green-200 bg-green-50" dir="rtl">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            تم إرسال طلبك بنجاح!
          </h3>
          <p className="text-green-700 mb-6">
            شكراً لك على تواصلك معنا. سنتواصل معك خلال 24 ساعة لتحديد موعد الاستشارة المجانية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={resetForm} variant="outline">
              إرسال طلب آخر
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              العودة للرئيسية
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={compact ? "border-0 shadow-none" : ""} dir="rtl">
      {!compact && (
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">
            احصل على استشارة مجانية
          </CardTitle>
          <p className="text-muted-foreground">
            املأ النموذج التالي وسنتواصل معك لتحديد موعد استشارتك المجانية
          </p>
        </CardHeader>
      )}

      <CardContent className={compact ? "p-0" : "p-6"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="أدخل اسمك الكامل"
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">اسم الشركة</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                placeholder="اسم الشركة (اختياري)"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="example@email.com"
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+966 XX XXX XXXX"
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && (
                <p className="text-sm text-red-500">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">الخدمة المطلوبة *</Label>
            <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
              <SelectTrigger className={errors.service ? "border-red-500" : ""}>
                <SelectValue placeholder="اختر الخدمة المطلوبة" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service && (
              <p className="text-sm text-red-500">{errors.service}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">تفاصيل إضافية</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              placeholder="اكتب أي تفاصيل إضافية تريد ذكرها..."
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                جاري الإرسال...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                احجز استشارتك المجانية
              </div>
            )}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            <p>سنتواصل معك خلال 24 ساعة لتحديد موعد الاستشارة</p>
          </div>
        </form>

        {/* Quick Contact Options */}
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground text-center mb-4">
            أو تواصل معنا مباشرة:
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <a href="tel:+966111234567" className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                اتصل الآن
              </a>
            </Button>
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <a href="https://wa.me/966111234567" className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                واتساب
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConsultationForm;