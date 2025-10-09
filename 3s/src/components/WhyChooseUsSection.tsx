import { Shield, Award, Users, Clock, CheckCircle, Target, Star, Zap, Trophy } from "lucide-react";

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Shield,
      title: "خبرة موثوقة ومتقدمة",
      description: "أكثر من 15 عاماً من الخبرة المتخصصة في مجال السلامة الهندسية مع سجل حافل من النجاحات والإنجازات المتميزة في جميع أنحاء المملكة.",
      stats: "15+ سنة خبرة",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Award,
      title: "شهادات دولية معتمدة",
      description: "فريق معتمد من أفضل المؤسسات الدولية المتخصصة في السلامة الهندسية والجودة مع شهادات من أرقى المؤسسات العالمية.",
      stats: "معتمدون دولياً",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: Users,
      title: "فريق متخصص ومؤهل",
      description: "فريق من أفضل المهندسين والخبراء المتخصصين في السلامة الهندسية والتقييم الفني مع خبرات متنوعة وعميقة في المجال.",
      stats: "50+ خبير",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      icon: Clock,
      title: "خدمة سريعة ودقيقة",
      description: "نلتزم بتقديم خدماتنا في الوقت المحدد مع الحفاظ على أعلى معايير الجودة والدقة والاهتمام بأدق التفاصيل.",
      stats: "التسليم في الوقت",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      icon: CheckCircle,
      title: "ضمان الجودة الشامل",
      description: "نضمن جودة خدماتنا مع متابعة مستمرة وضمان شامل على جميع أعمالنا وتقاريرنا مع خدمة ما بعد البيع المتميزة.",
      stats: "ضمان شامل",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Target,
      title: "حلول مخصصة ومبتكرة",
      description: "نقدم حلولاً مخصصة تناسب احتياجات كل مشروع مع مراعاة الخصوصيات والمتطلبات الفريدة واستخدام أحدث التقنيات.",
      stats: "حلول مخصصة",
      color: "text-accent",
      bgColor: "bg-accent/10"
    }
  ];

  const achievements = [
    { icon: Trophy, value: "500+", label: "مشروع مكتمل بنجاح", color: "text-accent" },
    { icon: Star, value: "100+", label: "عميل راضي ومميز", color: "text-success" },
    { icon: Zap, value: "15+", label: "سنوات خبرة متراكمة", color: "text-primary" },
    { icon: Shield, value: "24/7", label: "دعم فني متواصل", color: "text-warning" },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden" dir="rtl">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.1)_0%,transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-fade-in">
          <div className="inline-flex items-center bg-accent/10 border border-accent/20 rounded-full px-6 py-3 mb-8 text-accent font-semibold animate-bounce-in">
            <Star className="w-5 h-5 ml-2 animate-pulse" />
            <span className="font-arabic">لماذا نحن الخيار الأمثل؟</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-8 font-arabic-heading">
            لماذا تختار شركة 
            <span className="block text-primary bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
              3S للسلامة الهندسية؟
            </span>
          </h2>
          
          <p className="text-2xl text-muted-foreground leading-relaxed font-arabic">
            نتميز بخبرتنا الواسعة وفريقنا المتخصص وحرصنا على تقديم أعلى معايير الجودة والسلامة
            مع الاهتمام بأدق التفاصيل واستخدام أحدث التقنيات العالمية
          </p>
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-card rounded-2xl p-10 border-2 border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl interactive-card animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10`}></div>
              
              {/* Enhanced Icon */}
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-hero rounded-2xl flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  <feature.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-3 -right-3 bg-accent text-accent-foreground text-sm font-bold px-3 py-1 rounded-full animate-bounce-in group-hover:scale-110 transition-transform duration-300">
                  {feature.stats}
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-accent/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" style={{ animationDelay: "0.5s" }}></div>
              </div>

              {/* Enhanced Content */}
              <div className="space-y-6 relative z-10">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 font-arabic-heading">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg font-arabic group-hover:text-foreground transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Enhanced Bottom Stats */}
        <div className="bg-hero rounded-3xl p-12 md:p-16 text-center animate-bounce-in relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:30px_30px] opacity-20"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-bold text-primary-foreground mb-4 font-arabic-heading">
              إنجازاتنا تتحدث عن نفسها
            </h3>
            <p className="text-primary-foreground/90 mb-12 text-xl font-arabic">
              أرقام تعكس مستوى الثقة والجودة التي نقدمها
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="text-white group hover:scale-110 transition-all duration-500 animate-scale-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="mb-4">
                    <achievement.icon className={`w-12 h-12 mx-auto ${achievement.color} group-hover:scale-125 transition-transform duration-300`} />
                  </div>
                  <div className="text-5xl font-bold text-accent mb-2 font-arabic-heading group-hover:text-accent-glow transition-colors duration-300">
                    {achievement.value}
                  </div>
                  <div className="text-primary-foreground/90 font-arabic text-lg">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;