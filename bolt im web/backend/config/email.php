<?php
// Email configuration for Imprimatur
class EmailConfig {
    // Company email settings
    public static $COMPANY_EMAIL = "info@imprimatur.co.ke";
    public static $COMPANY_NAME = "Imprimatur Marketing";
    
    // SMTP settings (configure based on your email provider)
    public static $SMTP_HOST = "smtp.gmail.com"; // Change to your SMTP server
    public static $SMTP_PORT = 587;
    public static $SMTP_USERNAME = "info@imprimatur.co.ke"; // Your email
    public static $SMTP_PASSWORD = "your_email_password"; // Your email password or app password
    public static $SMTP_ENCRYPTION = "tls";
    
    // Email templates
    public static function getContactEmailTemplate($data) {
        return "
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .header { background: linear-gradient(135deg, #f97316, #dc2626); color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background: #f9f9f9; }
                .footer { background: #333; color: white; padding: 10px; text-align: center; font-size: 12px; }
                .field { margin: 10px 0; }
                .label { font-weight: bold; color: #f97316; }
            </style>
        </head>
        <body>
            <div class='header'>
                <h2>New Contact Form Submission</h2>
                <p>Imprimatur Marketing Website</p>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='label'>Name:</span> {$data['name']}
                </div>
                <div class='field'>
                    <span class='label'>Email:</span> {$data['email']}
                </div>
                <div class='field'>
                    <span class='label'>Phone:</span> {$data['phone']}
                </div>
                <div class='field'>
                    <span class='label'>Company:</span> {$data['company']}
                </div>
                <div class='field'>
                    <span class='label'>Service Interested:</span> {$data['service']}
                </div>
                <div class='field'>
                    <span class='label'>Message:</span><br>
                    " . nl2br(htmlspecialchars($data['message'])) . "
                </div>
                <div class='field'>
                    <span class='label'>Submitted on:</span> " . date('Y-m-d H:i:s') . "
                </div>
            </div>
            <div class='footer'>
                <p>This email was sent from the Imprimatur Marketing website contact form.</p>
            </div>
        </body>
        </html>";
    }
    
    public static function getQuoteEmailTemplate($data) {
        return "
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .header { background: linear-gradient(135deg, #f97316, #dc2626); color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background: #f9f9f9; }
                .footer { background: #333; color: white; padding: 10px; text-align: center; font-size: 12px; }
                .field { margin: 10px 0; }
                .label { font-weight: bold; color: #f97316; }
            </style>
        </head>
        <body>
            <div class='header'>
                <h2>New Quote Request</h2>
                <p>Imprimatur Marketing Website</p>
            </div>
            <div class='content'>
                <div class='field'>
                    <span class='label'>Name:</span> {$data['name']}
                </div>
                <div class='field'>
                    <span class='label'>Email:</span> {$data['email']}
                </div>
                <div class='field'>
                    <span class='label'>Phone:</span> {$data['phone']}
                </div>
                <div class='field'>
                    <span class='label'>Company:</span> {$data['company']}
                </div>
                <div class='field'>
                    <span class='label'>Service:</span> {$data['service']}
                </div>
                <div class='field'>
                    <span class='label'>Budget Range:</span> {$data['budget']}
                </div>
                <div class='field'>
                    <span class='label'>Timeline:</span> {$data['timeline']}
                </div>
                <div class='field'>
                    <span class='label'>Project Details:</span><br>
                    " . nl2br(htmlspecialchars($data['details'])) . "
                </div>
                <div class='field'>
                    <span class='label'>Submitted on:</span> " . date('Y-m-d H:i:s') . "
                </div>
            </div>
            <div class='footer'>
                <p>This email was sent from the Imprimatur Marketing website quote form.</p>
            </div>
        </body>
        </html>";
    }
}
?>
