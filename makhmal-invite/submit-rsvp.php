<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$dataDir = __DIR__ . '/data';
$dataFile = $dataDir . '/rsvps.json';

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}
if (!file_exists($dataFile)) {
    file_put_contents($dataFile, "[]\n", LOCK_EX);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $raw = file_get_contents($dataFile);
    $list = json_decode($raw ?: '[]', true);
    if (!is_array($list)) {
        $list = [];
    }
    echo json_encode(['ok' => true, 'rsvps' => $list], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$rawInput = file_get_contents('php://input');
$payload = json_decode($rawInput ?: '', true);
if (!is_array($payload)) {
    $payload = $_POST;
}

$action = $payload['action'] ?? 'create';

$fp = fopen($dataFile, 'c+');
if (!$fp) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not open data store']);
    exit;
}

if (!flock($fp, LOCK_EX)) {
    fclose($fp);
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not lock data store']);
    exit;
}

$contents = stream_get_contents($fp);
$list = json_decode($contents ?: '[]', true);
if (!is_array($list)) {
    $list = [];
}

if ($action === 'delete') {
    $deleteId = trim((string)($payload['id'] ?? ''));
    if ($deleteId === '') {
        flock($fp, LOCK_UN);
        fclose($fp);
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Missing id']);
        exit;
    }

    $list = array_values(array_filter($list, static function ($item) use ($deleteId) {
        return ($item['id'] ?? '') !== $deleteId;
    }));

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n");
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    echo json_encode(['ok' => true, 'rsvps' => $list], JSON_UNESCAPED_UNICODE);
    exit;
}

$name = trim((string)($payload['name'] ?? ''));
if ($name === '') {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name is required']);
    exit;
}

$mehendi = max(0, min(20, (int)($payload['mehendi'] ?? 0)));
$sangeet = max(0, min(20, (int)($payload['sangeet'] ?? 0)));
$wedding = max(0, min(20, (int)($payload['wedding'] ?? 0)));
$lang = ($payload['lang'] ?? 'en') === 'hi' ? 'hi' : 'en';

$entry = [
    'id' => bin2hex(random_bytes(6)),
    'name' => mb_substr($name, 0, 120),
    'mehendi' => $mehendi,
    'sangeet' => $sangeet,
    'wedding' => $wedding,
    'total' => $mehendi + $sangeet + $wedding,
    'lang' => $lang,
    'submitted_at' => gmdate('c'),
];

array_unshift($list, $entry);

ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n");
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['ok' => true, 'entry' => $entry], JSON_UNESCAPED_UNICODE);
