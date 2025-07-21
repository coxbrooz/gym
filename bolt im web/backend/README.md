# Imprimatur Website Backend

## Quick Setup

1. **Copy this backend folder to XAMPP htdocs:**
   ```
   C:\xampp\htdocs\imprimatur-website\backend\
   ```

2. **Start XAMPP services:**
   - Apache
   - MySQL

3. **Create database:**
   - Visit: `http://localhost/imprimatur-website/backend/setup_database.php`

4. **Configure email (optional):**
   - Edit `config/email.php`
   - Add your SMTP credentials

5. **Test the system:**
   - Admin dashboard: `http://localhost/imprimatur-website/backend/admin.html`
   - API endpoints are ready for the React frontend

## API Endpoints

- `POST /api/contact.php` - Contact form submissions
- `POST /api/quote.php` - Quote request submissions
- `GET/POST /api/admin.php` - Admin dashboard data

## Database Tables

- `contacts` - Contact form data
- `quotes` - Quote request data  
- `email_logs` - Email sending logs

## Default Settings

- Database: `imprimatur_website`
- MySQL User: `root` (no password)
- Company Email: `info@imprimatur.co.ke`
