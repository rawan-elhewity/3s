-- 3S Safety Engineering Database Schema
-- Created for CodeIgniter 4 Backend

USE 3s_backend;

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    author VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    tags JSON,
    image VARCHAR(255),
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    read_time INT DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_created_at (created_at)
);

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    content LONGTEXT,
    location VARCHAR(100),
    client VARCHAR(100),
    duration VARCHAR(50),
    budget DECIMAL(15,2),
    status ENUM('planning', 'in_progress', 'completed', 'on_hold') DEFAULT 'planning',
    image VARCHAR(255),
    gallery JSON,
    features JSON,
    achievements JSON,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_created_at (created_at)
);

-- Services Table
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    content LONGTEXT,
    icon VARCHAR(100),
    price DECIMAL(10,2),
    duration VARCHAR(50),
    features JSON,
    status ENUM('active', 'inactive') DEFAULT 'active',
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_sort_order (sort_order)
);

-- Contacts Table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    company VARCHAR(100),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    service VARCHAR(100),
    status ENUM('new', 'in_progress', 'completed', 'closed') DEFAULT 'new',
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    assigned_to INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at)
);

-- Consultations Table
CREATE TABLE IF NOT EXISTS consultations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    company VARCHAR(100),
    project_type VARCHAR(100),
    project_location VARCHAR(100),
    budget VARCHAR(50),
    timeline VARCHAR(50),
    requirements TEXT,
    preferred_date DATE,
    status ENUM('pending', 'accepted', 'rejected', 'completed') DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at)
);

-- Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(100) NOT NULL,
    client_email VARCHAR(100) NOT NULL,
    client_phone VARCHAR(20),
    company VARCHAR(100),
    project_type VARCHAR(100),
    appointment_type ENUM('consultation', 'site_visit', 'phone_call', 'video_call') DEFAULT 'consultation',
    date DATE NOT NULL,
    time TIME NOT NULL,
    duration INT DEFAULT 60,
    location VARCHAR(255),
    meeting_link VARCHAR(255),
    status ENUM('scheduled', 'confirmed', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_date (date),
    INDEX idx_created_at (created_at)
);

-- Calculations Table
CREATE TABLE IF NOT EXISTS calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    company VARCHAR(100),
    project_type VARCHAR(100),
    building_area DECIMAL(10,2),
    floors INT,
    occupancy INT,
    special_requirements TEXT,
    estimated_cost DECIMAL(15,2),
    calculation_details JSON,
    status ENUM('pending', 'calculated', 'sent') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- Users Table (for admin authentication)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'editor', 'viewer') DEFAULT 'viewer',
    status ENUM('active', 'inactive') DEFAULT 'active',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- Insert default admin user
INSERT INTO users (username, email, password, full_name, role, status) VALUES
('admin', 'admin@3s-safety.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'مدير النظام', 'admin', 'active');

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, author, category, tags, image, status, read_time) VALUES
('أهمية السلامة الهندسية في المشاريع الإنشائية الحديثة', 'safety-engineering-importance', 'تعرف على أحدث معايير السلامة الهندسية وكيفية تطبيقها في المشاريع الإنشائية لضمان سلامة العاملين والمباني.', 'تفصيل كامل للمقالة...', 'م. أحمد السعيد', 'السلامة الهندسية', '["سلامة", "إنشاءات", "معايير"]', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop', 'published', 5),
('دليل شامل لتقييم المخاطر في المباني التجارية', 'risk-assessment-guide', 'خطوات عملية لتحديد وتقييم المخاطر المحتملة في المباني التجارية وكيفية وضع خطط فعالة لإدارة هذه المخاطر.', 'تفصيل كامل للمقالة...', 'م. فاطمة النوري', 'تقييم المخاطر', '["مخاطر", "تجارية", "تقييم"]', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop', 'published', 7),
('التقنيات الحديثة في فحص المباني والهياكل', 'modern-inspection-tech', 'استكشف أحدث التقنيات المستخدمة في فحص وتقييم المباني، بما في ذلك الطائرات بدون طيار والذكاء الاصطناعي.', 'تفصيل كامل للمقالة...', 'م. خالد المطيري', 'التقنيات الحديثة', '["تقنيات", "فحص", "ذكاء اصطناعي"]', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=400&fit=crop', 'published', 6),
('معايير السلامة في المستشفيات والمنشآت الطبية', 'hospital-safety-standards', 'دليل شامل لتطبيق معايير السلامة الخاصة بالمنشآت الطبية مع التركيز على سلامة المرضى والعاملين.', 'تفصيل كامل للمقالة...', 'د. سارة الزهراني', 'السلامة الطبية', '["مستشفيات", "طبية", "سلامة"]', 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=400&fit=crop', 'published', 8),
('التدريب المهني في مجال السلامة الهندسية', 'professional-training-safety', 'أهمية التدريب المستمر للمهندسين والفنيين في مجال السلامة الهندسية وأفضل الممارسات العالمية.', 'تفصيل كامل للمقالة...', 'م. محمد الأحمد', 'التدريب والتطوير', '["تدريب", "مهني", "تطوير"]', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop', 'published', 6),
('التحديات البيئية في السلامة الهندسية', 'environmental-challenges-safety', 'كيفية مواجهة التحديات البيئية في المشاريع الهندسية والحفاظ على الاستدامة البيئية.', 'تفصيل كامل للمقالة...', 'م. نورة السالم', 'البيئة والاستدامة', '["بيئة", "استدامة", "تحديات"]', 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=800&h=400&fit=crop', 'published', 7);

-- Insert sample projects
INSERT INTO projects (title, slug, category, description, content, location, client, duration, budget, status, image, features, achievements, start_date, end_date) VALUES
('مجمع الرياض التجاري الكبير', 'riyadh-commercial-complex', 'مباني تجارية', 'تقييم شامل للسلامة الهندسية لمجمع تجاري كبير في الرياض', 'وصف تفصيلي للمشروع...', 'الرياض', 'شركة التطوير العقاري', '18 شهر', 2500000.00, 'completed', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop', '["تقييم السلامة الشامل", "أنظمة الإنذار المبكر", "خطط الإخلاء"]', '["حصول على شهادة السلامة الدولية", "تدريب أكثر من 500 موظف"]', '2023-01-15', '2024-07-15'),
('مستشفى الملك فهد الجديد', 'king-fahd-hospital', 'مباني طبية', 'تطبيق معايير السلامة الطبية المتقدمة في مستشفى حديث', 'وصف تفصيلي للمشروع...', 'جدة', 'وزارة الصحة', '24 شهر', 5000000.00, 'in_progress', 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=400&fit=crop', '["أنظمة السلامة الطبية", "إدارة المخاطر البيولوجية", "أنظمة التهوية المتقدمة"]', '["تطبيق أحدث المعايير الدولية", "تدريب الكوادر الطبية"]', '2023-06-01', '2025-06-01'),
('مجمع جامعة الملك سعود العلمي', 'ksu-science-complex', 'مباني تعليمية', 'تقييم وتطوير أنظمة السلامة في المختبرات العلمية', 'وصف تفصيلي للمشروع...', 'الرياض', 'جامعة الملك سعود', '12 شهر', 1800000.00, 'completed', 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop', '["سلامة المختبرات", "أنظمة التهوية الخاصة", "إدارة المواد الكيميائية"]', '["حصول على اعتماد السلامة الأكاديمية", "تدريب أكثر من 300 طالب وأستاذ"]', '2023-03-01', '2024-03-01'),
('مصنع البتروكيماويات المتقدم', 'advanced-petrochemicals-plant', 'مباني صناعية', 'تطبيق أعلى معايير السلامة الصناعية في مصنع البتروكيماويات', 'وصف تفصيلي للمشروع...', 'الجبيل', 'شركة سابك', '30 شهر', 8000000.00, 'in_progress', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop', '["أنظمة السلامة الصناعية", "إدارة المخاطر الكيميائية", "أنظمة الإطفاء المتقدمة"]', '["تطبيق معايير السلامة العالمية", "تدريب أكثر من 1000 عامل"]', '2023-09-01', '2026-03-01'),
('برج الأعمال المركزي', 'central-business-tower', 'أبراج تجارية', 'تقييم شامل لأنظمة السلامة في برج تجاري عالي', 'وصف تفصيلي للمشروع...', 'الدمام', 'مجموعة العثيم', '15 شهر', 3200000.00, 'completed', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=400&fit=crop', '["أنظمة الإطفاء المتقدمة", "خطط الإخلاء العمودي", "أنظمة التحكم في الدخان"]', '["حصول على شهادة السلامة للأبراج العالية", "تدريب جميع المستأجرين"]', '2023-04-01', '2024-07-01'),
('مركز التسوق الكبير', 'grand-shopping-center', 'مراكز تجارية', 'تطوير أنظمة السلامة والأمان في مركز تسوق كبير', 'وصف تفصيلي للمشروع...', 'الخبر', 'شركة المراكز التجارية', '10 شهر', 1500000.00, 'completed', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop', '["أنظمة الأمان والمراقبة", "إدارة الحشود", "أنظمة الإنذار المبكر"]', '["تطبيق أحدث تقنيات الأمان", "تدريب أكثر من 200 موظف"]', '2023-08-01', '2024-06-01');

-- Insert sample services
INSERT INTO services (title, slug, description, content, icon, price, duration, features, status, sort_order) VALUES
('تقييم السلامة الهندسية', 'safety-assessment', 'تقييم شامل لجميع جوانب السلامة في المشاريع الهندسية والإنشائية', 'خدمة شاملة لتقييم السلامة...', 'Shield', 15000.00, '2-4 أسابيع', '["فحص شامل للموقع", "تقرير مفصل", "توصيات عملية", "متابعة التنفيذ"]', 'active', 1),
('استشارات السلامة المهنية', 'occupational-safety-consulting', 'استشارات متخصصة في السلامة المهنية وحماية العاملين', 'استشارات متخصصة في السلامة المهنية...', 'Users', 8000.00, '1-2 أسبوع', '["تحليل بيئة العمل", "وضع إجراءات السلامة", "تدريب الموظفين", "متابعة دورية"]', 'active', 2),
('تدقيق أنظمة الحماية من الحرائق', 'fire-protection-audit', 'فحص وتدقيق شامل لأنظمة الحماية من الحرائق والإطفاء', 'خدمة تدقيق شاملة لأنظمة الحماية من الحرائق...', 'Flame', 12000.00, '1-3 أسابيع', '["فحص أنظمة الإنذار", "تدقيق أنظمة الإطفاء", "مراجعة خطط الإخلاء", "تقرير الامتثال"]', 'active', 3),
('تقييم المخاطر البيئية', 'environmental-risk-assessment', 'تحليل وتقييم المخاطر البيئية في المشاريع الصناعية والتجارية', 'خدمة تقييم شاملة للمخاطر البيئية...', 'Leaf', 10000.00, '2-3 أسابيع', '["تحليل التأثير البيئي", "تقييم المخاطر", "خطة الإدارة البيئية", "متابعة الامتثال"]', 'active', 4);