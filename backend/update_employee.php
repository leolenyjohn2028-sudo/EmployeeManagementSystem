<?php
include "db.php";

$id = $_POST['id'];
$name = $_POST['name'];
$dept = $_POST['department'];

$stmt = $conn->prepare("UPDATE employees SET name=?, department=? WHERE id=?");
$stmt->bind_param("ssi", $name, $dept, $id);
$stmt->execute();

echo "success";
?>
