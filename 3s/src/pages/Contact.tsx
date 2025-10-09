import { useState } from "react";
import { Phone, Mail, MessageCircle, MapPin, Clock, Calendar, Send, User, Building, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { apiService } from "@/lib/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: "الهاتف",
      value: "+966 11 123 4567",
      description: "متاح 24/7 للطوارئ"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "info@3s-safety.com",
      description: "نرد خلال 24 ساعة"
    },
    {
      icon: MapPin,
      title: "العنوان",
      value: "الرياض، المملكة العربية السعودية",
      description: "شارع الملك فهد، حي العليا"
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      value: "الأحد - الخميس: 8:00 - 17:00",
      description: "الجمعة - السبت: مغلق"
    }
  ];

  const services = [
    "استشارات السلامة والصحة المهنية",
    "تقييم المخاطر",
    "التدريب والتأهيل",
    "التفتيش والمراجعة",
    "إدارة الطوارئ",
    "الامتثال التنظيمي",
    "أخرى"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await apiService.submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || undefined,
        message: formData.message,
        service: formData.service || undefined
      });

      if (response.status === 'success') {
        toast({
          title: "تم الإرسال بنجاح",
          description: "شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.",
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: ''
        });
      } else {
        throw new Error('Failed to submit contact form');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
          <div className="absolute top-10 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent/15 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              تواصل <span className="text-accent">معنا</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto">
              نحن هنا لمساعدتك في تحقيق أعلى معايير السلامة. تواصل معنا للحصول على استشارة مجانية أو لمناقشة متطلبات مشروعك
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {info.title}
                </h3>
                <p className="text-accent font-medium mb-2">
                  {info.value}
                </p>
                <p className="text-muted-foreground text-sm">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-slide-up">
              <div className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  أرسل لنا رسالة
                </h2>
                <p className="text-muted-foreground mb-8">
                  املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم الكامل *</Label>
                      <div className="relative">
                        <User className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="أدخل اسمك الكامل"
                          className="pr-10"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">الشركة</Label>
                      <div className="relative">
                        <Building className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleInputChange('company', e.target.value)}
                          placeholder="اسم الشركة (اختياري)"
                          className="pr-10"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني *</Label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="example@email.com"
                          className="pr-10"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">رقم الهاتف *</Label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+966 XX XXX XXXX"
                          className="pr-10"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">الخدمة المطلوبة</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => handleInputChange('service', value)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الخدمة" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service, index) => (
                          <SelectItem key={index} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">الرسالة *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="اكتب رسالتك هنا..."
                      className="min-h-[120px]"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-accent text-lg py-3"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 ms-3 animate-spin" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 ms-3" />
                        إرسال الرسالة
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-card border border-border rounded-2xl p-8 h-full">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  موقعنا
                </h2>
                
                {/* Google Maps Embed */}
                <div className="bg-muted rounded-xl h-64 mb-6 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.8!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0x7efca3e5d6c4c50!2sRiyadh%2C%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1703123456789!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="موقع شركة 3S في الرياض"
                  ></iframe>
                </div>

                {/* Quick Contact */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    تواصل سريع
                  </h3>
                  
                  <a
                    href="tel:+966111234567"
                    className="flex items-center space-x-3 rtl:space-x-reverse p-3 bg-accent/10 rounded-lg hover:bg-accent/20 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-accent" />
                    <div>
                      <p className="font-medium text-foreground">اتصل بنا الآن</p>
                      <p className="text-sm text-muted-foreground">+966 11 123 4567</p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/966111234567"
                    className="flex items-center space-x-3 rtl:space-x-reverse p-3 bg-green-500/10 rounded-lg hover:bg-green-500/20 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium text-foreground">واتساب</p>
                      <p className="text-sm text-muted-foreground">تواصل مباشر</p>
                    </div>
                  </a>

                  <div className="flex items-center space-x-3 rtl:space-x-reverse p-3 bg-blue-500/10 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-foreground">احجز موعد</p>
                      <p className="text-sm text-muted-foreground">استشارة مجانية</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              الأسئلة <span className="text-accent">الشائعة</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              إجابات على أكثر الأسئلة شيوعاً حول خدماتنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[
              {
                question: "كم تستغرق عملية تقييم المخاطر؟",
                answer: "تختلف المدة حسب حجم المشروع، عادة من 3-7 أيام عمل للمشاريع المتوسطة."
              },
              {
                question: "هل تقدمون خدمات الطوارئ؟",
                answer: "نعم، نوفر خدمات الطوارئ على مدار 24 ساعة للحالات الحرجة."
              },
              {
                question: "ما هي تكلفة الاستشارة؟",
                answer: "نقدم استشارة مجانية لمدة 30 دقيقة لتقييم احتياجاتك الأولية."
              },
              {
                question: "هل تعملون مع الشركات الصغيرة؟",
                answer: "نعم، نخدم جميع أحجام الشركات من الصغيرة إلى الكبيرة."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;