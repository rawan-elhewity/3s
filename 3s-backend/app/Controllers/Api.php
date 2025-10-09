<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class Api extends ResourceController
{
    protected $format = 'json';

    /**
     * Get published blog posts for public frontend
     */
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
            // Get published blog posts
            $blogPosts = $blogPostModel->getPublishedPosts();
            
            // Format data for frontend
            $formattedPosts = [];
            foreach ($blogPosts as $post) {
                $formattedPosts[] = [
                    'id' => $post['id'],
                    'title' => $post['title'],
                    'slug' => $post['slug'],
                    'excerpt' => $post['excerpt'],
                    'content' => $post['content'],
                    'author_id' => $post['author_id'],
                    'meta_description' => $post['meta_description'],
                    'meta_keywords' => $post['meta_keywords'],
                    'featured_image' => $post['featured_image'],
                    'status' => $post['status'],
                    'views' => $post['views'],
                    'date' => $post['created_at']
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
                'message' => 'Error fetching blog posts: ' . $e->getMessage()
            ]);
        }
    }

    /**
     * Get a single blog post by slug
     */
    public function blogPost($slug = null)
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        if (!$slug) {
            return $this->response->setStatusCode(400)->setJSON([
                'success' => false,
                'message' => 'Blog post slug is required'
            ]);
        }

        // Load BlogPost model
        $blogPostModel = new \App\Models\BlogPostModel();
        
        try {
            $post = $blogPostModel->getBySlug($slug);
            
            if (!$post || $post['status'] !== 'published') {
                return $this->response->setStatusCode(404)->setJSON([
                    'success' => false,
                    'message' => 'Blog post not found'
                ]);
            }

            $formattedPost = [
                'id' => $post['id'],
                'title' => $post['title'],
                'slug' => $post['slug'],
                'excerpt' => $post['excerpt'],
                'content' => $post['content'],
                'author' => $post['author'],
                'category' => $post['category'],
                'tags' => json_decode($post['tags'], true) ?: [],
                'image' => $post['image'],
                'readTime' => $post['read_time'],
                'date' => $post['created_at']
            ];

            return $this->response->setJSON([
                'success' => true,
                'data' => $formattedPost
            ]);
        } catch (\Exception $e) {
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'message' => 'Error fetching blog post: ' . $e->getMessage()
            ]);
        }
    }

    /**
     * Get projects for public frontend
     */
    public function projects()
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
            // Get all projects (or filter by status if needed)
            $projects = $projectModel->orderBy('created_at', 'DESC')->findAll();
            
            // Format data for frontend
            $formattedProjects = [];
            foreach ($projects as $project) {
                $formattedProjects[] = [
                    'id' => $project['id'],
                    'title' => $project['title'],
                    'slug' => $project['slug'],
                    'description' => $project['description'],
                    'client' => $project['client'],
                    'location' => $project['location'],
                    'project_type' => $project['project_type'],
                    'area' => $project['area'],
                    'floors' => $project['floors'],
                    'value' => $project['value'],
                    'duration' => $project['duration'],
                    'status' => $project['status'],
                    'features' => json_decode($project['features'], true) ?: [],
                    'achievements' => json_decode($project['achievements'], true) ?: [],
                    'images' => json_decode($project['images'], true) ?: [],
                    'date' => $project['created_at']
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
                'message' => 'Error fetching projects: ' . $e->getMessage()
            ]);
        }
    }

    /**
     * Get a single project by slug
     */
    public function project($slug = null)
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        if (!$slug) {
            return $this->response->setStatusCode(400)->setJSON([
                'success' => false,
                'message' => 'Project slug is required'
            ]);
        }

        // Load Project model
        $projectModel = new \App\Models\ProjectModel();
        
        try {
            $project = $projectModel->getBySlug($slug);
            
            if (!$project) {
                return $this->response->setStatusCode(404)->setJSON([
                    'success' => false,
                    'message' => 'Project not found'
                ]);
            }

            $formattedProject = [
                'id' => $project['id'],
                'title' => $project['title'],
                'slug' => $project['slug'],
                'category' => $project['category'],
                'description' => $project['description'],
                'content' => $project['content'],
                'location' => $project['location'],
                'client' => $project['client'],
                'duration' => $project['duration'],
                'budget' => $project['budget'],
                'status' => $project['status'],
                'image' => $project['image'],
                'gallery' => json_decode($project['gallery'], true) ?: [],
                'features' => json_decode($project['features'], true) ?: [],
                'achievements' => json_decode($project['achievements'], true) ?: [],
                'startDate' => $project['start_date'],
                'endDate' => $project['end_date'],
                'date' => $project['created_at']
            ];

            return $this->response->setJSON([
                'success' => true,
                'data' => $formattedProject
            ]);
        } catch (\Exception $e) {
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'message' => 'Error fetching project: ' . $e->getMessage()
            ]);
        }
    }

    /**
     * Submit contact form
     */
    public function contact()
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        // Handle preflight requests
        if ($this->request->getMethod() === 'options') {
            return $this->response->setStatusCode(200);
        }

        if ($this->request->getMethod() !== 'post') {
            return $this->response->setStatusCode(405)->setJSON([
                'success' => false,
                'message' => 'Method not allowed'
            ]);
        }

        $data = $this->request->getJSON(true) ?: json_decode($this->request->getBody(), true);
        
        // Basic validation
        $required = ['name', 'email', 'message'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                return $this->response->setStatusCode(400)->setJSON([
                    'success' => false,
                    'message' => "Field {$field} is required"
                ]);
            }
        }

        // Here you would typically save to database or send email
        // For now, just return success
        return $this->response->setJSON([
            'success' => true,
            'message' => 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.'
        ]);
    }

    /**
     * Submit consultation request
     */
    public function consultation()
    {
        // Set CORS headers
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

        // Handle preflight requests
        if ($this->request->getMethod() === 'options') {
            return $this->response->setStatusCode(200);
        }

        if ($this->request->getMethod() !== 'post') {
            return $this->response->setStatusCode(405)->setJSON([
                'success' => false,
                'message' => 'Method not allowed'
            ]);
        }

        $data = $this->request->getJSON(true) ?: json_decode($this->request->getBody(), true);
        
        // Basic validation
        $required = ['name', 'email', 'projectType'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                return $this->response->setStatusCode(400)->setJSON([
                    'success' => false,
                    'message' => "Field {$field} is required"
                ]);
            }
        }

        // Here you would typically save to database
        // For now, just return success
        return $this->response->setJSON([
            'success' => true,
            'message' => 'تم إرسال طلب الاستشارة بنجاح. سنتواصل معك قريباً.'
        ]);
    }
}