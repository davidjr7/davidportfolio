<?php
// Database connection details
$servername = "localhost";
$username = "root";
$password = ""; // default Laragon/XAMPP
$dbname = "portfolio_email"; // database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    http_response_code(500);
    echo "Database connection failed: " . $conn->connect_error;
    exit;
}

// Sanitize and get POST data
$name = $conn->real_escape_string($_POST['name']);
$email = $conn->real_escape_string($_POST['email']);
$message = $conn->real_escape_string($_POST['message']);

// Insert data
$sql = "INSERT INTO messages (name, email, message) VALUES ('$name', '$email', '$message')";

if ($conn->query($sql) === TRUE) {
    echo "Saved successfully";
} else {
    http_response_code(500);
    echo "Error saving message: " . $conn->error;
}

$conn->close();
?>