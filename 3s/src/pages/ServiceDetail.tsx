import { useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Star, Award, Users, Clock, Shield, Sparkles, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const ServiceDetail = () => {
  const { serviceId } = useParams();

  const servicesData = {
    "safety-assessment": {
      title: "تقييم السلامة الهندسية",
      icon: Shield,
      description: "تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية مع تقارير مفصلة وتوصيات عملية متطورة باستخدام أحدث التقنيات العالمية.",
      longDescription: `نقدم خدمة تقييم السلامة الهندسية الشاملة التي تغطي جميع جوانب السلامة في المشاريع الهندسية والإنشائية. يشمل التقييم:

      • فحص شامل للهياكل الإنشائية والمعمارية
      • تقييم المخاطر المتقدم والتحليل الفني
      • فحص أنظمة السلامة والإطفاء والإنذار
      • تقييم الامتثال للمعايير المحلية والدولية
      • تقارير تفصيلية ذكية مع توصيات قابلة للتطبيق
      • متابعة دورية وتقييم مستمر للسلامة`,
      features: [
        "فحص شامل للهياكل الإنشائية",
        "تقييم المخاطر المتقدم والتحليل الفني",
        "تقارير تفصيلية ذكية ومخصصة",
        "توصيات عملية قابلة للتطبيق",
        "متابعة دورية وتقييم مستمر",
        "شهادات سلامة معتمدة دولياً"
      ],
      benefits: [
        "ضمان سلامة المشروع والعاملين",
        "تقليل المخاطر والحوادث المحتملة",
        "امتثال للمعايير واللوائح المحلية",
        "تحسين سمعة الشركة والثقة",
        "توفير التكاليف طويلة الأمد",
        "زيادة كفاءة العمليات"
      ],
      process: [
        { step: "01", title: "التقييم الأولي", description: "دراسة شاملة للمشروع وتحديد النطاق" },
        { step: "02", title: "الفحص الميداني", description: "فحص عملي للموقع والمرافق" },
        { step: "03", title: "التحليل والتقييم", description: "تحليل البيانات وتقييم المخاطر" },
        { step: "04", title: "إعداد التقرير", description: "تقرير مفصل مع التوصيات" },
        { step: "05", title: "المتابعة والدعم", description: "متابعة التنفيذ وتقديم الدعم" }
      ],
      stats: { projects: "200+", satisfaction: "98%", experience: "15+ سنة" },
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop",
      color: "text-primary",
      bgGradient: "from-primary/10 to-primary-glow/5"
    },
    "safety-consulting": {
      title: "الاستشارات الهندسية المتقدمة",
      icon: Sparkles,
      description: "استشارات متخصصة في مجال السلامة الهندسية من فريق من الخبراء المعتمدين دولياً مع حلول مبتكرة ومخصصة لكل مشروع.",
      longDescription: `نقدم استشارات هندسية متطورة في مجال السلامة الهندسية تغطي جميع مراحل المشروع من التخطيط إلى التنفيذ والتشغيل.

      • استشارات متخصصة عالية الجودة
      • خبراء معتمدون عالمياً ومحلياً
      • حلول مبتكرة ومتطورة تقنياً
      • متابعة مستمرة ودعم شامل
      • تخطيط استراتيجي للسلامة طويل الأمد`,
      features: [
        "استشارات متخصصة عالية الجودة",
        "خبراء معتمدون عالمياً ومحلياً",
        "حلول مبتكرة ومتطورة تقنياً",
        "متابعة مستمرة ودعم شامل",
        "تخطيط استراتيجي للسلامة",
        "تدريب الفرق والعاملين"
      ],
      benefits: [
        "حلول مخصصة لاحتياجاتك الخاصة",
        "خبرة عالمية في مجال السلامة",
        "تقليل التكاليف والمخاطر",
        "تحسين الكفاءة والإنتاجية",
        "امتثال للمعايير الدولية",
        "دعم مستمر ومتابعة"
      ],
      process: [
        { step: "01", title: "تحليل الاحتياجات", description: "فهم متطلبات المشروع والتحديات" },
        { step: "02", title: "التخطيط الاستراتيجي", description: "وضع خطة شاملة للسلامة" },
        { step: "03", title: "التنفيذ والتطبيق", description: "تطبيق الحلول المقترحة" },
        { step: "04", title: "التدريب والتوعية", description: "تدريب الفرق على الممارسات الآمنة" },
        { step: "05", title: "التقييم والتحسين", description: "تقييم النتائج وتحسين الأداء" }
      ],
      stats: { projects: "150+", satisfaction: "96%", experience: "12+ سنة" },
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      color: "text-accent",
      bgGradient: "from-accent/10 to-accent-glow/5"
    },
    "training": {
      title: "التدريب والتطوير المهني",
      icon: GraduationCap,
      description: "برامج تدريبية متطورة ومعتمدة في مجال السلامة الهندسية لتطوير قدرات الفرق والمهندسين مع شهادات معتمدة دولياً.",
      longDescription: `نقدم برامج تدريبية شاملة ومتطورة في مجال السلامة الهندسية مصممة خصيصاً لتطوير قدرات المهندسين والفنيين والعاملين.

      • برامج تدريبية معتمدة دولياً
      • مدربون خبراء ومتخصصون
      • شهادات معتمدة ومعترف بها
      • تدريب عملي وتطبيقي متقدم
      • متابعة ما بعد التدريب`,
      features: [
        "برامج تدريبية معتمدة دولياً",
        "مدربون خبراء ومتخصصون",
        "شهادات معتمدة ومعترف بها",
        "تدريب عملي وتطبيقي متقدم",
        "متابعة ما بعد التدريب",
        "منصة تعلم إلكترونية تفاعلية"
      ],
      benefits: [
        "تطوير مهارات السلامة المهنية",
        "زيادة الوعي بالمخاطر والسلامة",
        "تحسين أداء الفرق والعاملين",
        "تقليل الحوادث والإصابات",
        "امتثال لمتطلبات السلامة",
        "تحسين سمعة الشركة"
      ],
      process: [
        { step: "01", title: "تقييم الاحتياجات", description: "تحديد احتياجات التدريب للفرق" },
        { step: "02", title: "تصميم البرنامج", description: "تصميم برنامج تدريبي مخصص" },
        { step: "03", title: "التدريب العملي", description: "تنفيذ البرنامج التدريبي" },
        { step: "04", title: "التقييم والشهادات", description: "تقييم الأداء وتسليم الشهادات" },
        { step: "05", title: "المتابعة المستمرة", description: "متابعة التطبيق والتحسين" }
      ],
      stats: { trainees: "1000+", satisfaction: "99%", experience: "10+ سنة" },
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
      color: "text-success",
      bgGradient: "from-success/10 to-success-glow/5"
    }
  };

  const service = servicesData[serviceId as keyof typeof servicesData];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-muted-foreground mb-4">الخدمة غير موجودة</h1>
          <Link to="/services">
            <Button>العودة للخدمات</Button>
          </Link>
        </div>
      </div>
    );
  }

  const ServiceIcon = service.icon;

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6`}>
              <ServiceIcon className={`w-10 h-10 ${service.color}`} />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">نظرة شاملة على الخدمة</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                {service.longDescription.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">المميزات الرئيسية</h3>
                <div className="space-y-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3 rtl:space-x-reverse">
                      <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">الفوائد والنتائج</h3>
                <div className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3 rtl:space-x-reverse">
                      <Star className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">عملية العمل</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              نتبع منهجية علمية ومنظمة لضمان تقديم أفضل النتائج
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {service.process.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>

                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-primary/20 -z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {Object.entries(service.stats).map(([key, value], index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
                <div className="text-3xl font-bold text-primary-foreground mb-2">{value}</div>
                <div className="text-primary-foreground/80">
                  {key === 'projects' && 'مشروع مكتمل'}
                  {key === 'satisfaction' && 'رضا العملاء'}
                  {key === 'experience' && 'سنوات الخبرة'}
                  {key === 'trainees' && 'متدرب'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              هل تحتاج لهذه الخدمة؟
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              تواصل معنا اليوم للحصول على استشارة مجانية ومناقشة متطلبات مشروعك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="btn-accent">
                  احصل على استشارة مجانية
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 ms-2" />
                  العودة للخدمات
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;