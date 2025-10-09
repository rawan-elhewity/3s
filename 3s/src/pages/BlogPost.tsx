import { useParams, Link } from "react-router-dom";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const BlogPost = () => {
  const { postId } = useParams();

  // Mock blog post data - in real app this would come from API
  const blogPosts = {
    "safety-engineering-importance": {
      id: "safety-engineering-importance",
      title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
      excerpt: "تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية لضمان سلامة العاملين والمباني.",
      content: `
        <h2>المقدمة</h2>
        <p>تعتبر السلامة الهندسية أحد أهم الجوانب في أي مشروع إنشائي حديث. فهي لا تتعلق فقط بحماية العاملين والممتلكات، بل تمتد لتشمل الاستدامة البيئية والامتثال للمعايير الدولية.</p>

        <h2>أهمية السلامة في المشاريع الإنشائية</h2>
        <p>تشير الإحصائيات العالمية إلى أن نسبة كبيرة من الحوادث في مواقع البناء تحدث بسبب إهمال الإجراءات الوقائية. لذلك، أصبحت السلامة الهندسية جزءاً أساسياً من تخطيط وتنفيذ أي مشروع.</p>

        <h3>الفوائد الرئيسية لتطبيق معايير السلامة:</h3>
        <ul>
          <li>تقليل عدد الحوادث والإصابات</li>
          <li>توفير التكاليف طويلة الأمد</li>
          <li>تحسين سمعة الشركة</li>
          <li>الامتثال للقوانين والمعايير</li>
          <li>زيادة الإنتاجية والكفاءة</li>
        </ul>

        <h2>أحدث التقنيات في السلامة الهندسية</h2>
        <p>مع تطور التكنولوجيا، أصبحت هناك أدوات حديثة تساعد في تعزيز السلامة في مواقع البناء:</p>

        <h3>1. أنظمة الرصد الإلكتروني</h3>
        <p>تستخدم أجهزة الاستشعار والكاميرات لمراقبة النشاط في الموقع وتحذير العاملين من المخاطر المحتملة.</p>

        <h3>2. الواقع المعزز (AR)</h3>
        <p>يساعد في تدريب العاملين من خلال محاكاة المخاطر قبل حدوثها فعلياً.</p>

        <h3>3. الذكاء الاصطناعي</h3>
        <p>يحلل البيانات للتنبؤ بالمخاطر وتحسين الإجراءات الوقائية.</p>

        <h2>خاتمة</h2>
        <p>في النهاية، الاستثمار في السلامة الهندسية ليس تكلفة إضافية، بل هو استثمار في المستقبل. الشركات التي تولي السلامة أولوية ستحقق نجاحاً أكبر وستكون قادرة على المنافسة في السوق.</p>
      `,
      date: "2024-01-15",
      author: "م. أحمد السعيد",
      category: "السلامة الهندسية",
      readTime: "5 دقائق",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop",
      tags: ["سلامة", "إنشاءات", "معايير"],
      relatedPosts: [
        {
          id: "risk-assessment-guide",
          title: "دليل شامل لتقييم المخاطر في المباني التجارية",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop"
        },
        {
          id: "modern-inspection-tech",
          title: "التقنيات الحديثة في فحص المباني والهياكل",
          image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&h=200&fit=crop"
        }
      ]
    }
  };

  const post = blogPosts[postId as keyof typeof blogPosts];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-muted-foreground mb-4">المقالة غير موجودة</h1>
          <Link to="/blog">
            <Button>العودة للمدونة</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const shareUrl = window.location.href;
  const shareText = `اقرأ هذا المقال: ${post.title}`;

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Badge variant="secondary" className="text-sm">
                {post.category}
              </Badge>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              {post.title}
            </h1>

            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-center gap-6 text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{formatDate(post.date)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Featured Image */}
                <div className="mb-8">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                    loading="lazy"
                  />
                </div>

                {/* Article Content */}
                <div
                  className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-ul:text-muted-foreground prose-li:text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="w-5 h-5 text-primary" />
                    <span className="font-semibold">الوسوم:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Share Buttons */}
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">مشاركة المقالة:</span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')}
                      >
                        <Facebook className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank')}
                      >
                        <Twitter className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')}
                      >
                        <Linkedin className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Author Info */}
                <Card className="mb-6">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{post.author}</h3>
                    <p className="text-sm text-muted-foreground">خبير في السلامة الهندسية</p>
                  </CardContent>
                </Card>

                {/* Related Posts */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">مقالات ذات صلة</h3>
                    <div className="space-y-4">
                      {post.relatedPosts.map((relatedPost) => (
                        <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`}>
                          <div className="group cursor-pointer">
                            <img
                              src={relatedPost.image}
                              alt={relatedPost.title}
                              className="w-full h-20 object-cover rounded-lg mb-2 group-hover:scale-105 transition-transform"
                              loading="lazy"
                            />
                            <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                              {relatedPost.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Link to="/blog">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 ms-2" />
                العودة للمدونة
              </Button>
            </Link>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                المقالة السابقة
              </Button>
              <Button variant="outline" size="sm">
                المقالة التالية
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;