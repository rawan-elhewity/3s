<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

// API Routes
$routes->group('api', function($routes) {
    // Public API endpoints
    $routes->options('blog-posts', 'Api::options');
    $routes->get('blog-posts', 'Api::blogPosts');
    $routes->options('blog-posts/(:segment)', 'Api::options');
    $routes->get('blog-posts/(:segment)', 'Api::blogPost/$1');
    $routes->options('projects', 'Api::options');
    $routes->get('projects', 'Api::projects');
    $routes->options('projects/(:segment)', 'Api::options');
    $routes->get('projects/(:segment)', 'Api::project/$1');
    $routes->options('contact', 'Api::options');
    $routes->post('contact', 'Api::contact');
    $routes->options('consultation', 'Api::options');
    $routes->post('consultation', 'Api::consultation');
    
    // Legacy endpoints (keeping for backward compatibility)
    $routes->get('services', 'Api::services');
    $routes->get('blog', 'Api::blog');
    $routes->get('company', 'Api::company');
    $routes->get('team', 'Api::team');
    
    // Admin Routes
    $routes->group('admin', function($routes) {
        $routes->options('login', 'Admin::options');
        $routes->post('login', 'Admin::login');
        $routes->options('dashboard', 'Admin::options');
        $routes->get('dashboard', 'Admin::dashboard');
        $routes->options('contacts', 'Admin::options');
        $routes->get('contacts', 'Admin::contacts');
        $routes->options('contacts/(:num)/status', 'Admin::options');
        $routes->put('contacts/(:num)/status', 'Admin::updateContactStatus/$1');
        $routes->options('consultations', 'Admin::options');
        $routes->get('consultations', 'Admin::consultations');
        $routes->options('calculations', 'Admin::options');
        $routes->get('calculations', 'Admin::calculations');
        $routes->options('appointments', 'Admin::options');
        $routes->get('appointments', 'Admin::appointments');
        $routes->options('appointments/(:num)/status', 'Admin::options');
        $routes->put('appointments/(:num)/status', 'Admin::updateAppointmentStatus/$1');
        $routes->options('blog-posts', 'Admin::options');
        $routes->get('blog-posts', 'Admin::blogPosts');
        $routes->options('admin-services', 'Admin::options');
        $routes->get('admin-services', 'Admin::adminServices');
        $routes->options('admin-projects', 'Admin::options');
        $routes->get('admin-projects', 'Admin::adminProjects');
    });
});