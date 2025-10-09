import CostCalculator from "@/components/CostCalculator";

const Calculator = () => {
  return (
    <div className="min-h-screen bg-background py-16" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-glow to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              <span className="text-accent">حاسبة</span> تقدير التكلفة
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed mb-8">
              احصل على تقدير سريع ودقيق لتكلفة خدماتنا في مجال السلامة الهندسية
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <CostCalculator />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                معلومات مهمة حول التقدير
              </h2>
              <p className="text-muted-foreground">
                التقدير المقدم هو تقدير أولي بناءً على المعلومات العامة المقدمة
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">ما يشمل التقدير:</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>رسوم التقييم والفحص الأساسية</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>إعداد التقارير والتوصيات</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>الزيارات الميدانية الأساسية</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>الضرائب والرسوم الحكومية</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">ما لا يشمل التقدير:</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>تكاليف التصحيح والإصلاح</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>المعدات والأدوات المتخصصة</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>تكاليف النقل والإقامة</span>
                  </li>
                  <li className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                    <span>التغييرات غير المتوقعة</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-12">
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">
                  للحصول على تقدير دقيق ومفصل
                </h3>
                <p className="text-muted-foreground mb-4">
                  تواصل معنا للحصول على استشارة مجانية وتقدير مفصل لمشروعك
                </p>
                <a href="/contact" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  احصل على استشارة مجانية
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculator;