<?php
// Database connection details (same as your insert script)
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "portfolio_email";

// Connect to database
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Query to fetch email and message from the messages table
$sql = "SELECT email, message FROM messages ORDER BY created_at DESC";
$result = $conn->query($sql);

// Check if any rows found
if ($result->num_rows > 0) {
    // Loop through results and display email + message
    while($row = $result->fetch_assoc()) {
        echo "<p><strong>Email:</strong> " . htmlspecialchars($row['email']) . "</p>";
        echo "<p><strong>Message:</strong> " . nl2br(htmlspecialchars($row['message'])) . "</p>";
        echo "<hr>";
    }
} else {
    echo "No messages found.";
}

$conn->close();
?>