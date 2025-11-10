import { useState, useEffect } from "react";
import { Calendar, ArrowLeft, User, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { apiService } from "@/lib/api";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = async () => {
    try {
      setLoading(true);
      const response = await apiService.getBlogPosts();
      if (response.status === 'success' && response.data) {
        // فلترة المقالات لإظهار المرئية فقط
        const visiblePosts = response.data.filter(post => post.visible !== false);
        setBlogPosts(visiblePosts);
      }
    } catch (err) {
      console.error('Error loading blog posts:', err);
      setError('فشل في تحميل المقالات');
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "جميع المقالات",
    "السلامة الهندسية",
    "تقييم المخاطر",
    "التقنيات الحديثة",
    "السلامة الطبية",
    "التدريب والتطوير",
    "البيئة والاستدامة"
  ];

  const recentPosts = (blogPosts || []).slice(0, 3);

  const filteredPosts = (blogPosts || []).filter(post => {
    const matchesSearch = post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "جميع المقالات" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              <span className="text-accent">المدونة</span> المتخصصة
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              اكتشف أحدث المقالات والأبحاث في مجال السلامة الهندسية من خبرائنا المعتمدين
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Search */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">البحث في المدونة</h3>
                <div className="relative">
                  <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ابحث في المقالات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </Card>

              {/* Categories */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">التصنيفات</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-right p-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </Card>

              {/* Recent Posts */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">أحدث المقالات</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="border-b border-border pb-4 last:border-b-0">
                      <h4 className="font-medium text-sm mb-2 line-clamp-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 ml-1" />
                        {formatDate(post.date)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Tags */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">الوسوم الشائعة</h3>
                <div className="flex flex-wrap gap-2">
                  {["سلامة", "إنشاءات", "مخاطر", "تقييم", "تدريب", "تقنيات", "بيئة"].map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                  {selectedCategory === "جميع المقالات" ? "جميع المقالات" : selectedCategory}
                  <span className="text-muted-foreground text-lg mr-2">
                    ({filteredPosts.length} مقالة)
                  </span>
                </h2>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">مرتب حسب التاريخ</span>
                  {/* Debug buttons */}
                  <button 
                    onClick={() => {
                      const stored = localStorage.getItem('3s_blog_posts');
                      console.log('Stored blog posts:', stored ? JSON.parse(stored) : 'None');
                    }}
                    className="text-xs bg-blue-500 text-white px-2 py-1 rounded mr-2"
                  >
                    Debug
                  </button>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('3s_blog_posts');
                      window.location.reload();
                    }}
                    className="text-xs bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post, index) => (
                  <Card
                    key={post.id}
                    className="card-professional card-hover group overflow-hidden animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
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

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {(post.tags || []).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Read More Button */}
                      <Link to={`/blog/${post.slug || post.id}`}>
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

              {/* No Results */}
              {filteredPosts.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-bold text-muted-foreground mb-2">لا توجد نتائج</h3>
                  <p className="text-muted-foreground">جرب تغيير معايير البحث أو التصفية</p>
                </div>
              )}

              {/* Load More Button */}
              {filteredPosts.length > 0 && (
                <div className="text-center mt-12">
                  <Button className="btn-primary">
                    عرض المزيد من المقالات
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;