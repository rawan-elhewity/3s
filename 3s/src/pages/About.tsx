import { Shield, Award, Users, Target, CheckCircle, Star, Building, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const stats = [
    { number: "15+", label: "سنة خبرة", icon: Award },
    { number: "500+", label: "مشروع مكتمل", icon: Building },
    { number: "50+", label: "خبير متخصص", icon: Users },
    { number: "98%", label: "رضا العملاء", icon: Star },
  ];

  const values = [
    {
      icon: Shield,
      title: "الأمان والجودة",
      description: "نضع السلامة والجودة في المقدمة في جميع مشاريعنا ونلتزم بأعلى المعايير الدولية."
    },
    {
      icon: Target,
      title: "الدقة والاحترافية",
      description: "نقدم خدمات دقيقة ومتخصصة تلبي احتياجات عملائنا بأعلى مستوى من الاحترافية."
    },
    {
      icon: Globe,
      title: "الريادة والابتكار",
      description: "نسعى لتطبيق أحدث التقنيات والحلول المبتكرة في مجال السلامة الهندسية."
    },
    {
      icon: CheckCircle,
      title: "الالتزام والثقة",
      description: "نلتزم بمواعيدنا ووعودنا ونبني علاقات طويلة الأمد مع عملائنا."
    }
  ];

  const team = [
    {
      name: "م. أحمد السعيد",
      position: "المدير التنفيذي",
      experience: "20 سنة خبرة",
      specialization: "السلامة الهندسية"
    },
    {
      name: "م. فاطمة النوري",
      position: "مدير العمليات",
      experience: "15 سنة خبرة",
      specialization: "تقييم المخاطر"
    },
    {
      name: "م. محمد الأحمد",
      position: "رئيس قسم التدريب",
      experience: "12 سنة خبرة",
      specialization: "التطوير المهني"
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
              عن <span className="text-accent">شركة 3S</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              رواد في مجال السلامة الهندسية منذ أكثر من 15 عاماً، نقدم حلولاً متطورة ومتخصصة لضمان أعلى معايير السلامة في المشاريع الهندسية والإنشائية
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-6">قصتنا</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                بدأت رحلتنا في عام 2009 برؤية واضحة: تقديم خدمات السلامة الهندسية بأعلى المعايير العالمية
              </p>
            </div>
            
            <div className="prose prose-lg max-w-none text-right">
              <p className="text-lg leading-relaxed mb-6">
                تأسست شركة 3S للسلامة الهندسية على يد مجموعة من الخبراء المتخصصين في مجال السلامة الهندسية والتقييم الفني. منذ البداية، كان هدفنا واضحاً: تقديم خدمات متميزة تضمن سلامة المشاريع والأشخاص.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                على مدار السنوات، نمت الشركة لتصبح واحدة من الشركات الرائدة في المملكة العربية السعودية في مجال السلامة الهندسية. نفخر بفريقنا المتخصص الذي يضم أكثر من 50 خبيراً معتمداً دولياً.
              </p>
              <p className="text-lg leading-relaxed">
                اليوم، نواصل مسيرتنا في تطوير وتحسين خدماتنا، مستخدمين أحدث التقنيات والمعايير العالمية لضمان تقديم أفضل الحلول لعملائنا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">قيمنا</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              نؤمن بمجموعة من القيم الأساسية التي توجه عملنا وتحدد هويتنا المهنية
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">فريق القيادة</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              يقود شركتنا فريق من الخبراء المتخصصين ذوي الخبرة الواسعة في مجال السلامة الهندسية
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{member.name}</h3>
                  <p className="text-accent font-semibold mb-2">{member.position}</p>
                  <p className="text-muted-foreground mb-2">{member.experience}</p>
                  <p className="text-sm text-muted-foreground">{member.specialization}</p>
                </CardContent>
              </Card>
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
              هل تريد معرفة المزيد؟
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              تواصل معنا اليوم واكتشف كيف يمكننا مساعدتك في تحقيق أعلى معايير السلامة
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-accent text-lg px-8 py-4 h-auto">
                تواصل معنا
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary text-lg px-8 py-4 h-auto"
              >
                تصفح خدماتنا
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;