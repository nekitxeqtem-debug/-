<?php
header('Content-Type: application/json; charset=utf-8');

try {
    $pdo = new PDO(
        'mysql:host=localhost;dbname=language_portal;charset=utf8mb4',
        'root',
        '',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'errors' => ['form' => 'Ошибка подключения к БД']]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true) ?? [];
$fio = trim($data['fio'] ?? '');
$phone = trim($data['phone'] ?? '');
$email = trim($data['email'] ?? '');
$courseId = (int)($data['course_id'] ?? 0);


$errors = [];
if (!preg_match('/^[А-Яа-яЁё\s]+$/u', $fio)) {
    $errors['fio'] = 'Только кириллица и пробелы';
}
if (!preg_match('/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/', $phone)) {
    $errors['phone'] = 'Формат +7(XXX)-XXX-XX-XX';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Некорректный e-mail';
}
if ($courseId <= 0) {
    $errors['course'] = 'Выберите курс';
} else {
    $check = $pdo->prepare('SELECT id FROM courses WHERE id = ?');
    $check->execute([$courseId]);
    if (!$check->fetchColumn()) {
        $errors['course'] = 'Выберите курс';
    }
}

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors]);
    exit;
}

$stmt = $pdo->prepare(
    'INSERT INTO applications (fio, phone, email, course_id) VALUES (?,?,?,?)'
);
$stmt->execute([$fio, $phone, $email, $courseId]);

echo json_encode(['ok' => true, 'id' => $pdo->lastInsertId()]);