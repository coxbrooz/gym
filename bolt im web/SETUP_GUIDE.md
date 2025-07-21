# Imprimatur Website Database & Email Setup Guide

This guide will help you set up the backend database connection and email functionality for the Imprimatur website.

## Prerequisites

1. **XAMPP** - Download and install from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. **PHP 7.4+** (included with XAMPP)
3. **MySQL** (included with XAMPP)

## Step 1: XAMPP Setup

1. **Install XAMPP** on your Windows machine
2. **Start XAMPP Control Panel** as Administrator
3. **Start Apache and MySQL** services
4. Verify installation by visiting `http://localhost` in your browser

## Step 2: Database Setup

1. **Access phpMyAdmin**:
   - Go to `http://localhost/phpmyadmin`
   - Login with username: `root` (no password by default)

2. **Run Database Setup**:
   - Copy the `backend` folder to your XAMPP `htdocs` directory:
     ```
     C:\xampp\htdocs\imprimatur-website\
     ```
   - Visit: `http://localhost/imprimatur-website/backend/setup_database.php`
   - This will create the database and all required tables

## Step 3: Email Configuration

1. **Open email configuration file**:
   ```
   C:\xampp\htdocs\imprimatur-website\backend\config\email.php
   ```

2. **Update email settings**:
   ```php
   // Change these to your actual email settings
   public static $SMTP_HOST = "smtp.gmail.com"; // Your SMTP server
   public static $SMTP_USERNAME = "info@imprimatur.co.ke"; // Your email
   public static $SMTP_PASSWORD = "your_app_password_here"; // Your email password
   ```

3. **For Gmail Setup** (recommended):
   - Enable 2-Factor Authentication on your Gmail account
   - Generate an App Password: Google Account → Security → App passwords
   - Use the generated app password in the configuration

## Step 4: Frontend API Configuration

1. **Update API URL** in `src/hooks/useApi.ts`:
   ```typescript
   const API_BASE_URL = 'http://localhost/imprimatur-website/backend/api';
   ```

2. **Install frontend dependencies** (if not already done):
   ```bash
   cd "C:\Users\BROOZ\Desktop\bolt im web"
   npm install
   ```

## Step 5: Testing the Setup

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Test the contact form**:
   - Go to `http://localhost:5173/contact`
   - Fill out and submit the form
   - Check if the data appears in the database

3. **Test the quote form**:
   - Go to `http://localhost:5173/quote`
   - Fill out and submit the form
   - Check if the data appears in the database

## Step 6: Admin Dashboard

1. **Access the admin dashboard**:
   - Go to `http://localhost/imprimatur-website/backend/admin.html`
   - View all contact submissions and quote requests
   - Update status of submissions

## Database Tables Created

1. **contacts** - Stores contact form submissions
2. **quotes** - Stores quote requests
3. **email_logs** - Tracks email sending status

## Troubleshooting

### Common Issues:

1. **Database Connection Error**:
   - Ensure MySQL is running in XAMPP
   - Check database configuration in `config/database.php`

2. **Email Not Sending**:
   - Verify SMTP settings in `config/email.php`
   - Check if PHP mail() function is enabled
   - For Gmail, ensure you're using an App Password

3. **CORS Errors**:
   - Ensure the backend API URLs are correct
   - Check if Apache is running on port 80

4. **Permission Errors**:
   - Run XAMPP as Administrator
   - Check file permissions in htdocs folder

### Email Testing:

If emails aren't working initially, the system will still save form submissions to the database. You can:
1. Check submissions in the admin dashboard
2. Manually respond to inquiries
3. Configure email settings later

## Production Deployment

For production:
1. Update API URLs to your production server
2. Use proper SMTP credentials
3. Enable HTTPS
4. Secure database credentials
5. Add rate limiting to prevent spam

## File Structure

```
backend/
├── config/
│   ├── database.php      # Database connection
│   └── email.php         # Email configuration
├── api/
│   ├── contact.php       # Contact form endpoint
│   ├── quote.php         # Quote form endpoint
│   └── admin.php         # Admin dashboard API
├── admin.html            # Admin dashboard
└── setup_database.php    # Database setup script
```

## Security Notes

- Change default MySQL root password in production
- Use environment variables for sensitive configuration
- Implement rate limiting for form submissions
- Add CAPTCHA to prevent spam
- Regular database backups

## Support

If you encounter any issues:
1. Check XAMPP error logs
2. Check PHP error logs
3. Verify database connection
4. Test email configuration

The system is designed to be robust - even if email fails, form submissions are still saved to the database for manual follow-up.
