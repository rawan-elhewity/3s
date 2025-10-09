<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class Admin extends ResourceController
{
    protected $format = 'json';

    // Authentication check
    private function checkAuth()
    {
        // Simple authentication check - in production, use proper JWT or session
        $authHeader = $this->request->getHeaderLine('Authorization');
        if (empty($authHeader) || !str_contains($authHeader, 'Bearer admin-token')) {
            return $this->failUnauthorized('Unauthorized access');
        }
        return true;
    }

    // Dashboard Analytics
    public function dashboard()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $data = [
            'total_contacts' => 150,
            'total_consultations' => 45,
            'total_calculations' => 78,
            'total_appointments' => 23,
            'monthly_stats' => [
                'contacts' => [12, 15, 18, 22, 28, 35, 42, 38, 45, 52, 48, 55],
                'consultations' => [3, 5, 7, 8, 12, 15, 18, 16, 20, 22, 19, 25]
            ],
            'status_distribution' => [
                'new' => 25,
                'reviewing' => 15,
                'completed' => 85,
                'cancelled' => 5
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $data,
            'message' => 'Dashboard data retrieved successfully'
        ]);
    }

    // Contacts Management
    public function contacts()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $contacts = [
            [
                'id' => 1,
                'name' => 'أحمد محمد',
                'email' => 'ahmed@example.com',
                'phone' => '+966501234567',
                'company' => 'شركة البناء الحديث',
                'subject' => 'استفسار عن خدمات التقييم',
                'message' => 'نود معرفة المزيد عن خدمات تقييم السلامة الهندسية وتكلفتها...',
                'service' => 'تقييم السلامة الهندسية',
                'status' => 'جديد',
                'priority' => 'عالية',
                'date' => '2024-01-15T10:30:00Z',
                'replies' => []
            ],
            [
                'id' => 2,
                'name' => 'فاطمة النوري',
                'email' => 'fatima@example.com',
                'phone' => '+966502345678',
                'company' => 'مؤسسة التطوير العقاري',
                'subject' => 'طلب استشارة هندسية',
                'message' => 'نحتاج استشارة هندسية لمشروع سكني جديد...',
                'service' => 'الاستشارات الهندسية',
                'status' => 'قيد المراجعة',
                'priority' => 'متوسطة',
                'date' => '2024-01-14T14:20:00Z',
                'replies' => []
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $contacts,
            'message' => 'Contacts retrieved successfully'
        ]);
    }

    // Update Contact Status
    public function updateContactStatus($id = null)
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $data = json_decode($this->request->getBody(), true);
        
        if (!$id || !isset($data['status'])) {
            return $this->fail('Missing required parameters');
        }

        return $this->respond([
            'status' => 'success',
            'message' => 'Contact status updated successfully',
            'data' => [
                'id' => $id,
                'status' => $data['status'],
                'updated_at' => date('Y-m-d H:i:s')
            ]
        ]);
    }

    // Consultations Management
    public function consultations()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $consultations = [
            [
                'id' => 1,
                'name' => 'خالد المطيري',
                'email' => 'khalid@example.com',
                'project_type' => 'مبنى تجاري',
                'requirements' => 'استشارة شاملة للمشروع',
                'status' => 'جديد',
                'created_at' => '2024-01-15 10:30:00'
            ],
            [
                'id' => 2,
                'name' => 'سارة العتيبي',
                'email' => 'sara@example.com',
                'project_type' => 'مبنى سكني',
                'requirements' => 'تقييم السلامة الهندسية',
                'status' => 'قيد المراجعة',
                'created_at' => '2024-01-14 15:45:00'
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $consultations,
            'message' => 'Consultations retrieved successfully'
        ]);
    }

    // Calculations Management
    public function calculations()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $calculations = [
            [
                'id' => 1,
                'name' => 'محمد الأحمد',
                'email' => 'mohammed@example.com',
                'project_type' => 'مكتبي',
                'area' => 500,
                'estimated_cost' => 25000,
                'status' => 'مكتمل',
                'created_at' => '2024-01-15 10:30:00'
            ],
            [
                'id' => 2,
                'name' => 'نورا السعيد',
                'email' => 'nora@example.com',
                'project_type' => 'تجاري',
                'area' => 1200,
                'estimated_cost' => 60000,
                'status' => 'قيد المعالجة',
                'created_at' => '2024-01-14 16:20:00'
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $calculations,
            'message' => 'Calculations retrieved successfully'
        ]);
    }

    // Appointments Management
    public function appointments()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $appointments = [
            [
                'id' => 1,
                'name' => 'عبدالله الزهراني',
                'email' => 'abdullah@example.com',
                'phone' => '+966503456789',
                'appointment_date' => '2024-01-20 10:00:00',
                'service_type' => 'استشارة',
                'status' => 'مؤكد',
                'created_at' => '2024-01-15 10:30:00'
            ],
            [
                'id' => 2,
                'name' => 'ريم القحطاني',
                'email' => 'reem@example.com',
                'phone' => '+966504567890',
                'appointment_date' => '2024-01-22 14:00:00',
                'service_type' => 'تقييم',
                'status' => 'في الانتظار',
                'created_at' => '2024-01-16 11:15:00'
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $appointments,
            'message' => 'Appointments retrieved successfully'
        ]);
    }

    // Update Appointment Status
    public function updateAppointmentStatus($id = null)
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $data = json_decode($this->request->getBody(), true);
        
        if (!$id || !isset($data['status'])) {
            return $this->fail('Missing required parameters');
        }

        return $this->respond([
            'status' => 'success',
            'message' => 'Appointment status updated successfully',
            'data' => [
                'id' => $id,
                'status' => $data['status'],
                'updated_at' => date('Y-m-d H:i:s')
            ]
        ]);
    }

    // Blog Posts Management
    public function blogPosts()
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        // Handle preflight requests
        if ($this->request->getMethod() === 'options') {
            return $this->response->setStatusCode(200);
        }

        // Load BlogPost model
        $blogPostModel = new \App\Models\BlogPostModel();
        
        try {
            // Get all blog posts
            $blogPosts = $blogPostModel->orderBy('created_at', 'DESC')->findAll();
            
            // Format data for admin interface
            $formattedPosts = [];
            foreach ($blogPosts as $post) {
                $formattedPosts[] = [
                    'id' => $post['id'],
                    'title' => $post['title'],
                    'author' => $post['author'],
                    'category' => $post['category'],
                    'status' => $post['status'] === 'published' ? 'منشور' : 
                              ($post['status'] === 'draft' ? 'مسودة' : 'مؤرشف'),
                    'created_at' => $post['created_at'],
                    'updated_at' => $post['updated_at']
                ];
            }

            return $this->response->setJSON([
                'success' => true,
                'data' => $formattedPosts,
                'total' => count($formattedPosts)
            ]);
        } catch (\Exception $e) {
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'message' => 'خطأ في جلب المقالات: ' . $e->getMessage()
            ]);
        }
    }

    // Services Management
    public function adminServices()
    {
        // Add CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        $auth = $this->checkAuth();
        if ($auth !== true) return $auth;

        $services = [
            [
                'id' => 1,
                'title' => 'تقييم السلامة الهندسية',
                'description' => 'تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية',
                'icon' => 'Shield',
                'status' => 'نشط',
                'created_at' => '2024-01-01 00:00:00',
                'updated_at' => '2024-01-01 00:00:00'
            ]
        ];

        return $this->respond([
            'status' => 'success',
            'data' => $services,
            'message' => 'Services retrieved successfully'
        ]);
    }

    // Projects Management
    public function adminProjects()
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        // Handle preflight requests
        if ($this->request->getMethod() === 'options') {
            return $this->response->setStatusCode(200);
        }

        // Load Project model
        $projectModel = new \App\Models\ProjectModel();
        
        try {
            // Get all projects
            $projects = $projectModel->orderBy('created_at', 'DESC')->findAll();
            
            // Format data for admin interface
            $formattedProjects = [];
            foreach ($projects as $project) {
                $statusMap = [
                    'planning' => 'تخطيط',
                    'in_progress' => 'قيد التنفيذ',
                    'completed' => 'مكتمل',
                    'on_hold' => 'متوقف'
                ];
                
                $formattedProjects[] = [
                    'id' => $project['id'],
                    'title' => $project['title'],
                    'category' => $project['category'],
                    'description' => $project['description'],
                    'status' => $statusMap[$project['status']] ?? $project['status'],
                    'location' => $project['location'],
                    'client' => $project['client'],
                    'duration' => $project['duration'],
                    'budget' => $project['budget'],
                    'created_at' => $project['created_at'],
                    'updated_at' => $project['updated_at']
                ];
            }

            return $this->response->setJSON([
                'success' => true,
                'data' => $formattedProjects,
                'total' => count($formattedProjects)
            ]);
        } catch (\Exception $e) {
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'message' => 'خطأ في جلب المشاريع: ' . $e->getMessage()
            ]);
        }
    }

    // Login
    public function login()
    {
        // Set CORS headers for all responses
        $this->response->setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
        
        $data = json_decode($this->request->getBody(), true);
        
        if (!isset($data['username']) || !isset($data['password'])) {
            return $this->fail('Missing username or password');
        }

        // Simple authentication - in production, use proper password hashing
        if ($data['username'] === 'admin' && $data['password'] === 'admin123') {
            return $this->respond([
                'status' => 'success',
                'message' => 'Login successful',
                'data' => [
                    'token' => 'admin-token',
                    'user' => [
                        'id' => 1,
                        'username' => 'admin',
                        'role' => 'administrator'
                    ]
                ]
            ]);
        }

        return $this->failUnauthorized('Invalid credentials');
    }

    // Handle OPTIONS requests for CORS preflight
    public function options()
    {
        // Set CORS headers for preflight requests
        $this->response->setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
        $this->response->setHeader('Access-Control-Max-Age', '86400');
        
        return $this->response->setStatusCode(200);
    }
}