import { Calendar, MapPin, Building, Star, CheckCircle, ArrowLeft, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { apiService } from "@/lib/api";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("جميع المشاريع");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getProjects();
      // Handle both direct array and wrapped object response
      const projectsData = response.data?.projects || response.data || [];
      // فلترة المشاريع لإظهار المرئية فقط
      const visibleProjects = Array.isArray(projectsData) ? projectsData.filter(project => project.visible !== false) : [];
      setProjects(visibleProjects);
    } catch (err) {
      console.error('Error loading projects:', err);
      setError('فشل في تحميل المشاريع');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { number: "500+", label: "مشروع مكتمل", icon: Building },
    { number: "15+", label: "سنة خبرة", icon: Award },
    { number: "50+", label: "خبير متخصص", icon: Users },
    { number: "98%", label: "رضا العملاء", icon: Star },
  ];

  const categories = [
    "جميع المشاريع",
    "مباني تجارية",
    "مباني إدارية",
    "مباني صحية",
    "مباني صناعية",
    "مباني تعليمية",
    "مباني فندقية"
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === "جميع المشاريع" || project.category === selectedCategory;
    return matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">جاري تحميل المشاريع...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <p className="text-lg text-red-600 mb-4">{error}</p>
          <Button onClick={loadProjects}>إعادة المحاولة</Button>
        </div>
      </div>
    );
  }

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
              <span className="text-accent">مشاريعنا</span> المكتملة
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              اكتشف مجموعة من أبرز مشاريعنا المكتملة بنجاح في مختلف القطاعات والتي تعكس خبرتنا وتميزنا في مجال السلامة الهندسية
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

      {/* Filter Section */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`${selectedCategory === category ? 'btn-primary' : 'hover:bg-primary hover:text-primary-foreground'} transition-all duration-300`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={project.id || index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden">
                <CardContent className="p-0">
                  {/* Project Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between text-white">
                        <span className="bg-accent px-3 py-1 rounded-full text-sm font-semibold">
                          {project.category}
                        </span>
                        <div className="flex items-center space-x-1 rtl:space-x-reverse">
                          <Star className="w-4 h-4 fill-current text-yellow-400" />
                          <span className="text-sm font-semibold">{project.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'مكتمل' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-warning/10 text-warning'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Project Details */}
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                        <Building className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{project.client}</span>
                      </div>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{project.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">المدة: {project.duration}</span>
                      </div>
                    </div>

                    {/* Project Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{project.area}</div>
                        <div className="text-xs text-muted-foreground">المساحة</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{project.floors}</div>
                        <div className="text-xs text-muted-foreground">الطوابق</div>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-primary mb-3">الخدمات المقدمة:</h4>
                      <ul className="space-y-2">
                        {project.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                            <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to={`/projects/${project.slug || project.id}`}>
                      <Button className="w-full btn-primary group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                        عرض تفاصيل المشروع
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </Link>
                  </div>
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
              هل لديك مشروع مماثل؟
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              تواصل معنا اليوم لمناقشة مشروعك والحصول على استشارة مجانية من خبرائنا
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-accent text-lg px-8 py-4 h-auto">
                ابدأ مشروعك معنا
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

export default Projects;