<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
require __DIR__ . "/config/db.php";

header("Content-Type: application/json");

$account_number = $_GET['account_number'] ?? "";

if (empty($account_number)) {
    echo json_encode(["success" => false]);
    exit;
}

$stmt = $conn->prepare("SELECT username FROM users WHERE account_number = ?");
$stmt->bind_param("s", $account_number);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    echo json_encode([
        "success" => true,
        "name" => $row['username']
    ]);
} else {
    echo json_encode([
        "success" => false
    ]);
}
?>