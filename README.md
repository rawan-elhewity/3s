# 3S Safety Engineering Website

A comprehensive full-stack web application for 3S Safety Engineering company, providing safety consulting, inspection, and training services in Saudi Arabia.

## 🏗️ Project Structure

```
3s/
├── 3s/                    # Frontend (React + TypeScript + Vite)
├── 3s-backend/           # Backend (CodeIgniter 4 PHP)
├── database/             # Database schema and sample data
└── README.md            # This file
```

## 🚀 Features

### Frontend Features
- **Modern React Application** with TypeScript and Vite
- **Responsive Design** with Tailwind CSS
- **Multi-language Support** (Arabic/English)
- **Interactive Components**:
  - Cost Calculator for safety services
  - Consultation booking form
  - Project portfolio showcase
  - Blog system with search and filtering
  - Contact forms

### Backend Features
- **RESTful API** built with CodeIgniter 4
- **MySQL Database** with comprehensive schema
- **Admin Panel** for content management
- **API Endpoints** for:
  - Blog posts management
  - Projects portfolio
  - Services catalog
  - Contact form handling
  - Consultation bookings
  - Cost calculations

### Database Features
- **Comprehensive Schema** with 10+ tables
- **Sample Data** in Arabic for testing
- **Proper Relationships** between entities
- **Analytics Tracking** capabilities

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **Recharts** for analytics visualization

### Backend
- **CodeIgniter 4** PHP framework
- **MySQL** database
- **RESTful API** architecture
- **JWT Authentication** (for admin)
- **File Upload** handling

### Development Tools
- **ESLint** for code linting
- **TypeScript** for type safety
- **Git** for version control
- **npm/bun** for package management

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **PHP** (v8.1 or higher)
- **MySQL** (v8.0 or higher)
- **Composer** (for PHP dependencies)
- **Git** for version control

## 🚀 Installation & Setup

### 1. Clone the Repository

\`\`\`bash
git clone <repository-url>
cd 3s
\`\`\`

### 2. Frontend Setup

\`\`\`bash
cd 3s
npm install
cp .env.example .env.local
\`\`\`

Edit \`.env.local\` and configure:
\`\`\`env
VITE_API_BASE_URL=http://localhost:8080
\`\`\`

### 3. Backend Setup

\`\`\`bash
cd ../3s-backend
composer install
cp env .env
\`\`\`

Edit \`.env\` and configure database:
\`\`\`env
database.default.hostname = localhost
database.default.database = 3s_backend
database.default.username = your_username
database.default.password = your_password
database.default.DBDriver = MySQLi
\`\`\`

### 4. Database Setup

1. Create MySQL database:
\`\`\`sql
CREATE DATABASE 3s_backend CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
\`\`\`

2. Import the database schema:
\`\`\`bash
mysql -u your_username -p 3s_backend < database/schema.sql
\`\`\`

3. Import sample data:
\`\`\`bash
mysql -u your_username -p 3s_backend < database/sample_data.sql
\`\`\`

## 🏃‍♂️ Running the Application

### Start Backend Server
\`\`\`bash
cd 3s-backend
php spark serve --port=8080
\`\`\`

### Start Frontend Development Server
\`\`\`bash
cd 3s
npm run dev
\`\`\`

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Admin Panel**: http://localhost:3000/admin

## 📚 API Documentation

### Base URL
\`\`\`
http://localhost:8080/api
\`\`\`

### Main Endpoints

#### Blog Posts
- \`GET /blog-posts\` - Get all published blog posts
- \`GET /blog-posts/{slug}\` - Get specific blog post

#### Projects
- \`GET /projects\` - Get all projects
- \`GET /projects/{slug}\` - Get specific project

#### Services
- \`GET /services\` - Get all services
- \`GET /services/{slug}\` - Get specific service

#### Contact
- \`POST /contact\` - Submit contact form

#### Consultations
- \`POST /consultations\` - Book consultation

#### Calculations
- \`POST /calculations\` - Submit cost calculation request

### Response Format
\`\`\`json
{
  "success": true,
  "data": [...],
  "total": 10,
  "message": "Success message"
}
\`\`\`

## 🗂️ Database Schema

### Main Tables
- \`blog_posts\` - Blog articles and news
- \`projects\` - Company portfolio projects
- \`services\` - Available services
- \`contacts\` - Contact form submissions
- \`consultations\` - Consultation bookings
- \`calculations\` - Cost calculation requests
- \`appointments\` - Scheduled appointments
- \`users\` - Admin users
- \`analytics\` - Website analytics
- \`pages\` - Static pages content

## 🔧 Development

### Frontend Development
\`\`\`bash
cd 3s
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
\`\`\`

### Backend Development
\`\`\`bash
cd 3s-backend
php spark serve      # Start development server
php spark migrate    # Run database migrations
php spark db:seed    # Seed database with sample data
\`\`\`

## 🚀 Deployment

### Frontend Deployment
1. Build the application:
\`\`\`bash
npm run build
\`\`\`

2. Deploy the \`dist\` folder to your web server

### Backend Deployment
1. Upload files to your server
2. Configure web server (Apache/Nginx)
3. Set up database connection
4. Configure environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## 📝 License

This project is proprietary software developed for 3S Safety Engineering.

## 📞 Support

For support and inquiries:
- **Website**: [3S Safety Engineering](https://3s-safety.com)
- **Email**: info@3s-safety.com
- **Phone**: +966 XX XXX XXXX

## 🏢 About 3S Safety Engineering

3S Safety Engineering is a leading safety consulting company in Saudi Arabia, specializing in:
- Industrial safety consulting
- Fire safety systems
- Safety training programs
- Risk assessment and management
- Compliance auditing
- Emergency response planning

---

**Built with ❤️ for 3S Safety Engineering**
