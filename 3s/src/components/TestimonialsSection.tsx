import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "أحمد محمد السالم",
      position: "مدير المشاريع",
      company: "شركة البناء المتطور",
      rating: 5,
      content: "شركة 3S قدمت لنا خدمات استثنائية في تقييم السلامة الهندسية لمشروعنا الكبير. فريقهم محترف ومتمكن، والتقارير كانت شاملة ومفصلة. أنصح بالتعامل معهم بقوة.",
      avatar: "AS"
    },
    {
      name: "فاطمة عبد الرحمن",
      position: "مهندسة مشاريع",
      company: "مجموعة الإنشاءات الحديثة",
      rating: 5,
      content: "تجربة رائعة مع فريق 3S. الخبرة والاحترافية واضحة في كل تفصيل. ساعدونا في تحسين معايير السلامة بشكل كبير وكانوا متعاونين جداً طوال فترة المشروع.",
      avatar: "FA"
    },
    {
      name: "خالد العتيبي",
      position: "المدير التنفيذي",
      company: "شركة التطوير العقاري الشامل",
      rating: 5,
      content: "لقد تعاملنا مع شركة 3S في عدة مشاريع، وفي كل مرة نحصل على نفس المستوى العالي من الجودة والاحترافية. هم شريك موثوق وأساسي في نجاح مشاريعنا.",
      avatar: "KA"
    }
  ];

  return (
    <section className="py-20 bg-background" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ماذا يقول عملاؤنا؟
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            نفخر بثقة عملائنا وآرائهم الإيجابية حول خدماتنا المتميزة
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="card-professional relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              <CardContent className="p-8 space-y-6 relative z-10">
                {/* Rating Stars */}
                <div className="flex space-x-1 rtl:space-x-reverse">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.content}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-4 rtl:space-x-reverse border-t border-border pt-6">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-hero rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-semibold text-sm">
                      {testimonial.avatar}
                    </span>
                  </div>

                  {/* Client Details */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </p>
                    <p className="text-xs text-primary font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-bounce-in">
          <div className="bg-hero rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              انضم إلى قائمة عملائنا الراضين
            </h3>
            <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              احصل على استشارة مجانية واكتشف كيف يمكننا مساعدتك في تحقيق أعلى معايير السلامة لمشروعك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <button className="btn-accent">
                  احصل على استشارة مجانية
                </button>
              </Link>
              <Link to="/contact">
                <button className="border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary px-6 py-3 rounded-lg font-medium transition-all duration-300">
                  تواصل معنا الآن
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;