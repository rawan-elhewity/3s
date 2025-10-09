<?php

namespace App\Models;

use CodeIgniter\Model;

class BlogPostModel extends Model
{
    protected $table = 'blog_posts';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'title',
        'slug',
        'excerpt',
        'content',
        'author_id',
        'meta_description',
        'meta_keywords',
        'featured_image',
        'status',
        'views'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'title' => 'required|min_length[3]|max_length[255]',
        'slug' => 'required|min_length[3]|max_length[255]|is_unique[blog_posts.slug,id,{id}]',
        'excerpt' => 'permit_empty|max_length[500]',
        'content' => 'required',
        'author_id' => 'permit_empty|integer',
        'status' => 'required|in_list[draft,published,archived]'
    ];

    protected $validationMessages = [
        'title' => [
            'required' => 'عنوان المقال مطلوب',
            'min_length' => 'عنوان المقال يجب أن يكون على الأقل 3 أحرف',
            'max_length' => 'عنوان المقال يجب ألا يزيد عن 255 حرف'
        ],
        'slug' => [
            'required' => 'رابط المقال مطلوب',
            'is_unique' => 'رابط المقال موجود مسبقاً'
        ],
        'content' => [
            'required' => 'محتوى المقال مطلوب'
        ],
        'status' => [
            'required' => 'حالة المقال مطلوبة',
            'in_list' => 'حالة المقال غير صحيحة'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    // Callbacks
    protected $allowCallbacks = true;
    protected $beforeInsert = ['generateSlug'];
    protected $beforeUpdate = ['generateSlug'];

    /**
     * Generate slug from title if not provided
     */
    protected function generateSlug(array $data)
    {
        if (isset($data['data']['title']) && empty($data['data']['slug'])) {
            $data['data']['slug'] = url_title($data['data']['title'], '-', true);
        }
        return $data;
    }

    /**
     * Get published blog posts
     */
    public function getPublishedPosts($limit = null, $offset = 0)
    {
        $builder = $this->where('status', 'published')
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit, $offset);
        }
        
        return $builder->findAll();
    }

    /**
     * Get blog post by slug
     */
    public function getBySlug($slug)
    {
        return $this->where('slug', $slug)->first();
    }

    /**
     * Get posts by category
     */
    public function getByCategory($category, $limit = null)
    {
        $builder = $this->where('category', $category)
                       ->where('status', 'published')
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit);
        }
        
        return $builder->findAll();
    }

    /**
     * Search posts
     */
    public function searchPosts($query, $limit = null)
    {
        $builder = $this->groupStart()
                       ->like('title', $query)
                       ->orLike('excerpt', $query)
                       ->orLike('content', $query)
                       ->groupEnd()
                       ->where('status', 'published')
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit);
        }
        
        return $builder->findAll();
    }

    /**
     * Get recent posts
     */
    public function getRecentPosts($limit = 5)
    {
        return $this->where('status', 'published')
                   ->orderBy('created_at', 'DESC')
                   ->limit($limit)
                   ->findAll();
    }

    /**
     * Get posts count by status
     */
    public function getCountByStatus($status = null)
    {
        if ($status) {
            return $this->where('status', $status)->countAllResults();
        }
        return $this->countAllResults();
    }

    /**
     * Get categories with post count
     */
    public function getCategories()
    {
        return $this->select('category, COUNT(*) as count')
                   ->where('status', 'published')
                   ->groupBy('category')
                   ->orderBy('count', 'DESC')
                   ->findAll();
    }
}