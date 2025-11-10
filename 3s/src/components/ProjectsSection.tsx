import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "برج الرياض التجاري",
      category: "مباني تجارية",
      description: "تقييم شامل للسلامة الهندسية لمجمع تجاري متعدد الطوابق في قلب مدينة الرياض",
      image: project1,
      client: "شركة التطوير العقاري",
      duration: "6 أشهر",
      status: "مكتمل"
    },
    {
      title: "مصنع البتروكيماويات",
      category: "صناعي",
      description: "استشارات السلامة الصناعية وتقييم المخاطر لمجمع صناعي للبتروكيماويات",
      image: project2,
      client: "الشركة السعودية للصناعات الأساسية",
      duration: "12 شهر",
      status: "مكتمل"
    },
    {
      title: "مول الحياة التجاري",
      category: "مراكز تسوق",
      description: "تصميم وتنفيذ أنظمة السلامة المتطورة لمركز تسوق عملاق",
      image: project3,
      client: "مجموعة الفيصلية",
      duration: "8 أشهر",
      status: "قيد التنفيذ"
    }
  ];

  return (
    <section className="py-20 bg-subtle-gradient" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            مشاريعنا المميزة
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            نفخر بإنجازاتنا في مجال السلامة الهندسية عبر مجموعة متنوعة من المشاريع الرائدة
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="card-professional card-hover group overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'مكتمل' 
                    ? 'bg-success text-success-foreground' 
                    : 'bg-accent text-accent-foreground'
                }`}>
                  {project.status}
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {project.category}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <ExternalLink className="w-4 h-4 ms-2" />
                    عرض التفاصيل
                  </Button>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Project Details */}
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>العميل:</span>
                      <span className="font-medium text-end">{project.client}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>المدة:</span>
                      <span className="font-medium text-end">{project.duration}</span>
                    </div>
                  </div>

                {/* Action Button */}
                <Button 
                  variant="ghost" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 mt-4"
                >
                  قراءة دراسة الحالة
                  <ArrowLeft className="w-4 h-4 me-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-bounce-in">
          <Link to="/projects">
            <Button className="btn-hero text-lg px-8 py-4 h-auto">
              عرض جميع المشاريع
              <ArrowLeft className="w-5 h-5 me-3" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;