-- MySQL dump 10.13  Distrib 9.4.0, for macos14.7 (x86_64)
--
-- Host: localhost    Database: 3s_backend
-- ------------------------------------------------------
-- Server version	9.4.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `analytics`
--

LOCK TABLES `analytics` WRITE;
/*!40000 ALTER TABLE `analytics` DISABLE KEYS */;
/*!40000 ALTER TABLE `analytics` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `blog_categories`
--

LOCK TABLES `blog_categories` WRITE;
/*!40000 ALTER TABLE `blog_categories` DISABLE KEYS */;
INSERT INTO `blog_categories` (`id`, `name`, `slug`, `description`, `created_at`) VALUES (1,'السلامة الهندسية','safety-engineering','مقالات عن السلامة الهندسية والمعايير','2025-10-09 00:39:57'),(2,'تقييم المخاطر','risk-assessment','دليل تقييم وإدارة المخاطر','2025-10-09 00:39:57'),(3,'التقنيات الحديثة','modern-technology','أحدث التقنيات في مجال السلامة','2025-10-09 00:39:57'),(4,'السلامة الطبية','medical-safety','السلامة في المرافق الطبية','2025-10-09 00:39:57'),(5,'التدريب والتطوير','training-development','برامج التدريب والتطوير المهني','2025-10-09 00:39:57'),(6,'البيئة والاستدامة','environment-sustainability','السلامة البيئية والاستدامة','2025-10-09 00:39:57');
/*!40000 ALTER TABLE `blog_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `blog_post_categories`
--

LOCK TABLES `blog_post_categories` WRITE;
/*!40000 ALTER TABLE `blog_post_categories` DISABLE KEYS */;
/*!40000 ALTER TABLE `blog_post_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `blog_posts`
--

LOCK TABLES `blog_posts` WRITE;
/*!40000 ALTER TABLE `blog_posts` DISABLE KEYS */;
INSERT INTO `blog_posts` (`id`, `title`, `slug`, `content`, `excerpt`, `meta_description`, `meta_keywords`, `featured_image`, `status`, `author_id`, `views`, `created_at`, `updated_at`) VALUES (1,'أهمية السلامة في المباني الحديثة','importance-of-safety-in-modern-buildings','محتوى المقال الكامل حول أهمية السلامة في المباني الحديثة...','تعرف على أحدث معايير السلامة المطلوبة في المباني الحديثة وكيفية تطبيقها بفعالية.','معايير السلامة في المباني الحديثة',NULL,'/images/blog/safety-buildings.jpg','published',NULL,0,'2025-10-09 12:14:10','2025-10-09 12:14:10'),(2,'تقنيات الأمان الحديثة في الشركات','modern-security-techniques-companies','محتوى شامل حول تقنيات الأمان الحديثة...','اكتشف أحدث تقنيات الأمان المستخدمة في الشركات الكبرى.','تقنيات الأمان في الشركات',NULL,'/images/blog/security-tech.jpg','published',NULL,0,'2025-10-09 12:14:23','2025-10-09 12:14:23'),(3,'إدارة المخاطر في بيئة العمل','risk-management-workplace','محتوى مفصل حول إدارة المخاطر...','دليل شامل لإدارة المخاطر وضمان السلامة في بيئة العمل.','إدارة المخاطر والسلامة',NULL,'/images/blog/risk-management.jpg','published',NULL,0,'2025-10-09 12:14:23','2025-10-09 12:14:23');
/*!40000 ALTER TABLE `blog_posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `calculations`
--

LOCK TABLES `calculations` WRITE;
/*!40000 ALTER TABLE `calculations` DISABLE KEYS */;
/*!40000 ALTER TABLE `calculations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `consultations`
--

LOCK TABLES `consultations` WRITE;
/*!40000 ALTER TABLE `consultations` DISABLE KEYS */;
/*!40000 ALTER TABLE `consultations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `contacts`
--

LOCK TABLES `contacts` WRITE;
/*!40000 ALTER TABLE `contacts` DISABLE KEYS */;
/*!40000 ALTER TABLE `contacts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `pages`
--

LOCK TABLES `pages` WRITE;
/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` (`id`, `title`, `slug`, `description`, `client`, `location`, `project_type`, `area`, `floors`, `value`, `duration`, `status`, `features`, `achievements`, `images`, `created_at`, `updated_at`) VALUES (1,'مجمع الرياض التجاري','riyadh-commercial-complex','مشروع مجمع تجاري متكامل في قلب الرياض مع أحدث معايير السلامة والأمان.','شركة الرياض للتطوير','الرياض، المملكة العربية السعودية','تجاري','50000 متر مربع','15 طابق',250000000.00,'36 شهر','completed',NULL,NULL,NULL,'2025-10-09 12:14:53','2025-10-09 12:14:53'),(2,'برج جدة السكني','jeddah-residential-tower','برج سكني فاخر في جدة مع أنظمة أمان متطورة.','مجموعة جدة العقارية','جدة، المملكة العربية السعودية','سكني','25000 متر مربع','30 طابق',180000000.00,'42 شهر','ongoing',NULL,NULL,NULL,'2025-10-09 12:15:05','2025-10-09 12:15:05'),(3,'مصنع الدمام الصناعي','dammam-industrial-factory','مصنع صناعي حديث مع أعلى معايير السلامة المهنية.','الشركة الصناعية الشرقية','الدمام، المملكة العربية السعودية','صناعي','75000 متر مربع','5 طوابق',120000000.00,'24 شهر','planned',NULL,NULL,NULL,'2025-10-09 12:15:05','2025-10-09 12:15:05');
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` (`id`, `setting_key`, `setting_value`, `setting_type`, `updated_at`) VALUES (1,'site_name','شركة 3S للسلامة الهندسية','string','2025-10-09 00:39:57'),(2,'site_description','رواد في مجال السلامة الهندسية في المملكة العربية السعودية','string','2025-10-09 00:39:57'),(3,'contact_email','info@3s-safety.com','string','2025-10-09 00:39:57'),(4,'contact_phone','+966 11 123 4567','string','2025-10-09 00:39:57'),(5,'maintenance_mode','false','boolean','2025-10-09 00:39:57'),(6,'analytics_enabled','true','boolean','2025-10-09 00:39:57');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`id`, `username`, `email`, `password`, `full_name`, `role`, `status`, `last_login`, `created_at`, `updated_at`) VALUES (1,'admin','admin@3s-safety.com','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','مدير النظام','admin','active',NULL,'2025-10-09 00:39:57','2025-10-09 00:39:57');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-09 15:46:05
