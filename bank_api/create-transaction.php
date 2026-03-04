<?php
// header("Content-Type: application/json");
// include "db.php";

// $data = json_decode(file_get_contents("php://input"), true);

// $user_id = $data['user_id'];
// $type = $data['type'];
// $amount = $data['amount'];
// $description = $data['description'];

// $status = "completed";
// $created_at = date("Y-m-d H:i:s");

// $sql = "INSERT INTO transactions 
// (user_id, type, amount, description, status, created_at)
// VALUES (?, ?, ?, ?, ?, ?)";

// $stmt = $conn->prepare($sql);
// $stmt->bind_param(
//   "isdsss",
//   $user_id,
//   $type,
//   $amount,
//   $description,
//   $status,
//   $created_at
// );

// if ($stmt->execute()) {
//   echo json_encode(["success" => true]);
// } else {
//   echo json_encode([
//     "success" => false,
//     "error" => $stmt->error
//   ]);
// }

// <?php
// header("Content-Type: application/json");
// header("Access-Control-Allow-Origin: *");
// header("Access-Control-Allow-Headers: Content-Type");
// header("Access-Control-Allow-Methods: POST, OPTIONS");

// if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
//     exit;
// }

// require "../config/db.php";

// $data = json_decode(file_get_contents("php://input"), true);

// $user_id = $data['user_id'] ?? null;
// $type = $data['type'] ?? null;
// $amount = $data['amount'] ?? null;
// $description = $data['description'] ?? null;

// if (!$user_id || !$type || !$amount || !$description) {
//     echo json_encode([
//         "success" => false,
//         "message" => "Missing required fields"
//     ]);
//     exit;
// }

// $status = "completed";
// $created_at = date("Y-m-d H:i:s");

// $stmt = $conn->prepare(
//     "INSERT INTO transactions (user_id, type, amount, description, status, created_at)
//      VALUES (?, ?, ?, ?, ?, ?)"
// );

// $stmt->bind_param(
//     "isdsss",
//     $user_id,
//     $type,
//     $amount,
//     $description,
//     $status,
//     $created_at
// );

// if ($stmt->execute()) {
//     echo json_encode([
//         "success" => true,
//         "message" => "Transaction created successfully"
//     ]);
// } else {
//     echo json_encode([
//         "success" => false,
//         "message" => "Transaction failed: " . $stmt->error
//     ]);
// }

// CORS Headers - MUST BE AT THE VERY TOP!
// header("Access-Control-Allow-Origin: http://localhost:3000");
// header("Access-Control-Allow-Methods: POST, OPTIONS");
// header("Access-Control-Allow-Headers: Content-Type");
// header("Content-Type: application/json");

// // Handle preflight OPTIONS request
// if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
//     http_response_code(200);
//     exit(0);
// }

// // Include database connection
// include "../config/db.php";

// // Get JSON data
// $input = file_get_contents("php://input");
// $data = json_decode($input, true);

// // Log for debugging
// error_log("📥 Received data: " . print_r($data, true));

// $user_id = $data['user_id'] ?? null;
// $type = $data['type'] ?? null;
// $amount = $data['amount'] ?? null;
// $description = $data['description'] ?? null;

// if (!$user_id || !$type || !$amount || !$description) {
//     echo json_encode([
//         "success" => false,
//         "message" => "Missing required fields"
//     ]);
//     exit;
// }

// $status = "completed";
// $created_at = date("Y-m-d H:i:s");

// $stmt = $conn->prepare(
//     "INSERT INTO transactions (user_id, type, amount, description, status, created_at)
//      VALUES (?, ?, ?, ?, ?, ?)"
// );

// if (!$stmt) {
//     echo json_encode([
//         "success" => false,
//         "message" => "Database error: " . $conn->error
//     ]);
//     exit;
// }

// $stmt->bind_param(
//     "isdsss",
//     $user_id,
//     $type,
//     $amount,
//     $description,
//     $status,
//     $created_at
// );

// if ($stmt->execute()) {
//     error_log("✅ Transaction created successfully");
//     echo json_encode([
//         "success" => true,
//         "message" => "Transaction created successfully"
//     ]);
// } else {
//     error_log("❌ Transaction failed: " . $stmt->error);
//     echo json_encode([
//         "success" => false,
//         "message" => "Transaction failed: " . $stmt->error
//     ]);
// }

// $stmt->close();
// $conn->close();



header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require "./config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = intval($data['user_id']);
$type = $data['type']; // debit / credit
$description = $data['description'];
$amount = floatval($data['amount']);

$stmt = $conn->prepare("
  INSERT INTO transactions (user_id, type, description, amount, status)
  VALUES (?, ?, ?, ?, 'success')
");

$stmt->bind_param("issd", $user_id, $type, $description, $amount);
$stmt->execute();

echo json_encode(["success" => true]);
