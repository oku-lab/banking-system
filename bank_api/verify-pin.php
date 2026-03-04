<?php
header("Content-Type: application/json");
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$pin = $data['pin'];

$sql = "SELECT id FROM users WHERE id = ? AND pin = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("is", $user_id, $pin);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Wrong PIN"]);
}



// $data = json_decode(file_get_contents("php://input"), true);

// $user_id = $data['user_id'];
// $type    = $data['type'];
// $network = $data['network'];
// $plan    = $data['plan'];
// $amount  = $data['amount'];
// $phone   = $data['phone'];

// $sql = "INSERT INTO transactions 
// (user_id, type, network, plan, amount, phone, status)
// VALUES (?, ?, ?, ?, ?, ?, 'success')";

// $stmt = $conn->prepare($sql);
// $stmt->bind_param(
//   "isssis",
//   $user_id,
//   $type,
//   $network,
//   $plan,
//   $amount,
//   $phone
// );

// if ($stmt->execute()) {
//   echo json_encode(["success" => true]);
// } else {
//   echo json_encode(["success" => false]);
// }
