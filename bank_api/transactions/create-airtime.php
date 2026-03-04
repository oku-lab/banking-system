<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

require __DIR__ . "/../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id     = intval($data['user_id'] ?? 0);
$amount      = floatval($data['amount'] ?? 0);
$description = trim($data['description'] ?? "");
$type        = "Airtime";

if ($user_id <= 0 || $amount <= 0 || $description === "") {
    echo json_encode([
        "success" => false,
        "message" => "Invalid transaction data"
    ]);
    exit;
}

/* START TRANSACTION */
$conn->begin_transaction();

try {

    // 1️⃣ Check balance
    $stmt = $conn->prepare("SELECT balance FROM users WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if (!$user) {
        throw new Exception("User not found");
    }

    if ($user['balance'] < $amount) {
        throw new Exception("Insufficient balance");
    }

    // 2️⃣ Deduct balance
    $newBalance = $user['balance'] - $amount;

    $stmt = $conn->prepare("UPDATE users SET balance = ? WHERE id = ?");
    $stmt->bind_param("di", $newBalance, $user_id);
    $stmt->execute();

    // 3️⃣ Insert transaction
    $stmt = $conn->prepare(
        "INSERT INTO transactions (user_id, type, description, amount, status)
         VALUES (?, ?, ?, ?, 'success')"
    );

    $stmt->bind_param("issd", $user_id, $type, $description, $amount);
    $stmt->execute();

    $conn->commit();

    echo json_encode([
        "success" => true,
        "message" => "Airtime purchase successful"
    ]);

} catch (Exception $e) {

    $conn->rollback();

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

$conn->close();
