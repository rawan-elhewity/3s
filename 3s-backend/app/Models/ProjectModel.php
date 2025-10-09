<?php

namespace App\Models;

use CodeIgniter\Model;

class ProjectModel extends Model
{
    protected $table = 'projects';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $protectFields = true;
    protected $allowedFields = [
        'title',
        'slug',
        'description',
        'client',
        'location',
        'project_type',
        'area',
        'floors',
        'value',
        'duration',
        'status',
        'features',
        'achievements',
        'images'
    ];

    // Dates
    protected $useTimestamps = true;
    protected $dateFormat = 'datetime';
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';

    // Validation
    protected $validationRules = [
        'title' => 'required|min_length[3]|max_length[255]',
        'slug' => 'required|min_length[3]|max_length[255]|is_unique[projects.slug,id,{id}]',
        'description' => 'permit_empty|max_length[500]',
        'location' => 'permit_empty|max_length[100]',
        'client' => 'permit_empty|max_length[100]',
        'project_type' => 'permit_empty|max_length[100]',
        'duration' => 'permit_empty|max_length[50]',
        'value' => 'permit_empty|decimal',
        'status' => 'required|in_list[planning,in_progress,completed,on_hold]'
    ];

    protected $validationMessages = [
        'title' => [
            'required' => 'عنوان المشروع مطلوب',
            'min_length' => 'عنوان المشروع يجب أن يكون على الأقل 3 أحرف',
            'max_length' => 'عنوان المشروع يجب ألا يزيد عن 255 حرف'
        ],
        'slug' => [
            'required' => 'رابط المشروع مطلوب',
            'is_unique' => 'رابط المشروع موجود مسبقاً'
        ],
        'status' => [
            'required' => 'حالة المشروع مطلوبة',
            'in_list' => 'حالة المشروع غير صحيحة'
        ]
    ];

    protected $skipValidation = false;
    protected $cleanValidationRules = true;

    // Callbacks
    protected $allowCallbacks = true;
    protected $beforeInsert = ['generateSlug', 'processJsonFields'];
    protected $beforeUpdate = ['generateSlug', 'processJsonFields'];
    protected $afterFind = ['decodeJsonFields'];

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
     * Process JSON fields before saving
     */
    protected function processJsonFields(array $data)
    {
        $jsonFields = ['gallery', 'features', 'achievements'];
        
        foreach ($jsonFields as $field) {
            if (isset($data['data'][$field]) && is_array($data['data'][$field])) {
                $data['data'][$field] = json_encode($data['data'][$field]);
            }
        }
        
        return $data;
    }

    /**
     * Decode JSON fields after retrieval
     */
    protected function decodeJsonFields(array $data)
    {
        $jsonFields = ['gallery', 'features', 'achievements'];
        
        if (isset($data['data'])) {
            // Single record
            foreach ($jsonFields as $field) {
                if (isset($data['data'][$field]) && is_string($data['data'][$field])) {
                    $data['data'][$field] = json_decode($data['data'][$field], true) ?: [];
                }
            }
        } else {
            // Multiple records
            foreach ($data as &$record) {
                foreach ($jsonFields as $field) {
                    if (isset($record[$field]) && is_string($record[$field])) {
                        $record[$field] = json_decode($record[$field], true) ?: [];
                    }
                }
            }
        }
        
        return $data;
    }

    /**
     * Get projects by status
     */
    public function getByStatus($status, $limit = null)
    {
        $builder = $this->where('status', $status)
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit);
        }
        
        return $builder->findAll();
    }

    /**
     * Get project by slug
     */
    public function getBySlug($slug)
    {
        return $this->where('slug', $slug)->first();
    }

    /**
     * Get projects by category
     */
    public function getByCategory($category, $limit = null)
    {
        $builder = $this->where('category', $category)
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit);
        }
        
        return $builder->findAll();
    }

    /**
     * Get recent projects
     */
    public function getRecentProjects($limit = 6)
    {
        return $this->orderBy('created_at', 'DESC')
                   ->limit($limit)
                   ->findAll();
    }

    /**
     * Get completed projects
     */
    public function getCompletedProjects($limit = null)
    {
        return $this->getByStatus('completed', $limit);
    }

    /**
     * Get projects count by status
     */
    public function getCountByStatus($status = null)
    {
        if ($status) {
            return $this->where('status', $status)->countAllResults();
        }
        return $this->countAllResults();
    }

    /**
     * Get categories with project count
     */
    public function getCategories()
    {
        return $this->select('category, COUNT(*) as count')
                   ->groupBy('category')
                   ->orderBy('count', 'DESC')
                   ->findAll();
    }

    /**
     * Search projects
     */
    public function searchProjects($query, $limit = null)
    {
        $builder = $this->groupStart()
                       ->like('title', $query)
                       ->orLike('description', $query)
                       ->orLike('content', $query)
                       ->orLike('location', $query)
                       ->orLike('client', $query)
                       ->groupEnd()
                       ->orderBy('created_at', 'DESC');
        
        if ($limit) {
            $builder->limit($limit);
        }
        
        return $builder->findAll();
    }

    /**
     * Get projects statistics
     */
    public function getStatistics()
    {
        $stats = [];
        
        // Count by status
        $stats['total'] = $this->countAllResults();
        $stats['completed'] = $this->getCountByStatus('completed');
        $stats['in_progress'] = $this->getCountByStatus('in_progress');
        $stats['planning'] = $this->getCountByStatus('planning');
        $stats['on_hold'] = $this->getCountByStatus('on_hold');
        
        // Total budget
        $result = $this->selectSum('budget')->first();
        $stats['total_budget'] = $result['budget'] ?: 0;
        
        return $stats;
    }
}