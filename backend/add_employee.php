<?php
include "db.php";

$name = $_POST['name'];
$dept = $_POST['department'];

$stmt = $conn->prepare("INSERT INTO employees (name, department) VALUES (?, ?)");
$stmt->bind_param("ss", $name, $dept);
$stmt->execute();

echo "success";
?>
