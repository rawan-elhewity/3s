// API Configuration and Service Layer
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
  errors?: any[];
}

class ApiService {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  // Mock data for development when API is not available
  private mockData = {
    contacts: [
      {
        id: 1,
        name: "أحمد محمد",
        email: "ahmed@example.com",
        phone: "+966501234567",
        company: "شركة البناء الحديث",
        subject: "استفسار عن خدمات التقييم",
        message: "نود معرفة المزيد عن خدمات تقييم السلامة الهندسية وتكلفتها...",
        service: "تقييم السلامة الهندسية",
        status: "جديد",
        priority: "عالية",
        date: "2024-01-15T10:30:00Z",
        replies: []
      }
    ],
    services: [
      {
        id: 1,
        title: "تقييم السلامة الهندسية",
        description: "تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية",
        icon: "Shield",
        status: "active",
        created_at: "2024-01-01 00:00:00"
      },
      {
        id: 2,
        title: "الاستشارات الهندسية المتقدمة",
        description: "استشارات متخصصة في مجال السلامة الهندسية من فريق من الخبراء",
        icon: "Sparkles",
        status: "active",
        created_at: "2024-01-01 00:00:00"
      },
      {
        id: 3,
        title: "التدريب والتطوير المهني",
        description: "برامج تدريبية شاملة ومتطورة لتطوير قدرات فرق العمل",
        icon: "GraduationCap",
        status: "active",
        created_at: "2024-01-01 00:00:00"
      }
    ],
    projects: [
      {
        id: 1,
        title: "مجمع الرياض التجاري الكبير",
        slug: "riyadh-commercial-complex",
        category: "مباني تجارية",
        description: "تقييم شامل للسلامة الهندسية لمجمع تجاري كبير يضم أكثر من 200 متجر ومطعم",
        status: "مكتمل",
        location: "الرياض، حي العليا",
        client: "شركة التطوير التجاري",
        duration: "8 أشهر",
        area: "50,000 م²",
        floors: "4 طوابق",
        rating: "4.9",
        features: [
          "تقييم أنظمة الإنذار والإطفاء",
          "فحص المخارج الطارئة",
          "تقييم الأحمال الإنشائية",
          "مراجعة أنظمة التهوية",
          "فحص الأنظمة الكهربائية"
        ],
        created_at: "2024-01-01 00:00:00",
        visible: true
      },
      {
        id: 2,
        title: "برج الأعمال المتطور",
        slug: "advanced-business-tower",
        category: "مباني إدارية",
        description: "استشارات هندسية متقدمة لبرج أعمال حديث بتقنيات ذكية",
        status: "مكتمل",
        location: "جدة، الكورنيش الشمالي",
        client: "مجموعة الأعمال الدولية",
        duration: "12 شهر",
        area: "75,000 م²",
        floors: "25 طابق",
        rating: "4.8",
        features: [
          "تصميم أنظمة السلامة الذكية",
          "تقييم المصاعد والسلالم المتحركة",
          "فحص أنظمة مكافحة الحريق",
          "مراجعة الأنظمة الأمنية",
          "تقييم أنظمة إدارة المباني"
        ],
        created_at: "2024-01-01 00:00:00",
        visible: true
      },
      {
        id: 3,
        title: "مستشفى الملك فهد الجديد",
        slug: "king-fahd-hospital",
        category: "مباني صحية",
        description: "تقييم شامل للسلامة في مستشفى حديث بأحدث المعايير الطبية",
        status: "مكتمل",
        location: "الدمام، حي الشاطئ",
        client: "وزارة الصحة",
        duration: "10 أشهر",
        area: "60,000 م²",
        floors: "8 طوابق",
        rating: "5.0",
        features: [
          "تقييم أنظمة الغازات الطبية",
          "فحص غرف العمليات",
          "مراجعة أنظمة التعقيم",
          "تقييم أنظمة الطوارئ الطبية",
          "فحص أنظمة التكييف المتخصصة"
        ],
        created_at: "2024-02-01 00:00:00",
        visible: true
      },
      {
        id: 4,
        title: "مصنع البتروكيماويات المتقدم",
        slug: "petrochemical-plant",
        category: "مباني صناعية",
        description: "تقييم السلامة الصناعية لمصنع بتروكيماويات بمعايير عالمية",
        status: "مكتمل",
        location: "الجبيل الصناعية",
        client: "شركة سابك",
        duration: "15 شهر",
        area: "120,000 م²",
        floors: "6 طوابق",
        rating: "4.9",
        features: [
          "تقييم أنظمة السلامة الصناعية",
          "فحص أنظمة مكافحة الانفجارات",
          "مراجعة أنظمة التسرب",
          "تقييم معدات الحماية الشخصية",
          "فحص أنظمة الإنذار المبكر"
        ],
        created_at: "2024-03-01 00:00:00",
        visible: false
      },
      {
        id: 5,
        title: "جامعة الأمير محمد الجديدة",
        slug: "prince-mohammed-university",
        category: "مباني تعليمية",
        description: "تقييم السلامة لحرم جامعي حديث يضم كليات متعددة",
        status: "مكتمل",
        location: "الرياض، حي النرجس",
        client: "وزارة التعليم",
        duration: "6 أشهر",
        area: "80,000 م²",
        floors: "5 طوابق",
        rating: "4.7",
        features: [
          "تقييم قاعات المحاضرات",
          "فحص المختبرات العلمية",
          "مراجعة أنظمة الإخلاء",
          "تقييم المكتبات والمرافق",
          "فحص الملاعب والصالات الرياضية"
        ],
        created_at: "2024-04-01 00:00:00",
        visible: true
      },
      {
        id: 6,
        title: "فندق الريتز كارلتون الجديد",
        slug: "ritz-carlton-hotel",
        category: "مباني فندقية",
        description: "تقييم السلامة لفندق فاخر بمعايير عالمية للضيافة",
        status: "مكتمل",
        location: "مكة المكرمة، أبراج البيت",
        client: "مجموعة الريتز كارلتون",
        duration: "9 أشهر",
        area: "45,000 م²",
        floors: "20 طابق",
        rating: "4.8",
        features: [
          "تقييم أنظمة السلامة للضيوف",
          "فحص المطابخ والمطاعم",
          "مراجعة أنظمة المصاعد",
          "تقييم أنظمة الأمان في الغرف",
          "فحص المرافق الترفيهية"
        ],
        created_at: "2024-05-01 00:00:00",
        visible: false
      }
    ],
    blogPosts: [
      {
        id: 1,
        title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
        slug: "اهمية-السلامة-الهندسية-في-المشاريع-الانشائية-الحديثة",
        excerpt: "تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية",
        date: "2024-01-15",
        author: "م. أحمد السعيد",
        category: "السلامة الهندسية",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop",
        visible: true,
        content: `
          <div class="article-content">
            <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">المقدمة</h2>
            <p class="text-muted-foreground leading-relaxed mb-6">تعتبر السلامة الهندسية أحد أهم الجوانب في أي مشروع إنشائي حديث. فهي لا تتعلق فقط بحماية العاملين والممتلكات، بل تمتد لتشمل الاستدامة البيئية والامتثال للمعايير الدولية.</p>
            
            <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
              <p class="text-foreground font-medium">💡 <strong>هل تعلم؟</strong> تطبيق معايير السلامة الصحيحة يمكن أن يقلل من حوادث العمل بنسبة تصل إلى 85%.</p>
            </div>
            
            <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">أهمية السلامة في المشاريع الإنشائية</h2>
            <p class="text-muted-foreground leading-relaxed mb-6">تشير الإحصائيات العالمية إلى أن نسبة كبيرة من الحوادث في مواقع البناء تحدث بسبب إهمال الإجراءات الوقائية.</p>
          </div>
        `,
        tags: ["السلامة الهندسية", "البناء", "المشاريع الإنشائية"]
      },
      {
        id: 1762762102310,
        title: "مقالة تجريبية جديدة",
        slug: "1762762102310-مقالة-تجريبية-جديدة",
        excerpt: "هذه مقالة تجريبية لاختبار النظام",
        date: "2024-11-10",
        author: "م. اختبار",
        category: "اختبار",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop",
        visible: true,
        content: `
          <div class="article-content">
            <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">مقالة تجريبية</h2>
            <p class="text-muted-foreground leading-relaxed mb-6">هذه مقالة تجريبية تم إنشاؤها لاختبار النظام والتأكد من عمل الروابط بشكل صحيح.</p>
            
            <div class="bg-primary/5 border-r-4 border-primary p-6 rounded-lg mb-6">
              <p class="text-foreground font-medium">✅ <strong>نجح الاختبار!</strong> إذا كنت تقرأ هذا النص، فهذا يعني أن النظام يعمل بشكل صحيح.</p>
            </div>
          </div>
        `,
        tags: ["اختبار", "تجريبي"]
      },
      {
        id: 2,
        title: "دليل شامل لتقييم المخاطر في المباني التجارية",
        slug: "دليل-شامل-لتقييم-المخاطر-في-المباني-التجارية",
        excerpt: "خطوات عملية لتحديد وتقييم المخاطر المحتملة في المباني التجارية",
        date: "2024-01-10",
        author: "م. فاطمة النوري",
        category: "تقييم المخاطر",
        readTime: "7 دقائق",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop",
        visible: true,
        content: `
          <div class="article-content">
            <h2 class="text-2xl font-bold text-foreground mb-4 mt-8">مقدمة في تقييم المخاطر</h2>
            <p class="text-muted-foreground leading-relaxed mb-6">تقييم المخاطر هو عملية منهجية لتحديد وتحليل وتقييم المخاطر المحتملة في المباني التجارية.</p>
            
            <h3 class="text-xl font-semibold text-foreground mb-3 mt-6">خطوات تقييم المخاطر:</h3>
            <ul class="list-disc list-inside text-muted-foreground space-y-2 mb-6 mr-4">
              <li>تحديد المخاطر المحتملة</li>
              <li>تحليل احتمالية حدوث المخاطر</li>
              <li>تقييم تأثير المخاطر</li>
              <li>وضع خطط التخفيف</li>
            </ul>
          </div>
        `,
        tags: ["تقييم المخاطر", "المباني التجارية", "السلامة"]
      },
      {
        id: 3,
        title: "التقنيات الحديثة في فحص المباني والهياكل",
        slug: "التقنيات-الحديثة-في-فحص-المباني-والهياكل",
        excerpt: "استكشف أحدث التقنيات المستخدمة في فحص وتقييم المباني",
        date: "2024-01-05",
        author: "م. خالد المطيري",
        category: "التقنيات الحديثة",
        readTime: "6 دقائق",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=400&fit=crop",
        visible: false
      },
      {
        id: 4,
        title: "معايير السلامة في المستشفيات والمرافق الطبية",
        slug: "معايير-السلامة-في-المستشفيات-والمرافق-الطبية",
        excerpt: "دليل شامل لتطبيق معايير السلامة في البيئات الطبية الحساسة",
        date: "2024-01-20",
        author: "د. سارة أحمد",
        category: "السلامة الطبية",
        readTime: "8 دقائق",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=400&fit=crop",
        visible: true
      },
      {
        id: 5,
        title: "برامج التدريب على السلامة المهنية",
        slug: "برامج-التدريب-على-السلامة-المهنية",
        excerpt: "كيفية تطوير وتنفيذ برامج تدريبية فعالة للسلامة المهنية",
        date: "2024-01-25",
        author: "م. محمد الزهراني",
        category: "التدريب والتطوير",
        readTime: "10 دقائق",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
        visible: false
      }
    ],
    consultations: [
      {
        id: 1,
        name: "أحمد محمد",
        email: "ahmed@example.com",
        project_type: "مبنى تجاري",
        requirements: "استشارة شاملة للمشروع",
        status: "new",
        created_at: "2024-01-15 10:30:00"
      }
    ],
    calculations: [
      {
        id: 1,
        name: "أحمد محمد",
        email: "ahmed@example.com",
        project_type: "مكتبي",
        area: 500,
        estimated_cost: 25000,
        status: "completed",
        created_at: "2024-01-15 10:30:00"
      }
    ],
    appointments: [
      {
        id: 1,
        name: "أحمد محمد",
        email: "ahmed@example.com",
        phone: "+966501234567",
        appointment_date: "2024-01-20 10:00:00",
        service_type: "استشارة",
        status: "confirmed",
        created_at: "2024-01-15 10:30:00"
      }
    ],
    analytics: {
      total_contacts: 150,
      total_consultations: 45,
      total_calculations: 78,
      total_appointments: 23,
      monthly_stats: {
        contacts: [12, 15, 18, 22, 28, 35, 42, 38, 45, 52, 48, 55],
        consultations: [3, 5, 7, 8, 12, 15, 18, 16, 20, 22, 19, 25]
      },
      status_distribution: {
        new: 25,
        reviewing: 15,
        completed: 85,
        cancelled: 5
      }
    }
  };

  // Load data from localStorage or use mock data
  private loadStoredData() {
    const storedContacts = localStorage.getItem('3s_contacts');
    const storedServices = localStorage.getItem('3s_services');
    const storedProjects = localStorage.getItem('3s_projects');
    const storedBlogPosts = localStorage.getItem('3s_blog_posts');
    const storedConsultations = localStorage.getItem('3s_consultations');
    const storedCalculations = localStorage.getItem('3s_calculations');
    const storedAppointments = localStorage.getItem('3s_appointments');

    console.log('Loading stored blog posts from localStorage:', storedBlogPosts);

    const result = {
      contacts: storedContacts ? JSON.parse(storedContacts) : this.mockData.contacts,
      services: storedServices ? JSON.parse(storedServices) : this.mockData.services,
      projects: storedProjects ? JSON.parse(storedProjects) : this.mockData.projects,
      blogPosts: storedBlogPosts ? JSON.parse(storedBlogPosts) : this.mockData.blogPosts,
      consultations: storedConsultations ? JSON.parse(storedConsultations) : this.mockData.consultations,
      calculations: storedCalculations ? JSON.parse(storedCalculations) : this.mockData.calculations,
      appointments: storedAppointments ? JSON.parse(storedAppointments) : this.mockData.appointments,
      analytics: this.mockData.analytics
    };

    console.log('Final blogPosts data:', result.blogPosts);
    return result;
  }

  // Save data to localStorage
  private saveStoredData(type: string, data: any[]) {
    console.log(`Saving ${type} to localStorage:`, data);
    localStorage.setItem(`3s_${type}`, JSON.stringify(data));
    
    // التحقق من الحفظ
    const saved = localStorage.getItem(`3s_${type}`);
    console.log(`Verification - saved ${type}:`, saved);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    // Use mock data for development (when backend is not available)
    const useMockData = true; // Set to false when backend is ready

    if (useMockData) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      return this.getMockResponse<T>(endpoint, options);
    }

    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers = {
        ...config.headers,
        'Authorization': `Bearer ${token}`,
      };
    }

    try {
      console.log(`Making API request to: ${url}`);
      const response = await fetch(url, config);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`API response successful for ${endpoint}:`, data);
        return data;
      } else {
        console.error(`Backend request failed for ${endpoint}. Status: ${response.status}, StatusText: ${response.statusText}`);
        // If backend fails, fall back to mock data
        console.warn(`Using mock data for ${endpoint}`);
        return this.getMockResponse<T>(endpoint, options);
      }
    } catch (error) {
      console.error(`Backend not available for ${endpoint}:`, error);
      // If backend is not available, use mock data
      console.warn(`Using mock data for ${endpoint}`);
      return this.getMockResponse<T>(endpoint, options);
    }
  }

  private getMockResponse<T>(endpoint: string, options: RequestInit = {}): ApiResponse<T> {
    const storedData = this.loadStoredData();

    // Handle different endpoints
    if (endpoint.includes('/contacts') && options.method === 'POST') {
      // Add new contact
      const newContact = JSON.parse(options.body as string);
      newContact.id = Date.now();
      newContact.status = 'جديد';
      newContact.date = new Date().toISOString();
      storedData.contacts.push(newContact);
      this.saveStoredData('contacts', storedData.contacts);
      return { status: 'success', message: 'Contact submitted successfully' } as ApiResponse<T>;
    }
    if (endpoint.includes('/contacts') && options.method !== 'POST') {
      return { status: 'success', data: { contacts: storedData.contacts } as T };
    }
    if (endpoint.includes('/services')) {
      if (options.method === 'POST') {
        const newService = JSON.parse(options.body as string);
        newService.id = Date.now();
        storedData.services.push(newService);
        this.saveStoredData('services', storedData.services);
        return { status: 'success', message: 'Service created successfully' } as ApiResponse<T>;
      }
      return { status: 'success', data: { services: storedData.services } as T };
    }
    if (endpoint.includes('/projects')) {
      if (options.method === 'POST') {
        const newProject = JSON.parse(options.body as string);
        newProject.id = Date.now();
        storedData.projects.push(newProject);
        this.saveStoredData('projects', storedData.projects);
        return { status: 'success', message: 'Project created successfully' } as ApiResponse<T>;
      }
      return { status: 'success', data: { projects: storedData.projects } as T };
    }
    if (endpoint.includes('/blog/posts')) {
      if (options.method === 'POST') {
        const newPost = JSON.parse(options.body as string);
        newPost.id = Date.now();
        newPost.date = new Date().toISOString().split('T')[0];
        storedData.blogPosts.push(newPost);
        this.saveStoredData('blog_posts', storedData.blogPosts);
        return { status: 'success', message: 'Blog post created successfully' } as ApiResponse<T>;
      }
      return { status: 'success', data: { posts: storedData.blogPosts } as T };
    }
    if (endpoint.includes('/blog-posts')) {
      return { status: 'success', data: storedData.blogPosts as T };
    }
    if (endpoint.includes('/consultations') && options.method === 'POST') {
      const newConsultation = JSON.parse(options.body as string);
      newConsultation.id = Date.now();
      newConsultation.status = 'new';
      newConsultation.created_at = new Date().toISOString();
      storedData.consultations.push(newConsultation);
      this.saveStoredData('consultations', storedData.consultations);
      return { status: 'success', message: 'Consultation submitted successfully' } as ApiResponse<T>;
    }
    if (endpoint.includes('/consultations') && options.method !== 'POST') {
      return { status: 'success', data: { consultations: storedData.consultations } as T };
    }
    if (endpoint.includes('/calculations') && options.method === 'POST') {
      const newCalculation = JSON.parse(options.body as string);
      newCalculation.id = Date.now();
      newCalculation.status = 'completed';
      newCalculation.created_at = new Date().toISOString();
      storedData.calculations.push(newCalculation);
      this.saveStoredData('calculations', storedData.calculations);
      return { status: 'success', message: 'Cost calculation submitted successfully' } as ApiResponse<T>;
    }
    if (endpoint.includes('/calculations') && options.method !== 'POST') {
      return { status: 'success', data: { calculations: storedData.calculations } as T };
    }
    if (endpoint.includes('/appointments') && options.method === 'POST') {
      const newAppointment = JSON.parse(options.body as string);
      newAppointment.id = Date.now();
      newAppointment.status = 'confirmed';
      newAppointment.created_at = new Date().toISOString();
      storedData.appointments.push(newAppointment);
      this.saveStoredData('appointments', storedData.appointments);
      return { status: 'success', message: 'Appointment booked successfully' } as ApiResponse<T>;
    }
    if (endpoint.includes('/appointments') && options.method !== 'POST') {
      return { status: 'success', data: { appointments: storedData.appointments } as T };
    }
    if (endpoint.includes('/analytics/dashboard')) {
      return { status: 'success', data: storedData.analytics as T };
    }
    if (endpoint.includes('/contacts') && endpoint.includes('/status')) {
      return { status: 'success', message: 'Status updated successfully' } as ApiResponse<T>;
    }

    return { status: 'success', message: 'Mock response' } as ApiResponse<T>;
  }

  // Authentication
  async login(credentials: { username: string; password: string }) {
    const response = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.status === 'success' && response.data && typeof response.data === 'object' && 'token' in response.data) {
      localStorage.setItem('auth_token', response.data.token as string);
      localStorage.setItem('user', JSON.stringify((response.data as any).user));
    }

    return response;
  }

  async logout() {
    const response = await this.request('/api/auth/logout', {
      method: 'POST',
    });

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');

    return response;
  }

  async checkAuth() {
    try {
      const response = await this.request('/api/auth/check');
      return response;
    } catch (error) {
      // Token might be invalid, clear it
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      throw error;
    }
  }

  // Public API methods
  async submitContact(data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    subject?: string;
    message: string;
    service?: string;
  }) {
    return this.request('/api/contacts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async submitConsultation(data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    project_type: string;
    project_location: string;
    budget: string;
    timeline: string;
    requirements: string;
    preferred_date?: string;
  }) {
    return this.request('/api/consultations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async submitCostCalculation(data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    project_type: string;
    building_type: string;
    area: number;
    floors: number;
    services: string[];
    estimated_cost: number;
  }) {
    return this.request('/api/calculations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async submitAppointment(data: {
    client_name: string;
    client_email: string;
    client_phone?: string;
    company?: string;
    project_type: string;
    appointment_type: string;
    date: string;
    time: string;
    duration: number;
    location: string;
    notes?: string;
  }) {
    return this.request('/api/appointments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Admin API methods
  async getContacts(params?: {
    page?: number;
    per_page?: number;
    status?: string;
    search?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);

    const query = queryParams.toString();
    return this.request(`/api/admin/contacts${query ? `?${query}` : ''}`);
  }

  async updateContactStatus(id: number, status: string) {
    return this.request(`/api/admin/contacts/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async getConsultations(params?: {
    page?: number;
    per_page?: number;
    status?: string;
    search?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);

    const query = queryParams.toString();
    return this.request(`/api/admin/consultations${query ? `?${query}` : ''}`);
  }

  async updateConsultationStatus(id: number, status: string, notes?: string) {
    return this.request(`/api/admin/consultations/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, notes }),
    });
  }

  async getCalculations(params?: {
    page?: number;
    per_page?: number;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString());

    const query = queryParams.toString();
    return this.request(`/api/admin/calculations${query ? `?${query}` : ''}`);
  }

  async getAppointments(params?: {
    page?: number;
    per_page?: number;
    status?: string;
    search?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);

    const query = queryParams.toString();
    return this.request(`/api/admin/appointments${query ? `?${query}` : ''}`);
  }

  async updateAppointmentStatus(id: number, status: string) {
    return this.request(`/api/admin/appointments/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Analytics
  async getAnalyticsDashboard() {
    return this.request('/api/admin/analytics/dashboard');
  }

  async getAnalyticsVisitors() {
    return this.request('/api/admin/analytics/visitors');
  }

  async getAnalyticsPages() {
    return this.request('/api/admin/analytics/pages');
  }

  // Blog (Public)
  async getBlogPosts(params?: {
    page?: number;
    per_page?: number;
    category?: string;
  }) {
    return this.request<any[]>('/api/blog-posts');
  }

  async getBlogPost(slugOrId: string) {
    const storedData = this.loadStoredData();
    console.log('Searching for post with slugOrId:', slugOrId);
    console.log('Available posts:', storedData.blogPosts.map(p => ({ id: p.id, slug: p.slug, title: p.title })));
    
    // محاولة تحويل slugOrId إلى رقم
    const numericId = Number(slugOrId);
    const isNumeric = !isNaN(numericId) && isFinite(numericId);
    
    const mockPost = storedData.blogPosts.find(post => {
      // البحث بالـ ID (مقارنة دقيقة)
      let idMatch = false;
      if (isNumeric) {
        idMatch = post.id === numericId || post.id.toString() === slugOrId;
      } else {
        idMatch = post.id.toString() === slugOrId;
      }
      
      // البحث بالـ slug
      const slugMatch = post.slug === slugOrId;
      
      // البحث بالعنوان المحول إلى slug
      const titleSlug = post.title.toLowerCase().replace(/\s+/g, '-');
      const titleMatch = titleSlug === slugOrId;
      
      // البحث بجزء من الـ slug (في حالة كان الـ slug يحتوي على timestamp)
      const partialSlugMatch = post.slug && (
        post.slug.includes(slugOrId) || 
        slugOrId.includes(post.id.toString())
      );
      
      console.log(`Checking post ${post.id} (type: ${typeof post.id}): idMatch=${idMatch}, slugMatch=${slugMatch}, titleMatch=${titleMatch}, partialSlugMatch=${partialSlugMatch}`);
      
      return idMatch || slugMatch || titleMatch || partialSlugMatch;
    });
    
    console.log('Found post:', mockPost);
    
    return {
      status: 'success' as const,
      data: mockPost || null
    };
  }

  // Services (Public)
  async getServices() {
    return this.request('/api/services');
  }

  async getService(id: number) {
    return this.request(`/api/services/${id}`);
  }

  // Projects (Public)
  async getProjects(params?: {
    page?: number;
    per_page?: number;
    category?: string;
  }) {
    try {
      const queryParams = new URLSearchParams();
      if (params?.page) queryParams.append('page', params.page.toString());
      if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
      if (params?.category) queryParams.append('category', params.category);

      const url = `/api/projects${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      return await this.request<any[]>(url);
    } catch (error) {
      console.warn('API not available, using mock data for projects');
      return this.getMockResponse<any[]>('/api/projects');
    }
  }

  async getProject(slug: string) {
    try {
      return await this.request<any>(`/api/projects/${slug}`);
    } catch (error) {
      console.warn('API not available, using mock data for project');
      const mockProject = this.mockData.projects.find(project => 
        project.title.toLowerCase().replace(/\s+/g, '-') === slug
      );
      return {
        status: 'success' as const,
        data: mockProject || null
      };
    }
  }

  // Admin operations
  async adminRequest(endpoint: string, options: RequestInit = {}) {
    return this.request(endpoint, options);
  }
}

// Create and export API service instance
export const apiService = new ApiService(API_BASE_URL);

// Calculator API wrapper
export const calculatorAPI = {
  saveResult: async (data: {
    projectType: string;
    buildingType: string;
    area: number;
    floors: number;
    location: string;
    urgency: string;
    additionalServices: string[];
    estimatedCost: number;
  }) => {
    // Transform data to match API expectations
    const apiData = {
      name: 'زائر', // Default name for calculator
      email: 'calculator@3s-safety.com', // Default email
      phone: '', // Optional
      company: '', // Optional
      project_type: data.projectType,
      building_type: data.buildingType,
      area: data.area,
      floors: data.floors,
      services: data.additionalServices,
      estimated_cost: data.estimatedCost
    };
    return apiService.submitCostCalculation(apiData);
  }
};

// Admin API wrapper
export const adminAPI = {
  // Authentication
  login: async (credentials: { username: string; password: string }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials)
      });
      
      const result = await response.json();
      
      if (result.status === 'success' && result.data?.token) {
        localStorage.setItem('auth_token', result.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.user || { username: credentials.username, role: 'admin' }));
        return result;
      }
      
      throw new Error(result.message || 'فشل في تسجيل الدخول');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },
  
  logout: async () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    return { status: 'success', message: 'تم تسجيل الخروج بنجاح' };
  },
  
  checkAuth: () => {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('user');
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    return !!(token && user && isAuthenticated === 'true');
  },
  // Contacts
  getContacts: (params?: any) => apiService.getContacts(params),
  updateContactStatus: async (id: number, status: string) => {
    const storedData = apiService['loadStoredData']();
    const contact = storedData.contacts.find((c: any) => c.id === id);
    if (contact) {
      contact.status = status;
      apiService['saveStoredData']('contacts', storedData.contacts);
      return { status: 'success', message: 'Contact status updated successfully' };
    }
    return { status: 'error', message: 'Contact not found' };
  },

  // Consultations
  getConsultations: (params?: any) => apiService.getConsultations(params),
  updateConsultationStatus: async (id: number, status: string, notes?: string) => {
    const storedData = apiService['loadStoredData']();
    const consultation = storedData.consultations.find((c: any) => c.id === id);
    if (consultation) {
      consultation.status = status;
      if (notes) consultation.notes = notes;
      apiService['saveStoredData']('consultations', storedData.consultations);
      return { status: 'success', message: 'Consultation status updated successfully' };
    }
    return { status: 'error', message: 'Consultation not found' };
  },

  // Calculations
  getCalculations: (params?: any) => apiService.getCalculations(params),

  // Appointments
  getAppointments: (params?: any) => apiService.getAppointments(params),
  updateAppointmentStatus: async (id: number, status: string) => {
    const storedData = apiService['loadStoredData']();
    const appointment = storedData.appointments.find((a: any) => a.id === id);
    if (appointment) {
      appointment.status = status;
      apiService['saveStoredData']('appointments', storedData.appointments);
      return { status: 'success', message: 'Appointment status updated successfully' };
    }
    return { status: 'error', message: 'Appointment not found' };
  },

  // Analytics
  getAnalyticsDashboard: () => apiService.getAnalyticsDashboard(),
  getAnalyticsVisitors: () => apiService.getAnalyticsVisitors(),
  getAnalyticsPages: () => apiService.getAnalyticsPages(),

  // Dashboard Stats (for Admin page)
  getDashboardStats: async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('غير مصرح بالوصول');
      }

      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const result = await response.json();
      
      if (result.status === 'success') {
        return result;
      }
      
      throw new Error(result.message || 'فشل في جلب البيانات');
    } catch (error) {
      console.error('Dashboard stats error:', error);
      // Return mock data as fallback
      return {
        status: 'success',
        data: {
          total_contacts: 150,
          total_consultations: 45,
          total_calculations: 78,
          total_appointments: 23,
          monthly_stats: {
            contacts: [12, 15, 18, 22, 28, 35, 42, 38, 45, 52, 48, 55],
            consultations: [3, 5, 7, 8, 12, 15, 18, 16, 20, 22, 19, 25]
          },
          status_distribution: {
            new: 25,
            reviewing: 15,
            completed: 85,
            cancelled: 5
          }
        }
      };
    }
  },

  // Blog
  getBlogPosts: (params?: any) => apiService.getBlogPosts(params),
  createBlogPost: async (data: any) => {
    const storedData = apiService['loadStoredData']();
    const newPost = {
      ...data,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      created_at: new Date().toISOString()
    };
    console.log('Creating new blog post:', newPost);
    storedData.blogPosts.push(newPost);
    apiService['saveStoredData']('blog_posts', storedData.blogPosts);
    console.log('Saved blog posts to localStorage:', storedData.blogPosts);
    return { status: 'success', message: 'Blog post created successfully', data: newPost };
  },
  updateBlogPost: async (id: number, data: any) => {
    const storedData = apiService['loadStoredData']();
    const index = storedData.blogPosts.findIndex((post: any) => post.id === id);
    if (index !== -1) {
      storedData.blogPosts[index] = { ...storedData.blogPosts[index], ...data };
      apiService['saveStoredData']('blog_posts', storedData.blogPosts);
      return { status: 'success', message: 'Blog post updated successfully' };
    }
    return { status: 'error', message: 'Blog post not found' };
  },
  deleteBlogPost: async (id: number) => {
    const storedData = apiService['loadStoredData']();
    storedData.blogPosts = storedData.blogPosts.filter((post: any) => post.id !== id);
    apiService['saveStoredData']('blog_posts', storedData.blogPosts);
    return { status: 'success', message: 'Blog post deleted successfully' };
  },
  toggleBlogPostVisibility: async (id: number) => {
    const storedData = apiService['loadStoredData']();
    const post = storedData.blogPosts.find((post: any) => post.id === id);
    if (post) {
      post.visible = !post.visible;
      apiService['saveStoredData']('blog_posts', storedData.blogPosts);
      return { 
        status: 'success', 
        message: `تم ${post.visible ? 'إظهار' : 'إخفاء'} المقالة بنجاح`,
        data: { visible: post.visible }
      };
    }
    return { status: 'error', message: 'المقالة غير موجودة' };
  },

  // Services
  getServices: () => apiService.getServices(),
  createService: async (data: any) => {
    const storedData = apiService['loadStoredData']();
    const newService = {
      ...data,
      id: Date.now(),
      status: 'active',
      created_at: new Date().toISOString()
    };
    storedData.services.push(newService);
    apiService['saveStoredData']('services', storedData.services);
    return { status: 'success', message: 'Service created successfully', data: newService };
  },
  updateService: async (id: number, data: any) => {
    const storedData = apiService['loadStoredData']();
    const index = storedData.services.findIndex((service: any) => service.id === id);
    if (index !== -1) {
      storedData.services[index] = { ...storedData.services[index], ...data };
      apiService['saveStoredData']('services', storedData.services);
      return { status: 'success', message: 'Service updated successfully' };
    }
    return { status: 'error', message: 'Service not found' };
  },
  deleteService: async (id: number) => {
    const storedData = apiService['loadStoredData']();
    storedData.services = storedData.services.filter((service: any) => service.id !== id);
    apiService['saveStoredData']('services', storedData.services);
    return { status: 'success', message: 'Service deleted successfully' };
  },

  // Projects
  getProjects: (params?: any) => apiService.getProjects(params),
  createProject: async (data: any) => {
    const storedData = apiService['loadStoredData']();
    const newProject = {
      ...data,
      id: Date.now(),
      status: 'completed',
      visible: true,
      created_at: new Date().toISOString()
    };
    storedData.projects.push(newProject);
    apiService['saveStoredData']('projects', storedData.projects);
    return { status: 'success', message: 'Project created successfully', data: newProject };
  },
  updateProject: async (id: number, data: any) => {
    const storedData = apiService['loadStoredData']();
    const index = storedData.projects.findIndex((project: any) => project.id === id);
    if (index !== -1) {
      storedData.projects[index] = { ...storedData.projects[index], ...data };
      apiService['saveStoredData']('projects', storedData.projects);
      return { status: 'success', message: 'Project updated successfully' };
    }
    return { status: 'error', message: 'Project not found' };
  },
  deleteProject: async (id: number) => {
    const storedData = apiService['loadStoredData']();
    storedData.projects = storedData.projects.filter((project: any) => project.id !== id);
    apiService['saveStoredData']('projects', storedData.projects);
    return { status: 'success', message: 'Project deleted successfully' };
  },
  toggleProjectVisibility: async (id: number) => {
    const storedData = apiService['loadStoredData']();
    const project = storedData.projects.find((project: any) => project.id === id);
    if (project) {
      project.visible = !project.visible;
      apiService['saveStoredData']('projects', storedData.projects);
      return { 
        status: 'success', 
        message: `تم ${project.visible ? 'إظهار' : 'إخفاء'} المشروع بنجاح`,
        data: { visible: project.visible }
      };
    }
    return { status: 'error', message: 'المشروع غير موجود' };
  },

  // Pages
  getPages: () => apiService.adminRequest('/api/admin/pages'),
  createPage: (data: any) => apiService.adminRequest('/api/admin/pages', { method: 'POST', body: JSON.stringify(data) }),
  updatePage: (id: number, data: any) => apiService.adminRequest(`/api/admin/pages/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePage: (id: number) => apiService.adminRequest(`/api/admin/pages/${id}`, { method: 'DELETE' }),

  // Users
  getUsers: () => apiService.adminRequest('/api/admin/users'),
  createUser: (data: any) => apiService.adminRequest('/api/admin/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id: number, data: any) => apiService.adminRequest(`/api/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteUser: (id: number) => apiService.adminRequest(`/api/admin/users/${id}`, { method: 'DELETE' })
};

// Consultation Form API wrapper
export const consultationFormAPI = {
  submit: async (data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    project_type: string;
    project_location: string;
    budget: string;
    timeline: string;
    requirements: string;
    preferred_date?: string;
  }) => {
    return apiService.submitConsultation(data);
  },
  submitForm: async (data: {
    name: string;
    company?: string;
    email: string;
    phone: string;
    service: string;
    message?: string;
  }) => {
    // Transform form data to consultation format
    const consultationData = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || '',
      project_type: data.service,
      project_location: 'غير محدد', // Default
      budget: 'غير محدد', // Default
      timeline: 'غير محدد', // Default
      requirements: data.message || 'استشارة عامة',
      preferred_date: undefined
    };
    return apiService.submitConsultation(consultationData);
  }
};

// Email Service wrapper
export const emailService = {
  sendNotification: async (type: string, formData: any) => {
    const emailData = {
      to: 'admin@3s-safety.com',
      subject: `استفسار جديد - ${type}`,
      message: `تم استلام استفسار جديد من نوع: ${type}\n\nالبيانات:\n${JSON.stringify(formData, null, 2)}`,
      type: type
    };
    return apiService.adminRequest('/api/admin/email/send', {
      method: 'POST',
      body: JSON.stringify(emailData)
    });
  }
};

// Helper functions
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('auth_token');
};

export const hasRole = (role: string) => {
  const user = getCurrentUser();
  return user && user.role === role;
};

export const canAccessAdmin = () => {
  const user = getCurrentUser();
  return user && ['admin', 'editor', 'viewer'].includes(user.role);
};

// Development helper function to clear stored data
export const clearStoredData = () => {
  localStorage.removeItem('3s_contacts');
  localStorage.removeItem('3s_services');
  localStorage.removeItem('3s_projects');
  localStorage.removeItem('3s_blog_posts');
  localStorage.removeItem('3s_consultations');
  localStorage.removeItem('3s_calculations');
  localStorage.removeItem('3s_appointments');
  console.log('All stored data cleared');
};

// Helper function to reset blog posts to default
export const resetBlogPosts = () => {
  localStorage.removeItem('3s_blog_posts');
  console.log('Blog posts reset to default');
};

// Helper function to show all stored blog posts
export const showStoredBlogPosts = () => {
  const stored = localStorage.getItem('3s_blog_posts');
  if (stored) {
    const posts = JSON.parse(stored);
    console.log('Stored blog posts:', posts);
    return posts;
  } else {
    console.log('No blog posts in localStorage');
    return [];
  }
};

// Export types
export type { ApiResponse };