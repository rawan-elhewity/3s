# 3S Safety Engineering - Full Stack Website

A complete full-stack website for 3S Safety Engineering company built with React (Frontend) and CodeIgniter 4 (Backend).

## 🚀 Features

### Frontend (React + TypeScript)
- ✅ **Modern UI** - Beautiful, responsive design with Arabic RTL support
- ✅ **Admin Dashboard** - Complete admin panel for content management
- ✅ **API Integration** - Full API integration with backend (with mock data fallback)
- ✅ **Authentication** - JWT-based authentication system
- ✅ **Real-time Updates** - Live data updates and notifications
- ✅ **Mobile Responsive** - Perfect on all devices
- ✅ **SEO Optimized** - Meta tags and structured data
- ✅ **Offline Ready** - Works with mock data when backend is unavailable

### Backend (CodeIgniter 4)
- ✅ **RESTful API** - Complete REST API for all operations
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Role-based Access** - Admin, Editor, Viewer roles
- ✅ **Database Management** - MySQL with optimized queries
- ✅ **File Upload** - Image and document handling
- ✅ **Email Integration** - Automated email notifications
- ✅ **Analytics Tracking** - Website visitor analytics

### Content Management
- ✅ **Blog System** - Articles with categories and tags
- ✅ **Services Management** - Dynamic service pages
- ✅ **Projects Portfolio** - Showcase completed projects
- ✅ **Contact Management** - Handle inquiries and consultations
- ✅ **Appointment System** - Schedule and manage meetings
- ✅ **Cost Calculator** - Interactive pricing calculator

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful UI components
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Lucide Icons** - Beautiful icon library

### Backend
- **CodeIgniter 4** - PHP framework
- **MySQL** - Database
- **JWT** - Authentication
- **Composer** - PHP dependency management

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn (for frontend)
- PHP 8.1+ with Composer (for backend - optional)
- MySQL 5.7+ (for backend - optional)
- Git

### 🚀 Quick Start (Frontend Only - Works Immediately!)

**The frontend works with mock data, so you can run it immediately without backend setup!**

```bash
# 1. Clone Repository
git clone <repository-url>
cd 3s-safety-engineering

# 2. Install Dependencies
npm install

# 3. Start Development Server
npm run dev

# 4. Open in Browser
# Frontend: http://localhost:5173
# Admin Panel: http://localhost:5173/admin
```

**That's it! The website will work immediately with mock data.**

### 🔧 Full Stack Setup (Optional - For Production)

### 1. Clone Repository
```bash
git clone <repository-url>
cd 3s-safety-engineering
```

### 2. Backend Setup
```bash
# Navigate to backend
cd 3s-backend

# Install PHP dependencies
composer install --no-dev --optimize-autoloader

# Copy environment file
cp env .env

# Edit .env with your database credentials
nano .env
```

Update database settings in `.env`:
```env
database.default.hostname = localhost
database.default.database = 3s_backend
database.default.username = your_db_user
database.default.password = your_db_password
```

### 3. Database Setup
```bash
# Create database
mysql -u root -p
CREATE DATABASE 3s_backend CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;

# Import schema
mysql -u root -p 3s_backend < database_schema.sql
```

### 4. Frontend Setup
```bash
# Navigate to frontend (from project root)
cd src  # Wait, this is already in the right place

# Install dependencies
npm install

# Copy environment file
cp .env.local .env.local  # Already created

# Edit API URL in .env.local
echo "VITE_API_BASE_URL=http://localhost:8080" > .env.local
```

### 5. Start Development Servers

#### Terminal 1 - Backend
```bash
cd 3s-backend
php spark serve
# Server will run on http://localhost:8080
```

#### Terminal 2 - Frontend
```bash
npm run dev
# Server will run on http://localhost:5173
```

### 6. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **Admin Panel**: http://localhost:5173/admin

## 🔐 Default Admin Credentials

After database setup, create an admin user:
```sql
INSERT INTO users (username, email, password, full_name, role, status) VALUES
('admin', 'admin@3s-safety.com', '$2y$10$hash_here', 'مدير النظام', 'admin', 'active');
```

## 📁 Project Structure

```
3s-safety-engineering/
├── 📁 src/                          # Frontend React App
│   ├── 📁 admin/                    # Admin Dashboard Components
│   ├── 📁 components/               # Reusable Components
│   ├── 📁 pages/                    # Page Components
│   ├── 📁 lib/                      # Utilities & API
│   └── 📁 assets/                   # Images & Static Files
├── 📁 3s-backend/                   # Backend CodeIgniter App
│   ├── 📁 app/
│   │   ├── 📁 Controllers/          # API Controllers
│   │   ├── 📁 Models/              # Database Models
│   │   └── 📁 Config/              # Configuration Files
│   ├── 📁 public/                  # Public Files
│   └── 📁 writable/                # Cache & Logs
├── 📄 database_schema.sql          # Database Schema
├── 📄 README.md                    # This file
└── 📄 .env.local                   # Frontend Environment
```

## 🔗 API Endpoints

### Public Endpoints
```http
GET    /api/blog/posts              # Get blog posts
GET    /api/services                # Get services
GET    /api/projects                # Get projects
POST   /api/contacts                # Submit contact form
POST   /api/consultations           # Submit consultation
POST   /api/calculations            # Submit cost calculation
```

### Admin Endpoints (Require JWT Token)
```http
GET    /api/admin/contacts          # List contacts
PUT    /api/admin/contacts/{id}/status # Update contact status
GET    /api/admin/analytics/dashboard # Dashboard stats
POST   /api/admin/blog/posts        # Create blog post
# ... more admin endpoints
```

## 🚀 Deployment

### Frontend Deployment
```bash
# Build for production
npm run build

# Upload dist/ folder to your hosting
# Example: Vercel, Netlify, or any static hosting
```

### Backend Deployment (cPanel)
```bash
# Upload 3s-backend/ to your cPanel public_html/api/
# Update .env with production database credentials
# Set proper file permissions
chmod -R 755 .
chmod -R 777 writable/
```

## 🔧 Development Commands

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
composer install     # Install dependencies
php spark serve      # Start development server
php spark migrate    # Run database migrations
php spark db:seed    # Seed database
```

## 🧪 Testing

### API Testing
```bash
# Test contact form submission
curl -X POST http://localhost:8080/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+966123456789",
    "message": "Test message"
  }'
```

### Frontend Testing
```bash
# Run tests (if implemented)
npm test
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Input Validation** - Server-side validation
- **CSRF Protection** - Cross-site request forgery protection
- **SQL Injection Prevention** - Parameterized queries
- **XSS Protection** - Output sanitization
- **Rate Limiting** - API rate limiting
- **HTTPS Only** - Secure connections

## 📊 Performance Optimizations

- **Lazy Loading** - Images and components
- **Code Splitting** - Route-based splitting
- **Caching** - API response caching
- **Compression** - Gzip compression
- **CDN Ready** - Static asset optimization
- **Database Indexing** - Optimized queries

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Issues**
   - Check if backend server is running
   - Verify API_BASE_URL in .env.local
   - Check CORS settings

2. **Database Connection**
   - Verify database credentials in .env
   - Ensure database exists and is accessible
   - Check MySQL server status

3. **Build Issues**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

4. **Permission Issues**
   - Set proper file permissions for backend
   - Ensure writable/ directory is writable

## 📞 Support

For support and questions:
- **Documentation**: Check this README
- **Issues**: Create GitHub issue
- **Email**: support@3s-safety.com

## 📄 License

This project is licensed under the MIT License.

---

## 🎯 Quick Start Summary

1. **Setup Backend**: `cd 3s-backend && composer install && php spark serve`
2. **Setup Database**: Import `database_schema.sql`
3. **Setup Frontend**: `npm install && npm run dev`
4. **Access**: Frontend at http://localhost:5173, API at http://localhost:8080

**Happy coding! 🚀**
