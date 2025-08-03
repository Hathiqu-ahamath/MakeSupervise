<?php
// Database connection settings
$host = "localhost";
$username = "root";
$password = "";
$dbname = "make_supervise";

// Create connection
$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get form data safely
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$occasion = $_POST['occasion'];
$timeline = $_POST['timeline'];
$budget = $_POST['budget'];
$vision = $_POST['vision'];

// Insert into database using prepared statements (for safety)
$stmt = $conn->prepare("INSERT INTO contact_requests (name, email, phone, occasion_type, timeline, budget_range, vision) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssss", $name, $email, $phone, $occasion, $timeline, $budget, $vision);








// Start output buffering to add HTML and CSS
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Submission Result</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #fdf2f8, #fef7ed);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .response-box {
            text-align: center;
            background: #fff;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 0 15px rgba(0,0,0,0.1);
            max-width: 500px;
        }

        .response-box h2 {
            color: #ec4899;
            margin-bottom: 20px;
        }

        .response-box a {
            display: inline-block;
            margin-top: 15px;
            padding: 10px 25px;
            background-color:#ec4899;
            color: #fff;
            text-decoration: none;
            border-radius: 5px;
            transition: background-color 0.3s;
        }

        .response-box a:hover {
            background-color: #0056b3;
        }

        .error {
            color: #dc3545;
        }
    </style>
</head>
<body>






<div class="response-box">
<?php
if ($stmt->execute()) {
    echo "<h2>Thank you! Your request has been submitted successfully.</h2>";
    echo "<a href='contact.html'>Go Back</a>";
} else {
    echo "<p class='error'>Error: " . $stmt->error . "</p>";
}
?>
</div>

</body>
</html>

<?php
$stmt->close();
$conn->close();
?>
