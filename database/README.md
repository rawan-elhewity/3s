# Database Setup

This directory contains the database schema and sample data for the 3S Safety Engineering website.

## Files

- `schema.sql` - Complete database structure with tables, indexes, and constraints
- `sample_data.sql` - Sample data in Arabic for testing and development

## Setup Instructions

### 1. Create Database

```sql
CREATE DATABASE 3s_backend CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Import Schema

```bash
mysql -u your_username -p 3s_backend < schema.sql
```

### 3. Import Sample Data

```bash
mysql -u your_username -p 3s_backend < sample_data.sql
```

## Database Structure

### Main Tables

- **blog_posts** - Blog articles and news content
- **projects** - Company portfolio and project showcase
- **services** - Available safety services
- **contacts** - Contact form submissions
- **consultations** - Consultation booking requests
- **calculations** - Cost calculation requests
- **appointments** - Scheduled appointments
- **users** - Admin users for backend management
- **analytics** - Website analytics and tracking
- **pages** - Static pages content

### Configuration

Make sure to update your backend `.env` file with the correct database credentials:

```env
database.default.hostname = localhost
database.default.database = 3s_backend
database.default.username = your_username
database.default.password = your_password
database.default.DBDriver = MySQLi
```

## Notes

- All text content is in Arabic to match the target audience
- Sample data includes realistic content for testing
- Database uses UTF-8 encoding for proper Arabic text support
- Foreign key constraints are properly set up between related tables
