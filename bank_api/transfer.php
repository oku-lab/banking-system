<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . "/config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$sender_id = intval($data['sender_id'] ?? 0);
$receiver_account = trim($data['receiver_account'] ?? "");
$amount = floatval($data['amount'] ?? 0);

if ($sender_id <= 0 || $receiver_account === "" || $amount <= 0) {
    echo json_encode(["success" => false, "message" => "Invalid input"]);
    exit;
}

/* FIND RECEIVER */
$stmt = $conn->prepare("SELECT id, username FROM users WHERE account_number = ?");
$stmt->bind_param("s", $receiver_account);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "Receiver not found"]);
    exit;
}

$receiver = $result->fetch_assoc();
$receiver_id = $receiver['id'];
$receiver_name = $receiver['username'];

/* CHECK SENDER BALANCE */
/* CHECK SENDER BALANCE FROM USERS TABLE */
$balanceStmt = $conn->prepare("SELECT balance FROM users WHERE id = ?");
$balanceStmt->bind_param("i", $sender_id);
$balanceStmt->execute();
$balanceResult = $balanceStmt->get_result()->fetch_assoc();

$currentBalance = floatval($balanceResult['balance'] ?? 0);

if ($currentBalance < $amount) {
    echo json_encode([
        "success" => false,
        "message" => "Insufficient funds",
        "balance" => $currentBalance,
        "amount" => $amount
    ]);
    exit;
}

$balanceStmt->bind_param("i", $sender_id);
$balanceStmt->execute();
$balanceResult = $balanceStmt->get_result()->fetch_assoc();
$currentBalance = floatval($balanceResult['balance'] ?? 0);

if ($currentBalance < $amount) {
    echo json_encode([
        "success" => false,
        "message" => "Insufficient funds",
        "balance" => $currentBalance,
        "amount" => $amount
    ]);
    exit;
}

/* START TRANSACTION */
$conn->begin_transaction();

try {

    // 1️⃣ Deduct sender balance
    $updateSender = $conn->prepare("UPDATE users SET balance = balance - ? WHERE id = ?");
    $updateSender->bind_param("di", $amount, $sender_id);
    $updateSender->execute();

    // 2️⃣ Add to receiver balance
    $updateReceiver = $conn->prepare("UPDATE users SET balance = balance + ? WHERE id = ?");
    $updateReceiver->bind_param("di", $amount, $receiver_id);
    $updateReceiver->execute();

    // 3️⃣ Insert sender transaction
    $descSender = "Transfer to $receiver_name ($receiver_account)";
    $debit = $conn->prepare("
        INSERT INTO transactions (user_id, type, description, amount, status)
        VALUES (?, 'debit', ?, ?, 'success')
    ");
    $debit->bind_param("isd", $sender_id, $descSender, $amount);
    $debit->execute();

    // 4️⃣ Insert receiver transaction
    $descReceiver = "Transfer from $receiver_name";
    $credit = $conn->prepare("
        INSERT INTO transactions (user_id, type, description, amount, status)
        VALUES (?, 'credit', ?, ?, 'success')
    ");
    $credit->bind_param("isd", $receiver_id, $descReceiver, $amount);
    $credit->execute();

    $conn->commit();

    echo json_encode(["success" => true, "message" => "Transfer successful"]);

} catch (Exception $e) {

    $conn->rollback();
    echo json_encode(["success" => false, "message" => "Transfer failed"]);
}