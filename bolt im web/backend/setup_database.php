<?php
// Database setup script for Imprimatur website
// Run this once to create the database and tables

require_once 'database.php';

try {
    // Create database if it doesn't exist
    $pdo_temp = new PDO("mysql:host=localhost", "root", "");
    $pdo_temp->exec("CREATE DATABASE IF NOT EXISTS imprimatur_website");
    
    // Now use the database
    $pdo_temp->exec("USE imprimatur_website");
    
    // Create contacts table
    $sql_contacts = "
    CREATE TABLE IF NOT EXISTS contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        company VARCHAR(255),
        service VARCHAR(255),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('new', 'read', 'responded', 'archived') DEFAULT 'new'
    )";
    
    $pdo_temp->exec($sql_contacts);
    
    // Create quotes table
    $sql_quotes = "
    CREATE TABLE IF NOT EXISTS quotes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        company VARCHAR(255),
        service VARCHAR(255),
        budget VARCHAR(100),
        timeline VARCHAR(100),
        details TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('new', 'processing', 'quoted', 'approved', 'completed', 'cancelled') DEFAULT 'new'
    )";
    
    $pdo_temp->exec($sql_quotes);
    
    // Create email_logs table for tracking sent emails
    $sql_email_logs = "
    CREATE TABLE IF NOT EXISTS email_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        to_email VARCHAR(255) NOT NULL,
        subject VARCHAR(500),
        type ENUM('contact', 'quote', 'general') NOT NULL,
        status ENUM('sent', 'failed') NOT NULL,
        error_message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    
    $pdo_temp->exec($sql_email_logs);
    
    echo "Database and tables created successfully!";
    
} catch(PDOException $e) {
    die("Error creating database: " . $e->getMessage());
}
?>
