
<?php

header('Content-Type: application/json; charset=utf-8');

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ==========================================
// REQUEST METHOD
// ==========================================

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.'
    ]);

    exit;
}

try {

    // ==========================================
    // LOAD CONFIGURATION
    // ==========================================

    $config = require __DIR__ . '/../../email-config.php';
require __DIR__ . '/../../vendor/autoload.php';

    $input = json_decode(file_get_contents('php://input'), true);

    if (!is_array($input)) {
        throw new Exception('Invalid form data.');
    }

    // ==========================================
    // HONEYPOT SPAM PROTECTION
    // ==========================================

    if (!empty($input['website'])) {
        echo json_encode([
            'success' => true,
            'message' => 'Submitted successfully.'
        ]);
        exit;
    }

    // ==========================================
    // FORM TYPE
    // ==========================================

    $formType = $input['formType'] ?? 'prayer';

    if (!in_array($formType, ['prayer', 'membership', 'donation'], true)) {
        throw new Exception('Invalid form type.');
    }

    // ==========================================
    // DONATION / MEMBERSHIP OPTIONS
    // ==========================================

    $indianOptions = [
        "Monthly 300/- Rupees",
        "Monthly 500/- Rupees",
        "Monthly 1,000/- Rupees",
        "Quarterly 1,500/- Rupees",
        "Quarterly 3,000/- Rupees",
        "Yearly 6,000/- Rupees",
        "Yearly 12,000/- Rupees",
        "Prayer Tower Building 10,000/- Rs.",
        "Church Building 10,000/- Rs.",
        "Missionary Support 5000/- Rs.",
        "Gospel Preaching 3,000/- Rupees",
        "Support Poor Children 5000/- Rs."
    ];

    $internationalOptions = [
        "Baby Blessing (Gift of Child) Monthly $50",
        "Children Blessing - Monthly $50",
        "Family Blessing - Monthly $100",
        "General Donation - Monthly $50",
        "General Donation - Quarterly $150",
        "General Donation - Yearly $600",
        "Thanks Giving Offering - $100",
        "Prayer Tower Building - $500",
        "Church Building - $500",
        "Missionary Support Monthly - $100",
        "Gospel Preaching Monthly - $100",
        "Support Orphan Children Monthly - $100",
        "Support Disabled Children Monthly - $100",
        "Support Lepers Family Monthly - $100"
    ];

    // ==========================================
    // PERSONAL INFORMATION
    // ==========================================

    $addressField = $formType === 'donation'
        ? 'permanentAddress'
        : 'address';

    $fields = [
        'fullName' => 'Full Name',
        'fatherName' => 'Father Name',
        'spouseName' => 'Spouse Name',
        'age' => 'Age',
        'occupation' => 'Occupation',
        'stateCountry' => 'State / Country',
        $addressField => 'Permanent Address',
        'mobile' => 'Mobile',
        'email' => 'Email',
        'prayerRequest' => 'Prayer Request'
    ];

    $required = [
        'fullName',
        'fatherName',
        'age',
        'occupation',
        'stateCountry',
        $addressField,
        'mobile',
        'prayerRequest'
    ];

    $cleanData = [];

    foreach ($fields as $key => $label) {

        $value = $input[$key] ?? '';

        if (!is_scalar($value)) {
            throw new Exception('Invalid field: ' . $label);
        }

        $value = trim((string) $value);

        if (strlen($value) > 5000) {
            throw new Exception('A form field is too long.');
        }

        if (in_array($key, $required, true) && $value === '') {
            throw new Exception('Please complete all required fields.');
        }

        $cleanData[$key] = $value;
    }

    // ==========================================
    // COMMON DATA
    // ==========================================

    $residency = '';
    $residencyLabel = '';
    $language = 'en';
    $languageLabel = 'English';
    $selectedOptions = [];

    // ==========================================
    // MEMBERSHIP VALIDATION
    // ==========================================

    if ($formType === 'membership') {

        $residency = $input['residency'] ?? '';

        if (!in_array($residency, ['indian', 'international'], true)) {
            throw new Exception('Invalid membership residency selection.');
        }

        $residencyLabel = $residency === 'indian'
            ? 'Indian Residency (INR)'
            : 'International Residency (USD)';

        $language = $input['language'] ?? 'en';

        if (!in_array($language, ['en', 'hi'], true)) {
            $language = 'en';
        }

        $languageLabel = $language === 'hi' ? 'Hindi' : 'English';

        $allowedOptions = $residency === 'indian'
            ? $indianOptions
            : $internationalOptions;

        if (!isset($input['selectedOptions']) || !is_array($input['selectedOptions'])) {
            throw new Exception('Please select at least one membership option.');
        }

        foreach ($input['selectedOptions'] as $option) {

            if (
                !is_string($option) ||
                !in_array($option, $allowedOptions, true)
            ) {
                throw new Exception('Invalid membership option selected.');
            }

            $selectedOptions[] = $option;
        }

        $selectedOptions = array_values(array_unique($selectedOptions));

        if (count($selectedOptions) === 0) {
            throw new Exception('Please select at least one membership option.');
        }

        if ($residency === 'international' && $cleanData['email'] === '') {
            throw new Exception('Email is required for international members.');
        }
    }

    // ==========================================
    // DONATION VALIDATION
    // ==========================================

    if ($formType === 'donation') {

        $countryType = $input['countryType'] ?? '';

        if (!in_array($countryType, ['india', 'international'], true)) {
            throw new Exception('Invalid donation country selection.');
        }

        $residencyLabel = $countryType === 'india'
            ? 'Indian Residency (INR)'
            : 'International Residency (USD)';

        $allowedOptions = $countryType === 'india'
            ? $indianOptions
            : $internationalOptions;

        if (!isset($input['selectedOptions']) || !is_array($input['selectedOptions'])) {
            throw new Exception('Please select at least one donation option.');
        }

        foreach ($input['selectedOptions'] as $option) {

            if (
                !is_string($option) ||
                !in_array($option, $allowedOptions, true)
            ) {
                throw new Exception('Invalid donation option selected.');
            }

            $selectedOptions[] = $option;
        }

        $selectedOptions = array_values(array_unique($selectedOptions));

        if (count($selectedOptions) === 0) {
            throw new Exception('Please select at least one donation option.');
        }

        if ($countryType === 'international' && $cleanData['email'] === '') {
            throw new Exception('Email is required for international donations.');
        }
    }

    // ==========================================
    // COMMON VALIDATION
    // ==========================================

    if (
        $cleanData['email'] !== '' &&
        !filter_var($cleanData['email'], FILTER_VALIDATE_EMAIL)
    ) {
        throw new Exception('Please enter a valid email address.');
    }

    // Mobile validation
    $mobileDigits = preg_replace('/\D/', '', $cleanData['mobile']);

    if (
        !preg_match('/^[0-9+\s().-]+$/', $cleanData['mobile']) ||
        strlen($mobileDigits) < 7 ||
        strlen($mobileDigits) > 20
    ) {
        throw new Exception('Please enter a valid mobile number.');
    }

    // Age validation
    if (
        !ctype_digit($cleanData['age']) ||
        (int) $cleanData['age'] < 1 ||
        (int) $cleanData['age'] > 120
    ) {
        throw new Exception('Please enter a valid age.');
    }

    if (strlen($cleanData['fullName']) < 2) {
        throw new Exception('Please enter a valid full name.');
    }

    if (strlen($cleanData['fatherName']) < 2) {
        throw new Exception('Please enter a valid father name.');
    }

    // ==========================================
    // ESCAPE HTML CONTENT
    // ==========================================

    $escape = function ($value) {
        return htmlspecialchars(
            (string) $value,
            ENT_QUOTES | ENT_SUBSTITUTE,
            'UTF-8'
        );
    };

    $fullName = $escape($cleanData['fullName']);
    $fatherName = $escape($cleanData['fatherName']);
    $spouseName = $escape($cleanData['spouseName'] ?: 'Not provided');
    $age = $escape($cleanData['age']);
    $occupation = $escape($cleanData['occupation']);
    $stateCountry = $escape($cleanData['stateCountry']);
    $address = $escape($cleanData[$addressField]);
    $mobile = $escape($cleanData['mobile']);
    $email = $escape($cleanData['email'] ?: 'Not provided');
    $prayerRequest = $escape($cleanData['prayerRequest']);

    $submittedAt = date('d M Y, h:i A');

    // ==========================================
    // CREATE EMAIL TABLE ROWS
    // ==========================================

    $optionsHtml = '';
    $optionsText = '';

    foreach ($selectedOptions as $option) {

        $optionsHtml .= '
            <tr>
                <td style="padding:10px;border-bottom:1px solid #e2e8f0;">
                    ' . $escape($option) . '
                </td>
            </tr>';

        $optionsText .= $option . "\n";
    }

    // ==========================================
    // PHPMailer CONFIGURATION
    // ==========================================

    $mail = new PHPMailer(true);

    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['smtp_username'];
    $mail->Password = $config['smtp_password'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = (int) $config['smtp_port'];

    $mail->CharSet = 'UTF-8';

    $mail->setFrom(
        $config['from_email'],
        "GOD'S FAMILY INDIA - Website"
    );

    $mail->addAddress($config['to_email']);

    if ($cleanData['email'] !== '') {
        $mail->addReplyTo(
            $cleanData['email'],
            $cleanData['fullName']
        );
    }

    $mail->isHTML(true);

    // ==========================================
    // EMAIL SUBJECT
    // ==========================================

    if ($formType === 'prayer') {
        $mail->Subject = "New Prayer Request - GOD'S FAMILY INDIA";
    } elseif ($formType === 'membership') {
        $mail->Subject = "New Membership Form - GOD'S FAMILY INDIA";
    } else {
        $mail->Subject = "New Donation Form - GOD'S FAMILY INDIA";
    }

    // ==========================================
    // EMAIL CONTENT
    // ==========================================

    $formTitle = [
        'prayer' => 'New Prayer Request',
        'membership' => 'New Membership Form',
        'donation' => 'New Donation Form'
    ][$formType];

    $introText = [
        'prayer' => 'A new prayer request has been submitted through the website. Please review the details and uphold this person in prayer.',
        'membership' => 'A new membership form has been submitted through the website. Please review the submitted details.',
        'donation' => 'A new donation form has been submitted through the website. Please review the donor information and selected donation options.'
    ][$formType];

    $html = '
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>' . $escape($formTitle) . '</title>
</head>

<body style="margin:0;padding:20px;background:#f4f7fb;font-family:Arial,sans-serif;color:#263449;">

<div style="max-width:700px;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;">

    <div style="background:#2456a6;padding:25px 20px;text-align:center;color:#ffffff;">
        <h1 style="margin:0;font-size:23px;">GOD\'S FAMILY INDIA</h1>
        <p style="margin:8px 0 0;font-size:14px;">ONLINE PRAYER TOWER INDIA</p>
        <p style="margin:15px 0 0;font-size:18px;font-weight:bold;">' . $escape($formTitle) . '</p>
    </div>

    <div style="padding:22px 25px;">
        <p style="margin:0;line-height:1.7;">' . $escape($introText) . '</p>
    </div>';

    // ==========================================
    // MEMBERSHIP / DONATION INFORMATION
    // ==========================================

    if ($formType === 'membership' || $formType === 'donation') {

        $html .= '
    <div style="padding:0 25px 20px;">
        <h2 style="font-size:17px;color:#2456a6;border-bottom:2px solid #e6edf7;padding-bottom:10px;">
            ' . ($formType === 'donation' ? 'Donation Information' : 'Membership Information') . '
        </h2>

        <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;width:38%;">Residency</td>
                <td style="padding:10px;">' . $escape($residencyLabel) . '</td>
            </tr>';

        if ($formType === 'membership') {
            $html .= '
            <tr>
                <td style="padding:10px;font-weight:bold;">Form Language</td>
                <td style="padding:10px;">' . $escape($languageLabel) . '</td>
            </tr>';
        }

        $html .= '
        </table>
    </div>';
    }

    // ==========================================
    // PERSONAL DETAILS
    // ==========================================

    $html .= '
    <div style="padding:0 25px 20px;">
        <h2 style="font-size:17px;color:#2456a6;border-bottom:2px solid #e6edf7;padding-bottom:10px;">
            Personal Details
        </h2>

        <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;width:38%;">Full Name</td>
                <td style="padding:10px;">' . $fullName . '</td>
            </tr>
            <tr>
                <td style="padding:10px;font-weight:bold;">Father Name</td>
                <td style="padding:10px;">' . $fatherName . '</td>
            </tr>
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;">Spouse Name</td>
                <td style="padding:10px;">' . $spouseName . '</td>
            </tr>
            <tr>
                <td style="padding:10px;font-weight:bold;">Age</td>
                <td style="padding:10px;">' . $age . '</td>
            </tr>
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;">Occupation</td>
                <td style="padding:10px;">' . $occupation . '</td>
            </tr>
        </table>
    </div>

    <div style="padding:0 25px 20px;">
        <h2 style="font-size:17px;color:#2456a6;border-bottom:2px solid #e6edf7;padding-bottom:10px;">
            Contact Details
        </h2>

        <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;width:38%;">State &amp; Country</td>
                <td style="padding:10px;">' . $stateCountry . '</td>
            </tr>
            <tr>
                <td style="padding:10px;font-weight:bold;">Permanent Address</td>
                <td style="padding:10px;">' . $address . '</td>
            </tr>
            <tr>
                <td style="padding:10px;background:#f7f9fc;font-weight:bold;">Mobile Number</td>
                <td style="padding:10px;">' . $mobile . '</td>
            </tr>
            <tr>
                <td style="padding:10px;font-weight:bold;">Email ID</td>
                <td style="padding:10px;">' . $email . '</td>
            </tr>
        </table>
    </div>';

    // ==========================================
    // SELECTED OPTIONS
    // ==========================================

    if ($formType === 'membership' || $formType === 'donation') {

        $optionsTitle = $formType === 'donation'
            ? 'Selected Donation Options'
            : 'Selected Membership / Donation Options';

        $html .= '
    <div style="padding:0 25px 20px;">
        <h2 style="font-size:17px;color:#2456a6;border-bottom:2px solid #e6edf7;padding-bottom:10px;">
            ' . $escape($optionsTitle) . '
        </h2>

        <table style="width:100%;border-collapse:collapse;font-size:14px;background:#f7f9fc;">
            ' . $optionsHtml . '
        </table>
    </div>';
    }

    // ==========================================
    // PRAYER REQUEST
    // ==========================================

    $html .= '
    <div style="padding:0 25px 25px;">
        <h2 style="font-size:17px;color:#2456a6;border-bottom:2px solid #e6edf7;padding-bottom:10px;">
            Prayer Request
        </h2>

        <div style="background:#f2f6fc;border-left:4px solid #2456a6;padding:16px;border-radius:5px;font-size:14px;line-height:1.8;white-space:pre-wrap;">' . $prayerRequest . '</div>
    </div>

    <div style="padding:0 25px 25px;">
        <p style="font-size:13px;color:#64748b;margin:0;">
            <strong>Submitted At:</strong> ' . $escape($submittedAt) . '
        </p>
    </div>

    <div style="background:#f4f7fb;padding:22px;text-align:center;border-top:1px solid #e2e8f0;">
        <p style="margin:0;font-size:14px;font-weight:bold;color:#2456a6;">
            GOD\'S FAMILY INDIA
        </p>
        <p style="margin:6px 0 0;font-size:13px;color:#64748b;">
            ONLINE PRAYER TOWER INDIA
        </p>
        <p style="margin:12px 0 0;font-size:12px;color:#64748b;">
            Serving God by Serving His People
        </p>
    </div>

</div>
</body>
</html>';

    $mail->Body = $html;

    // ==========================================
    // PLAIN TEXT EMAIL
    // ==========================================

    $plainText =
        $formTitle . " - GOD'S FAMILY INDIA\n\n" .
        "Full Name: " . $cleanData['fullName'] . "\n" .
        "Father Name: " . $cleanData['fatherName'] . "\n" .
        "Spouse Name: " . ($cleanData['spouseName'] ?: 'Not provided') . "\n" .
        "Age: " . $cleanData['age'] . "\n" .
        "Occupation: " . $cleanData['occupation'] . "\n" .
        "State & Country: " . $cleanData['stateCountry'] . "\n" .
        "Permanent Address: " . $cleanData[$addressField] . "\n" .
        "Mobile: " . $cleanData['mobile'] . "\n" .
        "Email: " . ($cleanData['email'] ?: 'Not provided') . "\n\n";

    if ($formType === 'membership' || $formType === 'donation') {

        $plainText .=
            "Residency: " . $residencyLabel . "\n";

        if ($formType === 'membership') {
            $plainText .= "Language: " . $languageLabel . "\n";
        }

        $plainText .=
            "Selected Options:\n" .
            $optionsText . "\n";
    }

    $plainText .=
        "Prayer Request:\n" .
        $cleanData['prayerRequest'] . "\n\n" .
        "Submitted At: " . $submittedAt;

    $mail->AltBody = $plainText;

    // ==========================================
    // SEND EMAIL
    // ==========================================

    $mail->send();

    $successMessages = [
        'prayer' => 'Prayer request submitted successfully.',
        'membership' => 'Membership form submitted successfully.',
        'donation' => 'Donation form submitted successfully.'
    ];

    echo json_encode([
        'success' => true,
        'message' => $successMessages[$formType]
    ]);

} catch (\Throwable $e) {

    // Detailed error stays in server logs.
    error_log('Website form submission error: ' . $e->getMessage());

    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Unable to submit your request. Please try again later.'
    ]);
}
