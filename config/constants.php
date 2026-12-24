<?php
error_reporting(E_ALL ^ E_NOTICE ^ E_DEPRECATED ^ E_WARNING);
$websiteAutoUrl = (isset($_SERVER['HTTPS']) ? "https" : "http") . "://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";
$appName = '1st Classic';

//$websiteUrl='https://1stclassiclimos.com'; /// For Live Server Url //
$websiteUrl = 'http://localhost/weblist-studio/1stclassiclimos';
//$websitePath = $_SERVER['DOCUMENT_ROOT'];
$websitePath = $_SERVER['DOCUMENT_ROOT'].'/weblist-studio/1stclassiclimos'; //dirname(__FILE__);
$codeVersion = date('Ymdhis');
?>

<?php
$userOsBrowser = $_SERVER['HTTP_USER_AGENT'];
/////////////////////////////////////////////////////////////////////////////////
function getUserIP()
{
    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        return $_SERVER['HTTP_CLIENT_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return $_SERVER['HTTP_X_FORWARDED_FOR'];
    } else {
        return $_SERVER['REMOTE_ADDR'];
    }
}
$userIpAddress = getUserIP();

/////////////////////////////////////////////////////////////////////////////////
function getBrowserId()
{
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';  // Browser and OS info
    $acceptLanguage = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '';  // Language
    // Combine all data and create a hash
    $browserId = hash('sha256', $userAgent . $acceptLanguage);
    return $browserId;
}
$userDeviceId = getBrowserId();
?>

<script>
    /// Constants ///
    var websiteUrl = "<?php echo $websiteUrl; ?>";
    var userOsBrowser = "<?php echo $userOsBrowser; ?>"; /// For User OS Browser //
    var userIpAddress = "<?php echo $userIpAddress; ?>"; /// For User IP Address //
    var userDeviceId = "<?php echo $userDeviceId; ?>"; /// For User Device Id //

    ////// EndPoints///
    var endPoint = "https://1stclassiclimos.com/api/dev"; /// For EndPoint Url //
    var apiKey = "test"; /// For Api Key //

    /// Site Middleware Urls ///
    var siteMiddlewareUrl = websiteUrl + '/config/code'; //// For site url

    /// Admin Middleware Urls ///
    var adminMiddleWareUrl = websiteUrl + '/admin/config/code'; /// For Admin Login Middleware Url //
    var adminUrl = websiteUrl + '/admin'; /// For Admin Url //
    var userVerificationUrl = websiteUrl + '/admin/user-verification'; /// For User Verification Url //
    var completeResetPasswordUrl = websiteUrl + '/admin/complete-reset-password'; /// For Complete Reset Password Url //

    /// Portal Middleware Urls ///
    var portalMiddleWareUrl = websiteUrl + '/admin/portal/config/code'; /// For Portal Login Middleware Url //
    var portalUrl = websiteUrl + '/admin/portal'; /// For Portal Url //

    /// Pictures Paths ///
    var blogPixPath = websiteUrl + '/uploaded_files/blog'; /// For Blog Picture Path //
    var servicePixPath = websiteUrl + '/uploaded_files/services'; /// For Services Picture Path //
    var pagesPixPath = websiteUrl + '/uploaded_files/pagePictures'; /// For Pages Pictures Path //
    var fleetPixPath = websiteUrl + '/uploaded_files/fleets'; /// For Fleet Pictures Path //
    var packageDealsPixPath = websiteUrl + '/uploaded_files/tour-packages'; /// For Tour Packages Pictures Path //
    var wineTourPixPath = websiteUrl + '/uploaded_files/wine-tour'; /// For Wine Tours Pictures Path //
    var resortPixPath = websiteUrl + '/uploaded_files/resort'; /// For Wine Tours Pictures Path //
    var airportsPixPath = websiteUrl + '/uploaded_files/airport-pix'; /// For Wine Tours Pictures Path //
    
    var pageCategory = {
        SERVICE: 'SERVICE',
        BLOG: 'BLOG',
        FLEET: 'FLEET',
        PACKAGE_DEAL: 'PACKAGE_DEAL', 
        WINE_TOUR: 'WINE_TOUR',
        AIRPORT_TRANSPORTATION: 'AIRPORT_TRANSPORTATION',
        CHARTTER_SERVICES: 'CHARTTER_SERVICES',
        RESORT: 'RESORT',
        AIRPORT: 'AIRPORT',
    }
</script>