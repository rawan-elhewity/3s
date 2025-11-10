import { Calendar, ArrowLeft, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const BlogSection = () => {
  const blogPosts = [
    {
      id: "1",
      title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
      excerpt: "تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية لضمان سلامة العاملين والمباني.",
      date: "2024-01-15",
      author: "م. أحمد السعيد",
      category: "السلامة الهندسية",
      readTime: "8 دقائق",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop"
    },
    {
      id: "2",
      title: "دليل شامل لتقييم المخاطر في المباني التجارية",
      excerpt: "خطوات عملية لتحديد وتقييم المخاطر المحتملة في المباني التجارية وكيفية وضع خطط فعالة لإدارة هذه المخاطر.",
      date: "2024-01-10",
      author: "م. فاطمة النوري",
      category: "تقييم المخاطر",
      readTime: "6 دقائق",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop"
    },
    {
      id: "3",
      title: "التقنيات الحديثة في فحص المباني والهياكل",
      excerpt: "استكشف أحدث التقنيات المستخدمة في فحص وتقييم المباني، بما في ذلك الطائرات بدون طيار والذكاء الاصطناعي.",
      date: "2024-01-05",
      author: "م. خالد المطيري",
      category: "التقنيات الحديثة",
      readTime: "7 دقائق",
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=400&fit=crop"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="py-20 bg-subtle-gradient" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            أحدث المقالات والأخبار
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            تابع أحدث التطورات في مجال السلامة الهندسية والنصائح المتخصصة من خبرائنا
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card 
              key={index}
              className="card-professional card-hover group overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Post Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {post.category}
                </div>

                {/* Read Time Badge */}
                <div className="absolute top-4 left-4 bg-white/90 text-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {post.readTime}
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Post Meta */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Post Title */}
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>

                {/* Post Excerpt */}
                <p className="text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Read More Button */}
                <Link to={`/blog/${post.id}`}>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 mt-4"
                  >
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4 me-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-bounce-in">
          <Link to="/blog">
            <Button className="btn-hero text-lg px-8 py-4 h-auto">
              عرض جميع المقالات
              <ArrowLeft className="w-5 h-5 me-3" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;