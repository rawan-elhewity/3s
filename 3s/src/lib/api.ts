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
        category: "مباني تجارية",
        description: "تقييم شامل للسلامة الهندسية لمجمع تجاري كبير",
        status: "completed",
        location: "الرياض",
        created_at: "2024-01-01 00:00:00"
      },
      {
        id: 2,
        title: "برج الأعمال المتطور",
        category: "مباني إدارية",
        description: "استشارات هندسية متقدمة لبرج أعمال حديث",
        status: "completed",
        location: "جدة",
        created_at: "2024-01-01 00:00:00"
      }
    ],
    blogPosts: [
      {
        id: 1,
        title: "أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة",
        excerpt: "تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية",
        date: "2024-01-15",
        author: "م. أحمد السعيد",
        category: "السلامة الهندسية",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop"
      },
      {
        id: 2,
        title: "دليل شامل لتقييم المخاطر في المباني التجارية",
        excerpt: "خطوات عملية لتحديد وتقييم المخاطر المحتملة في المباني التجارية",
        date: "2024-01-10",
        author: "م. فاطمة النوري",
        category: "تقييم المخاطر",
        readTime: "7 دقائق",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop"
      },
      {
        id: 3,
        title: "التقنيات الحديثة في فحص المباني والهياكل",
        excerpt: "استكشف أحدث التقنيات المستخدمة في فحص وتقييم المباني",
        date: "2024-01-05",
        author: "م. خالد المطيري",
        category: "التقنيات الحديثة",
        readTime: "6 دقائق",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=400&fit=crop"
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

    return {
      contacts: storedContacts ? JSON.parse(storedContacts) : this.mockData.contacts,
      services: storedServices ? JSON.parse(storedServices) : this.mockData.services,
      projects: storedProjects ? JSON.parse(storedProjects) : this.mockData.projects,
      blogPosts: storedBlogPosts ? JSON.parse(storedBlogPosts) : this.mockData.blogPosts,
      consultations: storedConsultations ? JSON.parse(storedConsultations) : this.mockData.consultations,
      calculations: storedCalculations ? JSON.parse(storedCalculations) : this.mockData.calculations,
      appointments: storedAppointments ? JSON.parse(storedAppointments) : this.mockData.appointments,
      analytics: this.mockData.analytics
    };
  }

  // Save data to localStorage
  private saveStoredData(type: string, data: any[]) {
    localStorage.setItem(`3s_${type}`, JSON.stringify(data));
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    // Use mock data for development (when backend is not available)
    const useMockData = false; // Set to false when backend is ready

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
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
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
    try {
      const queryParams = new URLSearchParams();
      if (params?.page) queryParams.append('page', params.page.toString());
      if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
      if (params?.category) queryParams.append('category', params.category);

      const url = `/api/blog-posts${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      return await this.request<any[]>(url);
    } catch (error) {
      console.warn('API not available, using mock data for blog posts');
      return this.getMockResponse<any[]>('/api/blog-posts');
    }
  }

  async getBlogPost(slug: string) {
    try {
      return await this.request<any>(`/api/blog-posts/${slug}`);
    } catch (error) {
      console.warn('API not available, using mock data for blog post');
      const mockPost = this.mockData.blogPosts.find(post => 
        post.title.toLowerCase().replace(/\s+/g, '-') === slug
      );
      return {
        status: 'success' as const,
        data: mockPost || null
      };
    }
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
    return !!(token && user);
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
    storedData.blogPosts.push(newPost);
    apiService['saveStoredData']('blog_posts', storedData.blogPosts);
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

// Export types
export type { ApiResponse };