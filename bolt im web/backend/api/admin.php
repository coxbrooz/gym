<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once '../config/database.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $type = $_GET['type'] ?? '';
        
        switch ($type) {
            case 'contacts':
                $stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
                $data = $stmt->fetchAll();
                break;
                
            case 'quotes':
                $stmt = $pdo->query("SELECT * FROM quotes ORDER BY created_at DESC");
                $data = $stmt->fetchAll();
                break;
                
            case 'emails':
                $stmt = $pdo->query("SELECT * FROM email_logs ORDER BY created_at DESC LIMIT 100");
                $data = $stmt->fetchAll();
                break;
                
            default:
                $data = [];
        }
        
        // Get stats
        $stats = [];
        
        $stmt = $pdo->query("SELECT COUNT(*) as total FROM contacts");
        $stats['total_contacts'] = $stmt->fetch()['total'];
        
        $stmt = $pdo->query("SELECT COUNT(*) as total FROM quotes");
        $stats['total_quotes'] = $stmt->fetch()['total'];
        
        $stmt = $pdo->query("SELECT COUNT(*) as total FROM contacts WHERE status = 'new' UNION ALL SELECT COUNT(*) as total FROM quotes WHERE status = 'new'");
        $new_counts = $stmt->fetchAll();
        $stats['new_submissions'] = ($new_counts[0]['total'] ?? 0) + ($new_counts[1]['total'] ?? 0);
        
        $stmt = $pdo->query("SELECT COUNT(*) as total FROM email_logs WHERE status = 'sent'");
        $stats['emails_sent'] = $stmt->fetch()['total'];
        
        echo json_encode([
            'success' => true,
            'data' => $data,
            'stats' => $stats
        ]);
        
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if ($input['action'] === 'update_status') {
            $type = $input['type'];
            $id = $input['id'];
            $status = $input['status'];
            
            if ($type === 'contacts') {
                $stmt = $pdo->prepare("UPDATE contacts SET status = ? WHERE id = ?");
            } elseif ($type === 'quotes') {
                $stmt = $pdo->prepare("UPDATE quotes SET status = ? WHERE id = ?");
            } else {
                throw new Exception('Invalid type');
            }
            
            $stmt->execute([$status, $id]);
            
            echo json_encode(['success' => true]);
        }
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
