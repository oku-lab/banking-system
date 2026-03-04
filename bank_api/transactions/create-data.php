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

if ($user_id <= 0 || $amount <= 0 || $description === "") {
    echo json_encode([
        "success" => false,
        "message" => "Invalid transaction data"
    ]);
    exit;
}

$conn->begin_transaction();

try {

    // 1️⃣ Get current balance
    $stmt = $conn->prepare("SELECT balance FROM users WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if (!$user) {
        throw new Exception("User not found");
    }

    $currentBalance = floatval($user['balance']);

    if ($currentBalance < $amount) {
        throw new Exception("Insufficient balance");
    }

    // 2️⃣ Deduct balance
    $newBalance = $currentBalance - $amount;

    $update = $conn->prepare("UPDATE users SET balance = ? WHERE id = ?");
    $update->bind_param("di", $newBalance, $user_id);
    $update->execute();

    // 3️⃣ Insert transaction as DEBIT
    $insert = $conn->prepare("
        INSERT INTO transactions (user_id, type, description, amount, status)
        VALUES (?, 'debit', ?, ?, 'success')
    ");

    $insert->bind_param("isd", $user_id, $description, $amount);
    $insert->execute();

    $conn->commit();

    echo json_encode([
        "success" => true,
        "message" => "Data purchase successful"
    ]);

} catch (Exception $e) {

    $conn->rollback();

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

$conn->close();     