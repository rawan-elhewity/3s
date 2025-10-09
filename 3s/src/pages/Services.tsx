import { Shield, Sparkles, GraduationCap, CheckCircle, ArrowLeft, Star, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Services = () => {
  const mainServices = [
    {
      id: "safety-assessment",
      title: "تقييم السلامة الهندسية",
      description: "تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية مع تقارير مفصلة وتوصيات عملية متطورة باستخدام أحدث التقنيات العالمية.",
      icon: Shield,
      features: [
        "فحص شامل للهياكل الإنشائية",
        "تقييم المخاطر المتقدم والتحليل الفني",
        "تقارير تفصيلية ذكية ومخصصة",
        "توصيات عملية قابلة للتطبيق",
        "متابعة دورية وتقييم مستمر"
      ],
      color: "text-primary",
      bgGradient: "from-primary/10 to-primary-glow/5",
      stats: { projects: "200+", satisfaction: "98%" }
    },
    {
      id: "safety-consulting",
      title: "الاستشارات الهندسية المتقدمة",
      description: "استشارات متخصصة في مجال السلامة الهندسية من فريق من الخبراء المعتمدين دولياً مع حلول مبتكرة ومخصصة لكل مشروع.",
      icon: Sparkles,
      features: [
        "استشارات متخصصة عالية الجودة",
        "خبراء معتمدون عالمياً ومحلياً",
        "حلول مبتكرة ومتطورة تقنياً",
        "متابعة مستمرة ودعم شامل",
        "تخطيط استراتيجي للسلامة"
      ],
      color: "text-accent",
      bgGradient: "from-accent/10 to-accent-glow/5",
      stats: { projects: "150+", satisfaction: "96%" }
    },
    {
      id: "training",
      title: "التدريب والتطوير المهني",
      description: "برامج تدريبية متطورة ومعتمدة في مجال السلامة الهندسية لتطوير قدرات الفرق والمهندسين مع شهادات معتمدة دولياً.",
      icon: GraduationCap,
      features: [
        "برامج تدريبية معتمدة دولياً",
        "مدربون خبراء ومتخصصون",
        "شهادات معتمدة ومعترف بها",
        "تدريب عملي وتطبيقي متقدم",
        "متابعة ما بعد التدريب"
      ],
      color: "text-success",
      bgGradient: "from-success/10 to-success-glow/5",
      stats: { trainees: "1000+", satisfaction: "99%" }
    }
  ];

  const additionalServices = [
    {
      title: "فحص المباني والهياكل",
      description: "فحص دقيق وشامل للمباني والهياكل الإنشائية",
      icon: Shield
    },
    {
      title: "تقييم المخاطر البيئية",
      description: "تحليل وتقييم المخاطر البيئية والصحية",
      icon: CheckCircle
    },
    {
      title: "إدارة السلامة المهنية",
      description: "وضع وتطبيق أنظمة السلامة المهنية",
      icon: Users
    },
    {
      title: "الاستشارات القانونية",
      description: "استشارات قانونية متخصصة في السلامة",
      icon: Award
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "التقييم الأولي",
      description: "دراسة المشروع وتحديد المتطلبات"
    },
    {
      step: "02",
      title: "التخطيط والتصميم",
      description: "وضع خطة شاملة للسلامة"
    },
    {
      step: "03",
      title: "التنفيذ والمتابعة",
      description: "تطبيق الحلول ومتابعة النتائج"
    },
    {
      step: "04",
      title: "التقييم النهائي",
      description: "تقييم شامل وتقرير نهائي"
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              <span className="text-accent">خدماتنا</span> المتخصصة
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              نقدم مجموعة شاملة من الخدمات المتخصصة في السلامة الهندسية والاستشارات الفنية بأعلى المعايير العالمية
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">خدماتنا الرئيسية</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              نتخصص في تقديم ثلاث خدمات رئيسية تغطي جميع احتياجاتك في مجال السلامة الهندسية
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden">
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${service.bgGradient} p-8 relative`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`bg-white p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <service.icon className={`w-8 h-8 ${service.color}`} />
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">المشاريع</div>
                        <div className="text-lg font-bold text-primary">{service.stats.projects}</div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                    
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-3 rtl:space-x-reverse">
                          <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex items-center justify-between">
                      <Link to={`/services/${service.id}`}>
                        <Button className="btn-primary group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                          تفاصيل أكثر
                          <ArrowLeft className="w-4 h-4 mr-2" />
                        </Button>
                      </Link>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold">{service.stats.satisfaction}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">خدمات إضافية</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              نقدم أيضاً مجموعة من الخدمات المتخصصة الإضافية لتلبية جميع احتياجاتك
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/10 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">عملية العمل</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              نتبع منهجية علمية ومنظمة في تقديم خدماتنا لضمان أفضل النتائج
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-primary/20 -z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary-foreground mb-6">
              هل تحتاج لخدماتنا؟
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              تواصل معنا اليوم للحصول على استشارة مجانية وتقييم أولي لمشروعك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-accent text-lg px-8 py-4 h-auto">
                احصل على استشارة مجانية
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary text-lg px-8 py-4 h-auto"
              >
                تواصل معنا
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;