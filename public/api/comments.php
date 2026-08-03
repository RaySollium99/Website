<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$commentsFile = __DIR__ . '/../data/comments.json';

if (!is_dir(__DIR__ . '/../data')) {
    mkdir(__DIR__ . '/../data', 0755, true);
}

if (!file_exists($commentsFile)) {
    file_put_contents($commentsFile, json_encode([]));
}

function getComments($postId) {
    global $commentsFile;
    $all = json_decode(file_get_contents($commentsFile), true) ?: [];
    return array_values(array_filter($all, function($c) use ($postId) {
        return $c['post_id'] === $postId && $c['status'] === 'approved';
    }));
}

function addComment($data) {
    global $commentsFile;
    $all = json_decode(file_get_contents($commentsFile), true) ?: [];
    
    $comment = [
        'id' => bin2hex(random_bytes(16)),
        'post_id' => $data['post_id'],
        'author_name' => htmlspecialchars(strip_tags($data['author_name'])),
        'author_email' => $data['author_email'],
        'avatar_url' => 'https://www.gravatar.com/avatar/' . md5(strtolower(trim($data['author_email']))) . '?d=identicon',
        'content' => htmlspecialchars(strip_tags($data['content'])),
        'created_at' => date('c'),
        'status' => 'approved'
    ];
    
    $all[] = $comment;
    file_put_contents($commentsFile, json_encode($all, JSON_PRETTY_PRINT));
    return $comment;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $postId = $_GET['post_id'] ?? '';
    if (!$postId) {
        http_response_code(400);
        echo json_encode(['error' => 'post_id required']);
        exit;
    }
    $comments = getComments($postId);
    echo json_encode($comments);
    
} elseif ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['post_id']) || empty($input['author_name']) || empty($input['author_email']) || empty($input['content'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }
    
    if (strlen($input['content']) > 2000) {
        http_response_code(400);
        echo json_encode(['error' => 'Comment too long (max 2000 chars)']);
        exit;
    }
    
    if (!filter_var($input['author_email'], FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid email']);
        exit;
    }
    
    $comment = addComment($input);
    http_response_code(201);
    echo json_encode($comment);
    
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
