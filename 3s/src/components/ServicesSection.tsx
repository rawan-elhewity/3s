import { ArrowLeft, Sparkles, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import serviceInspection from "@/assets/service-inspection.jpg";
import serviceConsulting from "@/assets/service-consulting.jpg";
import serviceTraining from "@/assets/service-training.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: "تقييم السلامة الهندسية",
      description: "تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية مع تقارير مفصلة وتوصيات عملية متطورة باستخدام أحدث التقنيات العالمية.",
      image: serviceInspection,
      features: ["فحص شامل للهياكل", "تقييم المخاطر المتقدم", "تقارير تفصيلية ذكية", "توصيات عملية مخصصة"],
      icon: Shield,
      color: "text-primary",
      bgGradient: "from-primary/10 to-primary-glow/5"
    },
    {
      title: "الاستشارات الهندسية المتقدمة",
      description: "استشارات متخصصة في مجال السلامة الهندسية من فريق من الخبراء المعتمدين دولياً مع حلول مبتكرة ومخصصة لكل مشروع.",
      image: serviceConsulting,
      features: ["استشارات متخصصة عالية الجودة", "خبراء معتمدون عالمياً", "حلول مبتكرة ومتطورة", "متابعة مستمرة ودعم شامل"],
      icon: Sparkles,
      color: "text-accent",
      bgGradient: "from-accent/10 to-accent-glow/5"
    },
    {
      title: "التدريب والتطوير المهني",
      description: "برامج تدريبية شاملة ومتطورة لتطوير قدرات فرق العمل في مجال السلامة الهندسية والمهنية مع شهادات معتمدة دولياً.",
      image: serviceTraining,
      features: ["برامج معتمدة دولياً", "تدريب عملي متطور", "شهادات دولية معترف بها", "متابعة التطوير المستمر"],
      icon: Zap,
      color: "text-success",
      bgGradient: "from-success/10 to-success/5"
    }
  ];

  return (
    <section className="py-24 bg-subtle-gradient relative overflow-hidden" dir="rtl">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-fade-in">
          <div className="inline-flex items-center bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-8 text-primary font-semibold animate-bounce-in">
            <Sparkles className="w-5 h-5 ml-2 animate-pulse" />
            <span className="font-arabic">خدماتنا المتميزة والمتطورة</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-8 font-arabic-heading">
            خدماتنا المتخصصة في
            <span className="block text-primary bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
              السلامة الهندسية
            </span>
          </h2>
          
          <p className="text-2xl text-muted-foreground leading-relaxed font-arabic">
            نقدم مجموعة شاملة من الخدمات المتخصصة في مجال السلامة الهندسية 
            لضمان أعلى معايير الجودة والأمان في مشاريعكم باستخدام أحدث التقنيات العالمية
          </p>
        </div>

        {/* Enhanced Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="card-professional interactive-card group overflow-hidden border-2 hover:border-primary/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                {/* Floating Icon */}
                <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-xl">
                  <service.icon className={`w-8 h-8 ${service.color}`} />
                </div>

                {/* Service Badge */}
                <div className="absolute bottom-6 right-6 bg-luxury text-white px-4 py-2 rounded-full text-sm font-semibold font-arabic opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  خدمة متميزة
                </div>
              </div>
              
              <CardContent className="p-8 space-y-6 relative">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl`}></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-4 font-arabic-heading">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 font-arabic text-lg">
                    {service.description}
                  </p>

                  {/* Enhanced Features List */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors duration-300 animate-fade-in" style={{ animationDelay: `${featureIndex * 0.1}s` }}>
                        <div className="w-3 h-3 bg-gradient-to-r from-accent to-accent-glow rounded-full ml-4 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                        <span className="font-arabic font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 h-12 text-lg font-arabic font-semibold hover:scale-105"
                  >
                    <span>تعرف على المزيد</span>
                    <ArrowLeft className="w-5 h-5 me-3 group-hover:translate-x-2 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center mt-20 animate-bounce-in">
          <div className="bg-hero rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 animate-pulse"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4 font-arabic-heading">
                هل تحتاج إلى خدمة مخصصة؟
              </h3>
              <p className="text-primary-foreground/90 mb-8 text-xl font-arabic">
                نقدم حلولاً مخصصة تناسب احتياجاتك الخاصة
              </p>
              <Link to="/services">
                <Button className="btn-accent text-xl px-12 py-4 h-auto hover:scale-110 transition-all duration-500">
                  <span className="font-arabic font-bold">عرض جميع الخدمات</span>
                  <ArrowLeft className="w-6 h-6 mr-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;