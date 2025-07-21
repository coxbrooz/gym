<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173'); // Vite dev server
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once '../config/database.php';
require_once '../config/email.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    $required_fields = ['name', 'email', 'service', 'details'];
    foreach ($required_fields as $field) {
        if (empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Field '{$field}' is required"]);
            exit;
        }
    }
    
    // Sanitize input
    $name = trim($input['name']);
    $email = trim($input['email']);
    $phone = trim($input['phone'] ?? '');
    $company = trim($input['company'] ?? '');
    $service = trim($input['service']);
    $budget = trim($input['budget'] ?? '');
    $timeline = trim($input['timeline'] ?? '');
    $details = trim($input['details']);
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid email address']);
        exit;
    }
    
    // Insert into database
    $stmt = $pdo->prepare("
        INSERT INTO quotes (name, email, phone, company, service, budget, timeline, details) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([$name, $email, $phone, $company, $service, $budget, $timeline, $details]);
    $quote_id = $pdo->lastInsertId();
    
    // Prepare email data
    $email_data = [
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => $company,
        'service' => $service,
        'budget' => $budget,
        'timeline' => $timeline,
        'details' => $details
    ];
    
    // Send email using PHP's mail() function
    $to = EmailConfig::$COMPANY_EMAIL;
    $subject = "New Quote Request - " . $service . " - " . $name;
    $email_body = EmailConfig::getQuoteEmailTemplate($email_data);
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    
    $email_sent = mail($to, $subject, $email_body, $headers);
    
    // Log email attempt
    $log_stmt = $pdo->prepare("
        INSERT INTO email_logs (to_email, subject, type, status, error_message) 
        VALUES (?, ?, 'quote', ?, ?)
    ");
    
    if ($email_sent) {
        $log_stmt->execute([$to, $subject, 'sent', null]);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you for your quote request! We will prepare a detailed proposal and get back to you within 24 hours.',
            'quote_id' => $quote_id
        ]);
    } else {
        $log_stmt->execute([$to, $subject, 'failed', 'Mail function failed']);
        echo json_encode([
            'success' => true,
            'message' => 'Your quote request has been saved. We will contact you soon with a detailed proposal.',
            'quote_id' => $quote_id,
            'email_warning' => 'Email notification could not be sent'
        ]);
    }
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
}
?>
