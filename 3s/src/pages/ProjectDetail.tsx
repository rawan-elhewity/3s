import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Building, Users, Award, CheckCircle, Star, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProjectDetail = () => {
  const { projectId } = useParams();

  // Mock project data - in real app this would come from API
  const projectsData = {
    "riyadh-commercial-complex": {
      title: "مجمع الرياض التجاري الكبير",
      category: "مباني تجارية",
      description: "تقييم شامل للسلامة الهندسية لمجمع تجاري كبير يضم أكثر من 200 محل تجاري ومكاتب إدارية على مساحة 50,000 متر مربع.",
      client: "شركة التطوير العقاري المتطور",
      duration: "8 أشهر",
      location: "الرياض، المملكة العربية السعودية",
      value: "2.5 مليون ريال",
      area: "50,000 م²",
      floors: "5 طوابق",
      rating: 4.9,
      status: "مكتمل",
      startDate: "2022-01-15",
      endDate: "2022-09-15",
      team: ["م. أحمد السعيد", "م. فاطمة النوري", "م. خالد المطيري"],
      images: [
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop"
      ],
      features: [
        "تقييم شامل للهيكل الإنشائي",
        "فحص أنظمة السلامة والإطفاء",
        "تقييم المخاطر البيئية",
        "وضع خطة الطوارئ الشاملة"
      ],
      achievements: [
        "تحسين معايير السلامة بنسبة 95%",
        "تقليل المخاطر المحتملة بنسبة 80%",
        "حصول على شهادة السلامة الدولية"
      ],
      challenges: [
        "تعقيد الهيكل المعماري الكبير",
        "تنسيق مع عدد كبير من المستأجرين",
        "تطبيق معايير السلامة أثناء التشغيل"
      ],
      solutions: [
        "تطوير نظام تقييم متدرج",
        "برنامج تدريبي شامل للمستأجرين",
        "خطة طوارئ مخصصة للمجمع"
      ]
    },
    "advanced-business-tower": {
      title: "برج الأعمال المتطور",
      category: "مباني إدارية",
      description: "استشارات هندسية متقدمة لبرج أعمال حديث يضم مكاتب شركات عالمية ومحلية مع أحدث تقنيات السلامة والأمان.",
      client: "مجموعة الاستثمار الخليجي",
      duration: "12 شهر",
      location: "جدة، المملكة العربية السعودية",
      value: "4.2 مليون ريال",
      area: "75,000 م²",
      floors: "25 طابق",
      rating: 4.8,
      status: "مكتمل",
      startDate: "2021-06-01",
      endDate: "2022-06-01",
      team: ["م. سارة الزهراني", "م. محمد الأحمد", "م. نورة السالم"],
      images: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop"
      ],
      features: [
        "تصميم أنظمة السلامة المتقدمة",
        "استشارات الأمان السيبراني",
        "تقييم المخاطر الزلزالية",
        "تدريب فرق الصيانة والأمان"
      ],
      achievements: [
        "تطبيق أحدث معايير السلامة العالمية",
        "تدريب أكثر من 200 موظف",
        "حصول على جائزة أفضل مشروع آمن"
      ],
      challenges: [
        "ارتفاع المبنى وتعقيد الأنظمة",
        "متطلبات الأمان السيبراني",
        "إدارة المخاطر أثناء الإنشاء"
      ],
      solutions: [
        "تصميم نظام أمان متكامل",
        "تدريب متخصص في الأمان السيبراني",
        "خطة إدارة مخاطر شاملة"
      ]
    },
    "king-fahd-hospital": {
      title: "مستشفى الملك فهد الجديد",
      category: "مباني صحية",
      description: "تقييم وتطوير أنظمة السلامة لمستشفى حديث يخدم أكثر من 100,000 مريض سنوياً مع أعلى معايير السلامة الطبية.",
      client: "وزارة الصحة السعودية",
      duration: "15 شهر",
      location: "الدمام، المملكة العربية السعودية",
      value: "6.8 مليون ريال",
      area: "120,000 م²",
      floors: "8 طوابق",
      rating: 5.0,
      status: "مكتمل",
      startDate: "2020-01-01",
      endDate: "2021-04-01",
      team: ["د. سارة الزهراني", "م. أحمد السعيد", "د. محمد الطيب"],
      images: [
        "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop"
      ],
      features: [
        "تقييم أنظمة التهوية الطبية",
        "فحص أنظمة الغازات الطبية",
        "تقييم السلامة الإشعاعية",
        "وضع بروتوكولات الطوارئ الطبية"
      ],
      achievements: [
        "تحقيق أعلى معايير السلامة الطبية",
        "تدريب 500+ من الكادر الطبي",
        "حصول على اعتماد دولي للسلامة"
      ],
      challenges: [
        "تعقيد الأنظمة الطبية المتخصصة",
        "الحفاظ على التشغيل أثناء التقييم",
        "تدريب كادر طبي كبير"
      ],
      solutions: [
        "جدولة زمنية مرنة للتقييم",
        "تدريب تدريجي للكادر الطبي",
        "خطة سلامة طبية شاملة"
      ]
    },
    "petrochemical-plant": {
      title: "مصنع البتروكيماويات المتقدم",
      category: "مباني صناعية",
      description: "استشارات شاملة للسلامة الصناعية لمصنع بتروكيماويات حديث مع تطبيق أعلى معايير السلامة الصناعية العالمية.",
      client: "الشركة السعودية للصناعات الأساسية",
      duration: "18 شهر",
      location: "الجبيل، المملكة العربية السعودية",
      value: "12.5 مليون ريال",
      area: "200,000 م²",
      floors: "3 طوابق",
      rating: 4.9,
      status: "قيد التنفيذ",
      startDate: "2023-01-01",
      endDate: "2024-07-01",
      team: ["م. خالد المطيري", "م. فاطمة النوري", "م. سعد الراشد"],
      images: [
        "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop"
      ],
      features: [
        "تقييم المخاطر الكيميائية",
        "تصميم أنظمة الأمان الصناعي",
        "فحص أنظمة مكافحة الحرائق",
        "وضع خطط الاستجابة للطوارئ"
      ],
      achievements: [
        "تطبيق معايير السلامة الدولية",
        "تقليل المخاطر الصناعية بنسبة 90%",
        "تدريب أكثر من 800 عامل"
      ],
      challenges: [
        "المخاطر الكيميائية العالية",
        "التشغيل المستمر للمصنع",
        "تعقيد الأنظمة الصناعية"
      ],
      solutions: [
        "تقييم مخاطر متدرج",
        "تدريب على مراحل",
        "أنظمة أمان متقدمة"
      ]
    }
  };

  const project = projectsData[projectId as keyof typeof projectsData];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-muted-foreground mb-4">المشروع غير موجود</h1>
          <Link to="/projects">
            <Button>العودة للمشاريع</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              {project.category}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              {project.title}
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Project Images */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image}
                  alt={`${project.title} - صورة ${index + 1}`}
                  className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Details */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">تفاصيل المشروع</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Building className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">العميل</p>
                          <p className="font-semibold">{project.client}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">الموقع</p>
                          <p className="font-semibold">{project.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">المدة</p>
                          <p className="font-semibold">{project.duration}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <DollarSign className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">قيمة المشروع</p>
                          <p className="font-semibold">{project.value}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Building className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">المساحة</p>
                          <p className="font-semibold">{project.area}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Star className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">التقييم</p>
                          <div className="flex items-center space-x-1 rtl:space-x-reverse">
                            <span className="font-semibold">{project.rating}</span>
                            <Star className="w-4 h-4 fill-current text-yellow-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">الخدمات المقدمة</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">الإنجازات</h3>
                  <div className="space-y-4">
                    {project.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Award className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Status */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">حالة المشروع</h3>
                  <Badge
                    variant={project.status === 'مكتمل' ? 'default' : 'secondary'}
                    className="w-full justify-center py-2"
                  >
                    {project.status}
                  </Badge>
                </CardContent>
              </Card>

              {/* Team */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">فريق المشروع</h3>
                  <div className="space-y-3">
                    {project.team.map((member, index) => (
                      <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">{member}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Challenges & Solutions */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">التحديات والحلول</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">التحديات:</h4>
                      <ul className="space-y-1">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="text-sm text-muted-foreground">• {challenge}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-2">الحلول:</h4>
                      <ul className="space-y-1">
                        {project.solutions.map((solution, index) => (
                          <li key={index} className="text-sm text-muted-foreground">• {solution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              هل لديك مشروع مشابه؟
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              نحن متخصصون في تقديم حلول السلامة الهندسية لمختلف أنواع المشاريع
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="btn-accent">
                  ابدأ مشروعك معنا
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="outline" className="border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground hover:text-primary">
                  <ArrowLeft className="w-4 h-4 ms-2" />
                  مشاريع أخرى
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;