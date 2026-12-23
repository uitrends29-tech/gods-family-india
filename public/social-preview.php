
<?php

$siteUrl = "https://www.onlineprayertower.org";
$siteName = "GOD'S FAMILY INDIA";

$pages = [
    "/prayer-request" => [
        "title" => "Share Your Prayer Request",
        "description" => "Share your prayer request with GOD'S FAMILY INDIA. We are here to pray with you and support you through faith.",
        "image" => "/images/social/form-og.png",
    ],

    "/contact-us" => [
        "title" => "Contact GOD'S FAMILY INDIA",
        "description" => "Get in touch with GOD'S FAMILY INDIA. Contact our ministry for prayer support, enquiries and fellowship.",
        "image" => "/images/social/form-og.png",
    ],

    "/donations/membership-form" => [
        "title" => "Become a Member",
        "description" => "Become a member of GOD'S FAMILY INDIA. Join our worldwide prayer fellowship and support our ministry.",
        "image" => "/images/social/form-og.png",
    ],

    "/donations/donation-form" => [
        "title" => "Support Our Ministry",
        "description" => "Support GOD'S FAMILY INDIA and help us continue our prayer, evangelism, love and compassion ministries.",
        "image" => "/images/social/form-og.png",
    ],
];

// Identify the requested page.
$requestPath = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
$requestPath = rtrim($requestPath, "/");

if ($requestPath === "") {
    $requestPath = "/";
}

// Get page metadata.
$page = $pages[$requestPath] ?? [
    "title" => "GOD'S FAMILY INDIA | ONLINE PRAYER TOWER INDIA",
    "description" => "Praying for the families of the world without any distinction of caste, creed, colour, faith and religion.",
    "image" => "/og-image.png",
];

$title = htmlspecialchars($page["title"] . " | " . $siteName, ENT_QUOTES, "UTF-8");
$description = htmlspecialchars($page["description"], ENT_QUOTES, "UTF-8");
$image = htmlspecialchars($siteUrl . $page["image"], ENT_QUOTES, "UTF-8");
$url = htmlspecialchars($siteUrl . $requestPath, ENT_QUOTES, "UTF-8");

header("Content-Type: text/html; charset=UTF-8");
header("Cache-Control: no-cache, no-store, must-revalidate");

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title><?php echo $title; ?></title>

    <meta name="description" content="<?php echo $description; ?>">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="<?php echo htmlspecialchars($siteName, ENT_QUOTES, 'UTF-8'); ?>">
    <meta property="og:title" content="<?php echo $title; ?>">
    <meta property="og:description" content="<?php echo $description; ?>">
    <meta property="og:url" content="<?php echo $url; ?>">
    <meta property="og:image" content="<?php echo $image; ?>">
    <meta property="og:image:secure_url" content="<?php echo $image; ?>">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="<?php echo $title; ?>">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo $title; ?>">
    <meta name="twitter:description" content="<?php echo $description; ?>">
    <meta name="twitter:image" content="<?php echo $image; ?>">
</head>

<body>
    <p><?php echo $title; ?></p>
</body>
</html>
