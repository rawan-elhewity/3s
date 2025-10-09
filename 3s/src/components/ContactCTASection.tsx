import { Phone, Mail, MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactCTASection = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا",
      description: "تواصل معنا مباشرة",
      value: "+966 11 123 4567",
      action: "tel:+966111234567"
    },
    {
      icon: Mail,
      title: "راسلنا",
      description: "أرسل لنا استفسارك",
      value: "info@3s-safety.com",
      action: "mailto:info@3s-safety.com"
    },
    {
      icon: MessageCircle,
      title: "واتساب",
      description: "تواصل سريع ومباشر",
      value: "تواصل عبر واتساب",
      action: "https://wa.me/966111234567"
    },
    {
      icon: Calendar,
      title: "احجز موعد",
      description: "استشارة مجانية",
      value: "احجز استشارتك",
      action: "#consultation"
    }
  ];

  return (
    <section className="py-20 bg-hero relative overflow-hidden" dir="rtl">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent/15 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            هل لديك مشروع؟ <span className="text-accent">تواصل معنا!</span>
          </h2>
          <p className="text-xl text-primary-foreground/80 leading-relaxed">
            احصل على استشارة مجانية من خبرائنا واكتشف كيف يمكننا مساعدتك في تحقيق أعلى معايير السلامة
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.action}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-slide-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-accent/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                <method.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                {method.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm mb-3">
                {method.description}
              </p>
              <p className="text-accent font-medium text-sm">
                {method.value}
              </p>
            </a>
          ))}
        </div>

        {/* Main CTA */}
        <div className="text-center animate-bounce-in">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-12 inline-block">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              استشارة مجانية لمدة 30 دقيقة
            </h3>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl">
              احجز استشارة مجانية مع خبرائنا لمناقشة متطلبات مشروعك والحصول على تقييم أولي شامل
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-accent text-lg px-8 py-4 h-auto">
                <Calendar className="w-5 h-5 ms-3" />
                احجز استشارة مجانية
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary text-lg px-8 py-4 h-auto transition-all duration-300"
              >
                <Phone className="w-5 h-5 ms-3" />
                اتصل بنا الآن
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 rtl:md:space-x-reverse text-primary-foreground/70">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>استجابة خلال 24 ساعة</span>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>استشارة مجانية بدون التزام</span>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>خبراء معتمدون دولياً</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTASection;