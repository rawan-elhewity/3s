import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiService } from "@/lib/api";

const BlogPost = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        console.log('Loading post with ID/slug:', postId);
        
        // محاولة تحميل المقالة من الـ API
        const response = await apiService.getBlogPost(postId);
        console.log('API response:', response);
        
        if (response.status === 'success' && response.data) {
          setPost(response.data);
        } else {
          console.log('Post not found, trying alternative methods...');
          
          // محاولة بديلة: البحث في localStorage مباشرة
          const storedPosts = localStorage.getItem('3s_blog_posts');
          console.log('Raw localStorage data:', storedPosts);
          
          if (storedPosts) {
            const posts = JSON.parse(storedPosts);
            console.log('Parsed posts from localStorage:', posts);
            console.log('Looking for postId:', postId, 'type:', typeof postId);
            
            const foundPost = posts.find(p => {
              const idMatch = p.id.toString() === postId || p.id === Number(postId);
              const slugMatch = p.slug === postId;
              console.log(`Checking post ${p.id} (${p.title}): idMatch=${idMatch}, slugMatch=${slugMatch}`);
              return idMatch || slugMatch;
            });
            
            if (foundPost) {
              console.log('Found post in localStorage:', foundPost);
              setPost(foundPost);
              return;
            } else {
              console.log('No matching post found in localStorage');
            }
          } else {
            console.log('No posts in localStorage');
          }
          
          console.log('Post not found anywhere');
          
          // كحل أخير، إنشاء مقالة افتراضية بناءً على الـ ID
          if (postId && !isNaN(Number(postId))) {
            console.log('Creating fallback post for ID:', postId);
            const fallbackPost = {
              id: Number(postId),
              title: "مقالة جديدة",
              slug: postId,
              excerpt: "هذه مقالة تم إنشاؤها حديثاً من لوحة التحكم.",
              date: new Date().toISOString().split('T')[0],
              author: "فريق التحرير",
              category: "عام",
              readTime: "5 دقائق",
              image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop",
              visible: true,
              content: `
                <div class="article-content">
                  <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">مقالة جديدة</h2>
                  <p class="text-muted-foreground leading-relaxed mb-6">هذه مقالة تم إنشاؤها حديثاً من لوحة التحكم. المحتوى قيد التطوير.</p>
                  
                  <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
                    <p class="text-foreground font-medium">📝 <strong>ملاحظة:</strong> هذه المقالة تم إنشاؤها تلقائياً. يمكن تحرير المحتوى من لوحة التحكم.</p>
                  </div>
                  
                  <p class="text-muted-foreground leading-relaxed mb-6">نعمل حالياً على إضافة المحتوى التفصيلي لهذه المقالة. يرجى المراجعة لاحقاً للاطلاع على المحتوى الكامل.</p>
                </div>
              `,
              tags: ["جديد", "قيد التطوير"]
            };
            
            setPost(fallbackPost);
            return;
          }
          
          setError('المقالة غير موجودة');
        }
      } catch (err) {
        console.error('Error loading blog post:', err);
        setError('فشل في تحميل المقالة');
      } finally {
        setLoading(false);
      }
    };

    if (postId) {
      loadPost();
    }
  }, [postId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !post) {
    // Debug: عرض محتويات localStorage
    const storedPosts = localStorage.getItem('3s_blog_posts');
    console.log('Stored posts in localStorage:', storedPosts);
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">المقالة غير موجودة</h1>
          <p className="text-gray-600 mb-6">{error || 'لم يتم العثور على المقالة المطلوبة'}</p>
          <p className="text-sm text-gray-500 mb-4">معرف المقالة المطلوب: {postId}</p>
          <Link to="/blog">
            <Button>العودة إلى المدونة</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Default content for posts without full content
  const defaultContent = `
    <div class="article-content">
      <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">المحتوى</h2>
      <p class="text-muted-foreground leading-relaxed mb-6">${post.excerpt}</p>
      
      <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
        <p class="text-foreground font-medium">📝 <strong>ملاحظة:</strong> هذه المقالة تم إنشاؤها حديثاً ولم يتم إضافة المحتوى الكامل بعد.</p>
      </div>
      
      <p class="text-muted-foreground leading-relaxed mb-6">نعمل حالياً على إضافة المحتوى التفصيلي لهذه المقالة. يرجى المراجعة لاحقاً للاطلاع على المحتوى الكامل.</p>
    </div>
  `;

  // Mock blog post data - in real app this would come from API  
  const blogPosts = {
    "1": {
      id: "1",
      title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
      excerpt: "تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية لضمان سلامة العاملين والمباني.",
      content: `
        <div class="article-content">
          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">المقدمة</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">تعتبر السلامة الهندسية أحد أهم الجوانب في أي مشروع إنشائي حديث. فهي لا تتعلق فقط بحماية العاملين والممتلكات، بل تمتد لتشمل الاستدامة البيئية والامتثال للمعايير الدولية. في عالم اليوم، حيث تزداد تعقيدات المشاريع الإنشائية، أصبحت الحاجة إلى تطبيق أعلى معايير السلامة أمراً لا غنى عنه.</p>

          <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
            <p class="text-foreground font-medium">💡 <strong>هل تعلم؟</strong> تشير الإحصائيات إلى أن تطبيق معايير السلامة الصحيحة يمكن أن يقلل من حوادث العمل بنسبة تصل إلى 85%.</p>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">أهمية السلامة في المشاريع الإنشائية</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">تشير الإحصائيات العالمية إلى أن نسبة كبيرة من الحوادث في مواقع البناء تحدث بسبب إهمال الإجراءات الوقائية. وفقاً لمنظمة العمل الدولية، يحدث حوالي 60,000 حادث مميت سنوياً في قطاع البناء والتشييد حول العالم. لذلك، أصبحت السلامة الهندسية جزءاً أساسياً من تخطيط وتنفيذ أي مشروع.</p>

          <h3 class="text-xl font-semibold text-foreground mb-3 mt-6">الفوائد الرئيسية لتطبيق معايير السلامة:</h3>
          <ul class="list-disc list-inside text-muted-foreground space-y-2 mb-6 mr-4">
            <li><strong>تقليل عدد الحوادث والإصابات:</strong> حماية العاملين من المخاطر المهنية</li>
            <li><strong>توفير التكاليف طويلة الأمد:</strong> تجنب تكاليف التعويضات والغرامات</li>
            <li><strong>تحسين سمعة الشركة:</strong> بناء ثقة العملاء والشركاء</li>
            <li><strong>الامتثال للقوانين والمعايير:</strong> تجنب المشاكل القانونية</li>
            <li><strong>زيادة الإنتاجية والكفاءة:</strong> بيئة عمل آمنة تعني عمال أكثر تركيزاً</li>
            <li><strong>تحسين معنويات العاملين:</strong> شعور بالأمان يزيد من الولاء للشركة</li>
          </ul>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">أحدث التقنيات في السلامة الهندسية</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">مع تطور التكنولوجيا، أصبحت هناك أدوات حديثة تساعد في تعزيز السلامة في مواقع البناء. هذه التقنيات لا تقتصر على الحماية فحسب، بل تساهم أيضاً في تحسين الكفاءة والإنتاجية:</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">🔍 أنظمة الرصد الإلكتروني</h3>
              <p class="text-muted-foreground text-sm">تستخدم أجهزة الاستشعار والكاميرات الذكية لمراقبة النشاط في الموقع على مدار الساعة، مع إمكانية التحذير الفوري من المخاطر المحتملة وإرسال تنبيهات للمشرفين.</p>
            </div>
            
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">🥽 الواقع المعزز (AR)</h3>
              <p class="text-muted-foreground text-sm">يساعد في تدريب العاملين من خلال محاكاة المخاطر قبل حدوثها فعلياً، مما يوفر تجربة تعليمية آمنة وفعالة دون التعرض للمخاطر الحقيقية.</p>
            </div>
            
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">🤖 الذكاء الاصطناعي</h3>
              <p class="text-muted-foreground text-sm">يحلل البيانات التاريخية والحالية للتنبؤ بالمخاطر المحتملة، ويقترح تحسينات على الإجراءات الوقائية بناءً على أنماط العمل والظروف البيئية.</p>
            </div>
            
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">📱 تطبيقات الهواتف الذكية</h3>
              <p class="text-muted-foreground text-sm">تمكن العاملين من الإبلاغ الفوري عن المخاطر، والوصول إلى إرشادات السلامة، وتلقي التدريبات التفاعلية في أي وقت ومكان.</p>
            </div>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">المعايير الدولية للسلامة الهندسية</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">تلتزم شركة 3S بتطبيق أعلى المعايير الدولية في جميع مشاريعها، بما في ذلك:</p>
          
          <div class="bg-muted/30 rounded-lg p-6 mb-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="text-center">
                <div class="text-2xl font-bold text-primary mb-2">ISO 45001</div>
                <p class="text-sm text-muted-foreground">نظام إدارة الصحة والسلامة المهنية</p>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-primary mb-2">OSHA</div>
                <p class="text-sm text-muted-foreground">معايير السلامة والصحة المهنية الأمريكية</p>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-primary mb-2">NEBOSH</div>
                <p class="text-sm text-muted-foreground">المجلس الوطني البريطاني للسلامة والصحة</p>
              </div>
            </div>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">دراسة حالة: مشروع برج الرياض التجاري</h2>
          <p class="text-muted-foreground leading-relaxed mb-4">في أحد مشاريعنا الأخيرة، تمكنا من تحقيق معدل صفر حوادث خلال 18 شهر من العمل المتواصل، وذلك من خلال:</p>
          
          <div class="bg-success/5 border border-success/20 rounded-lg p-6 mb-6">
            <ul class="list-disc list-inside text-muted-foreground space-y-2 mr-4">
              <li>تطبيق نظام إدارة السلامة المتكامل</li>
              <li>تدريب أكثر من 500 عامل على معايير السلامة</li>
              <li>استخدام تقنيات الرصد الإلكتروني المتطورة</li>
              <li>إجراء تقييمات يومية للمخاطر</li>
              <li>تطبيق برنامج المكافآت للسلوك الآمن</li>
            </ul>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">التحديات المستقبلية</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">رغم التقدم الكبير في مجال السلامة الهندسية، لا تزال هناك تحديات تواجه الصناعة:</p>
          
          <div class="space-y-4 mb-6">
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 class="font-semibold text-foreground mb-1">التطور التكنولوجي السريع</h4>
                <p class="text-muted-foreground text-sm">الحاجة إلى مواكبة التقنيات الجديدة وتدريب العاملين عليها</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 class="font-semibold text-foreground mb-1">تغير المعايير والقوانين</h4>
                <p class="text-muted-foreground text-sm">ضرورة البقاء محدثاً مع التشريعات الجديدة محلياً وعالمياً</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 class="font-semibold text-foreground mb-1">التكاليف المتزايدة</h4>
                <p class="text-muted-foreground text-sm">إيجاد التوازن بين التكلفة والفعالية في تطبيق معايير السلامة</p>
              </div>
            </div>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">خاتمة</h2>
          <p class="text-muted-foreground leading-relaxed mb-4">في النهاية، الاستثمار في السلامة الهندسية ليس تكلفة إضافية، بل هو استثمار في المستقبل. الشركات التي تولي السلامة أولوية ستحقق نجاحاً أكبر وستكون قادرة على المنافسة في السوق العالمي.</p>
          
          <div class="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-6">
            <p class="text-foreground font-medium text-center">🏆 <strong>شركة 3S للسلامة الهندسية</strong> - شريكك الموثوق في تحقيق أعلى معايير السلامة</p>
          </div>
        </div>
      `,
      date: "2024-01-15",
      author: "م. أحمد السعيد",
      authorBio: "خبير في السلامة الهندسية مع أكثر من 15 عام من الخبرة في المشاريع الكبرى. حاصل على شهادات دولية في إدارة السلامة والصحة المهنية.",
      category: "السلامة الهندسية",
      readTime: "8 دقائق",
      views: "2,450",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=600&fit=crop",
      tags: ["سلامة", "إنشاءات", "معايير", "تقنيات حديثة", "ISO 45001"],
      relatedPosts: [
        {
          id: "2",
          title: "دليل شامل لتقييم المخاطر في المباني التجارية",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop",
          date: "2024-01-10",
          readTime: "6 دقائق"
        },
        {
          id: "3",
          title: "التقنيات الحديثة في فحص المباني والهياكل",
          image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&h=200&fit=crop",
          date: "2024-01-05",
          readTime: "7 دقائق"
        },
        {
          id: "4",
          title: "أنظمة الإنذار المبكر في المباني الذكية",
          image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop",
          date: "2024-01-20",
          readTime: "5 دقائق"
        }
      ]
    },
    "2": {
      id: "2",
      title: "دليل شامل لتقييم المخاطر في المباني التجارية",
      excerpt: "خطوات عملية لتحديد وتقييم المخاطر المحتملة في المباني التجارية وكيفية وضع خطط فعالة لإدارة هذه المخاطر.",
      content: `
        <div class="article-content">
          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">مقدمة حول تقييم المخاطر</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">يعتبر تقييم المخاطر في المباني التجارية عملية حيوية لضمان سلامة الأشخاص والممتلكات. هذا الدليل الشامل سيأخذك خطوة بخطوة عبر عملية تحديد وتقييم وإدارة المخاطر بطريقة منهجية وعلمية.</p>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">أنواع المخاطر في المباني التجارية</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">🔥 مخاطر الحريق</h3>
              <p class="text-muted-foreground text-sm">تشمل مصادر الاشتعال، المواد القابلة للاشتعال، وأنظمة الإطفاء والإنذار.</p>
            </div>
            <div class="bg-card border border-border rounded-lg p-6">
              <h3 class="text-lg font-semibold text-foreground mb-3">🏗️ مخاطر إنشائية</h3>
              <p class="text-muted-foreground text-sm">تتعلق بسلامة الهيكل الإنشائي والأحمال والاهتزازات.</p>
            </div>
          </div>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">منهجية التقييم</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">نتبع منهجية علمية مدروسة تضمن شمولية التقييم ودقة النتائج...</p>
        </div>
      `,
      date: "2024-01-10",
      author: "م. فاطمة النوري",
      authorBio: "مهندسة مدنية متخصصة في تقييم المخاطر والسلامة الإنشائية. حاصلة على ماجستير في هندسة السلامة من جامعة الملك فهد.",
      category: "تقييم المخاطر",
      readTime: "6 دقائق",
      views: "1,890",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop",
      tags: ["تقييم مخاطر", "مباني تجارية", "سلامة", "إدارة مخاطر"],
      relatedPosts: [
        {
          id: "1",
          title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
          image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop",
          date: "2024-01-15",
          readTime: "8 دقائق"
        },
        {
          id: "3",
          title: "التقنيات الحديثة في فحص المباني والهياكل",
          image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&h=200&fit=crop",
          date: "2024-01-05",
          readTime: "7 دقائق"
        }
      ]
    },
    "3": {
      id: "3",
      title: "التقنيات الحديثة في فحص المباني والهياكل",
      excerpt: "استكشف أحدث التقنيات المستخدمة في فحص وتقييم المباني، بما في ذلك الطائرات بدون طيار والذكاء الاصطناعي.",
      content: `
        <div class="article-content">
          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">ثورة التقنيات في فحص المباني</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">شهدت صناعة فحص المباني تطوراً هائلاً في السنوات الأخيرة، حيث أدخلت تقنيات متطورة غيرت من طريقة عملنا وحسنت من دقة النتائج بشكل كبير.</p>

          <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">الطائرات بدون طيار (Drones)</h2>
          <p class="text-muted-foreground leading-relaxed mb-6">تمكننا من فحص المناطق التي يصعب الوصول إليها بأمان وكفاءة عالية...</p>
        </div>
      `,
      date: "2024-01-05",
      author: "م. خالد المطيري",
      authorBio: "مهندس متخصص في التقنيات الحديثة والفحص غير المدمر. خبرة 12 عام في استخدام أحدث التقنيات في فحص المباني.",
      category: "التقنيات الحديثة",
      readTime: "7 دقائق",
      views: "3,120",
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&h=600&fit=crop",
      tags: ["تقنيات حديثة", "فحص مباني", "طائرات بدون طيار", "ذكاء اصطناعي"],
      relatedPosts: [
        {
          id: "1",
          title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
          image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop",
          date: "2024-01-15",
          readTime: "8 دقائق"
        },
        {
          id: "2",
          title: "دليل شامل لتقييم المخاطر في المباني التجارية",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop",
          date: "2024-01-10",
          readTime: "6 دقائق"
        }
      ]
    }
  };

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
              <div className="flex items-center gap-4 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
                <div className="flex items-center gap-2">
                  <span>👁️</span>
                  {post.views} مشاهدة
                </div>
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
                  dangerouslySetInnerHTML={{ __html: post.content || defaultContent }}
                />

                {/* Tags */}
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="w-5 h-5 text-primary" />
                    <span className="font-semibold">الوسوم:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(post.tags || []).map((tag) => (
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
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <User className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">{post.author}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{post.authorBio}</p>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>المشاهدات</span>
                        <span>{post.views}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Related Posts */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">مقالات ذات صلة</h3>
                    <div className="space-y-4">
                      {post.relatedPosts.map((relatedPost) => (
                        <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`}>
                          <div className="group cursor-pointer border border-border rounded-lg p-3 hover:border-primary/50 transition-colors">
                            <img
                              src={relatedPost.image}
                              alt={relatedPost.title}
                              className="w-full h-20 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform"
                              loading="lazy"
                            />
                            <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2 mb-2">
                              {relatedPost.title}
                            </h4>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>{formatDate(relatedPost.date)}</span>
                              <span>{relatedPost.readTime}</span>
                            </div>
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