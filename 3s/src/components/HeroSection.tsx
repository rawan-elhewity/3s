import { ArrowLeft, Shield, Award, Users, Star, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  const stats = [
    { icon: Shield, value: "15+", label: "سنوات الخبرة", color: "text-accent" },
    { icon: Award, value: "500+", label: "مشروع مكتمل", color: "text-success" },
    { icon: Users, value: "100+", label: "عميل راضي", color: "text-primary" },
  ];

  const floatingElements = [
    { icon: Star, top: "10%", left: "10%", delay: "0s" },
    { icon: Zap, top: "20%", right: "15%", delay: "2s" },
    { icon: TrendingUp, bottom: "30%", left: "5%", delay: "4s" },
  ];

  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-hero" dir="rtl">
      {/* Enhanced Background Image with Multiple Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-primary/80 to-slate-900/90"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-primary/30"></div>
      </div>

      {/* Floating Background Elements */}
      {floatingElements.map((element, index) => (
        <div 
          key={index}
          className="absolute opacity-10 floating-element"
          style={{
            top: element.top,
            left: element.left,
            right: element.right,
            bottom: element.bottom,
            animationDelay: element.delay
          }}
        >
          <element.icon className="w-20 h-20 text-accent" />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-white space-y-10 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 text-accent font-semibold animate-bounce-in">
                <Shield className="w-5 h-5 ml-2 animate-pulse" />
                <span className="font-arabic">الأفضل في السلامة الهندسية</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold leading-tight font-arabic-heading text-start">
                نضمن سلامة
                <span className="block text-accent bg-gradient-to-l from-accent to-accent-glow bg-clip-text text-transparent animate-pulse">
                  مشاريعكم الهندسية
                </span>
                <span className="block text-4xl md:text-5xl text-white/90 mt-4">
                  بأحدث التقنيات العالمية
                </span>
              </h1>
              
              <p className="text-2xl text-slate-200 leading-relaxed max-w-3xl font-arabic">
                شركة <span className="text-accent font-bold">3S</span> للسلامة الهندسية - شريكك المثالي في ضمان أعلى معايير السلامة 
                والجودة لجميع المشاريع الهندسية والإنشائية باستخدام أحدث التقنيات العالمية
              </p>
            </div>

            {/* Enhanced Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6">
              <Button className="btn-hero text-xl px-12 py-6 h-auto group">
                <span className="font-arabic font-bold">احصل على استشارة مجانية</span>
                <ArrowLeft className="w-6 h-6 me-4 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Link to="/services">
                <Button 
                  variant="outline" 
                  className="border-3 border-white text-white bg-white/10 backdrop-blur-md hover:bg-white hover:text-slate-900 text-xl px-12 py-6 h-auto transition-all duration-500 hover:scale-110 hover:rotate-1"
                >
                  <span className="font-arabic font-bold">تعرف على خدماتنا</span>
                </Button>
              </Link>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="pt-10">
              <p className="text-lg text-slate-300 mb-6 font-arabic">معتمدون من قبل أكثر من 100 شركة رائدة</p>
              <div className="flex items-center gap-8">
                {[1, 2, 3].map((item) => (
                  <div 
                    key={item}
                    className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all duration-500 hover:scale-110 hover:rotate-12 interactive-card"
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Stats Cards */}
          <div className="space-y-8 animate-slide-up">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-500 hover:scale-110 hover:rotate-2 interactive-card pulse-glow"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center gap-6">
                  <div className="bg-accent/20 backdrop-blur-md rounded-2xl p-4 group-hover:bg-accent/30 transition-all duration-300">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-white font-arabic-heading animate-scale-up">
                      {stat.value}
                    </div>
                    <div className="text-xl text-slate-200 font-arabic">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Additional Decorative Card */}
            <div className="bg-luxury rounded-2xl p-8 text-center interactive-card">
              <div className="text-3xl font-bold text-white mb-2 font-arabic-heading">24/7</div>
              <div className="text-white/90 font-arabic">دعم فني متواصل</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
      
      {/* Animated Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:50px_50px] animate-pulse"></div>
      </div>
    </section>
  );
};

export default HeroSection;