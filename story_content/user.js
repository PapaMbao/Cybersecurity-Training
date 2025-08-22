window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script6 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script7 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script8 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script9 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script10 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script11 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script12 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script13 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script14 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script15 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script16 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script17 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script18 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script19 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script20 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script21 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script22 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script23 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script24 = function()
{
  //grab current full date

var date = new Date();

var options = { 

   weekday: "long", year: "numeric", month: "short", 

   day: "numeric", hour: "2-digit", minute: "2-digit" 

}; 

//convert to readable format

var JSFullDate = date.toLocaleTimeString("en-us", options);

// Get player info

var player = GetPlayer();

player.SetVar("VarDate",JSFullDate);
}

window.Script25 = function()
{
  var codeQ = document.querySelectorAll("[data-acc-text='qr-code.png']");

gsap.to(codeQ, { ease: "bounce.out", scale:1.4});

}

window.Script26 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script27 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script28 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script29 = function()
{
  //grab current full date

var date = new Date();

var options = { 

   weekday: "long", year: "numeric", month: "short", 

   day: "numeric", hour: "2-digit", minute: "2-digit" 

}; 

//convert to readable format

var JSFullDate = date.toLocaleTimeString("en-us", options);

// Get player info

var player = GetPlayer();

player.SetVar("VarDate",JSFullDate);
}

window.Script30 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script31 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script32 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script33 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script34 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script35 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script36 = function()
{
  var player = GetPlayer();

var myName = SCORM_GetStudentName();

var array = myName.split(',');

var newName = array[1] + ' ' + array[0];

player.SetVar("studentName", newName);
}

window.Script37 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script38 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script39 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script40 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script41 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script42 = function()
{
  document.getElementById("reset").style.display = "block";
}

window.Script43 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script44 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script45 = function()
{
  document.getElementById("reset").style.display = "none";
}

window.Script46 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script47 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script48 = function()
{
  document.getElementById("reset").style.display = "none";
}

window.Script49 = function()
{
  //grab current full date

var date = new Date();

var options = { 

   weekday: "long", year: "numeric", month: "short", 

   day: "numeric", hour: "2-digit", minute: "2-digit" 

}; 

//convert to readable format

var JSFullDate = date.toLocaleTimeString("en-us", options);

// Get player info

var player = GetPlayer();

player.SetVar("VarDate",JSFullDate);
}

window.Script50 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script51 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script52 = function()
{
  document.getElementById("reset").style.display = "none";
}

window.Script53 = function()
{
  var MobileEsp={initCompleted:!1,isWebkit:!1,isMobilePhone:!1,isIphone:!1,isAndroid:!1,isAndroidPhone:!1,isTierTablet:!1,isTierIphone:!1,isTierRichCss:!1,isTierGenericMobile:!1,engineWebKit:"webkit",deviceIphone:"iphone",deviceIpod:"ipod",deviceIpad:"ipad",deviceMacPpc:"macintosh",deviceAndroid:"android",deviceGoogleTV:"googletv",deviceWinPhone7:"windows phone os 7",deviceWinPhone8:"windows phone 8",deviceWinPhone10:"windows phone 10",deviceWinMob:"windows ce",deviceWindows:"windows",deviceIeMob:"iemobile",devicePpc:"ppc",enginePie:"wm5 pie",deviceBB:"blackberry",deviceBB10:"bb10",vndRIM:"vnd.rim",deviceBBStorm:"blackberry95",deviceBBBold:"blackberry97",deviceBBBoldTouch:"blackberry 99",deviceBBTour:"blackberry96",deviceBBCurve:"blackberry89",deviceBBCurveTouch:"blackberry 938",deviceBBTorch:"blackberry 98",deviceBBPlaybook:"playbook",deviceSymbian:"symbian",deviceSymbos:"symbos",deviceS60:"series60",deviceS70:"series70",deviceS80:"series80",deviceS90:"series90",devicePalm:"palm",deviceWebOS:"webos",deviceWebOStv:"web0s",deviceWebOShp:"hpwos",deviceNuvifone:"nuvifone",deviceBada:"bada",deviceTizen:"tizen",deviceMeego:"meego",deviceSailfish:"sailfish",deviceUbuntu:"ubuntu",deviceKindle:"kindle",engineSilk:"silk-accelerated",engineBlazer:"blazer",engineXiino:"xiino",vndwap:"vnd.wap",wml:"wml",deviceTablet:"tablet",deviceBrew:"brew",deviceDanger:"danger",deviceHiptop:"hiptop",devicePlaystation:"playstation",devicePlaystationVita:"vita",deviceNintendoDs:"nitro",deviceNintendo:"nintendo",deviceWii:"wii",deviceXbox:"xbox",deviceArchos:"archos",engineFirefox:"firefox",engineOpera:"opera",engineNetfront:"netfront",engineUpBrowser:"up.browser",deviceMidp:"midp",uplink:"up.link",engineTelecaQ:"teleca q",engineObigo:"obigo",devicePda:"pda",mini:"mini",mobile:"mobile",mobi:"mobi",smartTV1:"smart-tv",smartTV2:"smarttv",maemo:"maemo",linux:"linux",mylocom2:"sony/com",manuSonyEricsson:"sonyericsson",manuericsson:"ericsson",manuSamsung1:"sec-sgh",manuSony:"sony",manuHtc:"htc",svcDocomo:"docomo",svcKddi:"kddi",svcVodafone:"vodafone",disUpdate:"update",uagent:"",InitDeviceScan:function(){this.initCompleted=!1,navigator&&navigator.userAgent&&(this.uagent=navigator.userAgent.toLowerCase()),this.isWebkit=this.DetectWebkit(),this.isIphone=this.DetectIphone(),this.isAndroid=this.DetectAndroid(),this.isAndroidPhone=this.DetectAndroidPhone(),this.isMobilePhone=this.DetectMobileQuick(),this.isTierIphone=this.DetectTierIphone(),this.isTierTablet=this.DetectTierTablet(),this.isTierRichCss=this.DetectTierRichCss(),this.isTierGenericMobile=this.DetectTierOtherPhones(),this.initCompleted=!0},DetectIphone:function(){return this.initCompleted||this.isIphone?this.isIphone:this.uagent.search(this.deviceIphone)>-1&&(!this.DetectIpad()&&!this.DetectIpod())},DetectIpod:function(){return this.uagent.search(this.deviceIpod)>-1},DetectIphoneOrIpod:function(){return!(!this.DetectIphone()&&!this.DetectIpod())},DetectIpad:function(){return!!(this.uagent.search(this.deviceIpad)>-1&&this.DetectWebkit())},DetectIos:function(){return!(!this.DetectIphoneOrIpod()&&!this.DetectIpad())},DetectAndroid:function(){return this.initCompleted||this.isAndroid?this.isAndroid:!!(this.uagent.search(this.deviceAndroid)>-1||this.DetectGoogleTV())},DetectAndroidPhone:function(){return this.initCompleted||this.isAndroidPhone?this.isAndroidPhone:!!this.DetectAndroid()&&(this.uagent.search(this.mobile)>-1||!!this.DetectOperaMobile())},DetectAndroidTablet:function(){return!!this.DetectAndroid()&&(!this.DetectOperaMobile()&&!(this.uagent.search(this.mobile)>-1))},DetectAndroidWebKit:function(){return!(!this.DetectAndroid()||!this.DetectWebkit())},DetectGoogleTV:function(){return this.uagent.search(this.deviceGoogleTV)>-1},DetectWebkit:function(){return this.initCompleted||this.isWebkit?this.isWebkit:this.uagent.search(this.engineWebKit)>-1},DetectWindowsPhone:function(){return!!(this.DetectWindowsPhone7()||this.DetectWindowsPhone8()||this.DetectWindowsPhone10())},DetectWindowsPhone7:function(){return this.uagent.search(this.deviceWinPhone7)>-1},DetectWindowsPhone8:function(){return this.uagent.search(this.deviceWinPhone8)>-1},DetectWindowsPhone10:function(){return this.uagent.search(this.deviceWinPhone10)>-1},DetectWindowsMobile:function(){return!this.DetectWindowsPhone()&&(this.uagent.search(this.deviceWinMob)>-1||this.uagent.search(this.deviceIeMob)>-1||this.uagent.search(this.enginePie)>-1||(this.uagent.search(this.devicePpc)>-1&&!(this.uagent.search(this.deviceMacPpc)>-1)||this.uagent.search(this.manuHtc)>-1&&this.uagent.search(this.deviceWindows)>-1))},DetectBlackBerry:function(){return this.uagent.search(this.deviceBB)>-1||this.uagent.search(this.vndRIM)>-1||!!this.DetectBlackBerry10Phone()},DetectBlackBerry10Phone:function(){return this.uagent.search(this.deviceBB10)>-1&&this.uagent.search(this.mobile)>-1},DetectBlackBerryTablet:function(){return this.uagent.search(this.deviceBBPlaybook)>-1},DetectBlackBerryWebKit:function(){return!!(this.DetectBlackBerry()&&this.uagent.search(this.engineWebKit)>-1)},DetectBlackBerryTouch:function(){return!(!this.DetectBlackBerry()||!(this.uagent.search(this.deviceBBStorm)>-1||this.uagent.search(this.deviceBBTorch)>-1||this.uagent.search(this.deviceBBBoldTouch)>-1||this.uagent.search(this.deviceBBCurveTouch)>-1))},DetectBlackBerryHigh:function(){return!this.DetectBlackBerryWebKit()&&!(!this.DetectBlackBerry()||!(this.DetectBlackBerryTouch()||this.uagent.search(this.deviceBBBold)>-1||this.uagent.search(this.deviceBBTour)>-1||this.uagent.search(this.deviceBBCurve)>-1))},DetectBlackBerryLow:function(){return!!this.DetectBlackBerry()&&(!this.DetectBlackBerryHigh()&&!this.DetectBlackBerryWebKit())},DetectS60OssBrowser:function(){return!!this.DetectWebkit()&&(this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbian)>-1)},DetectSymbianOS:function(){return!!(this.uagent.search(this.deviceSymbian)>-1||this.uagent.search(this.deviceS60)>-1||this.uagent.search(this.deviceSymbos)>-1&&this.DetectOperaMobile||this.uagent.search(this.deviceS70)>-1||this.uagent.search(this.deviceS80)>-1||this.uagent.search(this.deviceS90)>-1)},DetectPalmOS:function(){return!this.DetectPalmWebOS()&&(this.uagent.search(this.devicePalm)>-1||this.uagent.search(this.engineBlazer)>-1||this.uagent.search(this.engineXiino)>-1)},DetectPalmWebOS:function(){return this.uagent.search(this.deviceWebOS)>-1},DetectWebOSTablet:function(){return this.uagent.search(this.deviceWebOShp)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectWebOSTV:function(){return this.uagent.search(this.deviceWebOStv)>-1&&this.uagent.search(this.smartTV2)>-1},DetectOperaMobile:function(){return this.uagent.search(this.engineOpera)>-1&&(this.uagent.search(this.mini)>-1||this.uagent.search(this.mobi)>-1)},DetectKindle:function(){return this.uagent.search(this.deviceKindle)>-1&&!this.DetectAndroid()},DetectAmazonSilk:function(){return this.uagent.search(this.engineSilk)>-1},DetectGarminNuvifone:function(){return this.uagent.search(this.deviceNuvifone)>-1},DetectBada:function(){return this.uagent.search(this.deviceBada)>-1},DetectTizen:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.mobile)>-1},DetectTizenTV:function(){return this.uagent.search(this.deviceTizen)>-1&&this.uagent.search(this.smartTV1)>-1},DetectMeego:function(){return this.uagent.search(this.deviceMeego)>-1},DetectMeegoPhone:function(){return this.uagent.search(this.deviceMeego)>-1&&this.uagent.search(this.mobi)>-1},DetectFirefoxOS:function(){return!(!this.DetectFirefoxOSPhone()&&!this.DetectFirefoxOSTablet())},DetectFirefoxOSPhone:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.mobile)>-1)},DetectFirefoxOSTablet:function(){return!(this.DetectIos()||this.DetectAndroid()||this.DetectSailfish())&&(this.uagent.search(this.engineFirefox)>-1&&this.uagent.search(this.deviceTablet)>-1)},DetectSailfish:function(){return this.uagent.search(this.deviceSailfish)>-1},DetectSailfishPhone:function(){return!!(this.DetectSailfish()&&this.uagent.search(this.mobile)>-1)},DetectUbuntu:function(){return!(!this.DetectUbuntuPhone()&&!this.DetectUbuntuTablet())},DetectUbuntuPhone:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.mobile)>-1},DetectUbuntuTablet:function(){return this.uagent.search(this.deviceUbuntu)>-1&&this.uagent.search(this.deviceTablet)>-1},DetectDangerHiptop:function(){return this.uagent.search(this.deviceDanger)>-1||this.uagent.search(this.deviceHiptop)>-1},DetectSonyMylo:function(){return this.uagent.search(this.manuSony)>-1&&(this.uagent.search(this.qtembedded)>-1||this.uagent.search(this.mylocom2)>-1)},DetectMaemoTablet:function(){return this.uagent.search(this.maemo)>-1||!(!(this.uagent.search(this.linux)>-1&&this.uagent.search(this.deviceTablet)>-1&&this.DetectWebOSTablet())||this.DetectAndroid())},DetectArchos:function(){return this.uagent.search(this.deviceArchos)>-1},DetectGameConsole:function(){return!!(this.DetectSonyPlaystation()||this.DetectNintendo()||this.DetectXbox())},DetectSonyPlaystation:function(){return this.uagent.search(this.devicePlaystation)>-1},DetectGamingHandheld:function(){return this.uagent.search(this.devicePlaystation)>-1&&this.uagent.search(this.devicePlaystationVita)>-1},DetectNintendo:function(){return this.uagent.search(this.deviceNintendo)>-1||this.uagent.search(this.deviceWii)>-1||this.uagent.search(this.deviceNintendoDs)>-1},DetectXbox:function(){return this.uagent.search(this.deviceXbox)>-1},DetectBrewDevice:function(){return this.uagent.search(this.deviceBrew)>-1},DetectSmartphone:function(){return!!(this.DetectTierIphone()||this.DetectS60OssBrowser()||this.DetectSymbianOS()||this.DetectWindowsMobile()||this.DetectBlackBerry()||this.DetectMeegoPhone()||this.DetectPalmOS())},DetectMobileQuick:function(){return this.initCompleted||this.isMobilePhone?this.isMobilePhone:!this.DetectTierTablet()&&(!!this.DetectSmartphone()||(this.uagent.search(this.mobile)>-1||(!!this.DetectOperaMobile()||(!(!this.DetectKindle()&&!this.DetectAmazonSilk())||(!!(this.uagent.search(this.deviceMidp)>-1||this.DetectBrewDevice())||(this.uagent.search(this.engineObigo)>-1||this.uagent.search(this.engineNetfront)>-1||this.uagent.search(this.engineUpBrowser)>-1))))))},DetectMobileLong:function(){return!!this.DetectMobileQuick()||(!!this.DetectGameConsole()||(!!(this.DetectDangerHiptop()||this.DetectMaemoTablet()||this.DetectSonyMylo()||this.DetectArchos())||(this.uagent.search(this.devicePda)>-1&&!(this.uagent.search(this.disUpdate)>-1)||(this.uagent.search(this.manuSamsung1)>-1||this.uagent.search(this.manuSonyEricsson)>-1||this.uagent.search(this.manuericsson)>-1||this.uagent.search(this.svcDocomo)>-1||this.uagent.search(this.svcKddi)>-1||this.uagent.search(this.svcVodafone)>-1))))},DetectTierTablet:function(){return this.initCompleted||this.isTierTablet?this.isTierTablet:!!(this.DetectIpad()||this.DetectAndroidTablet()||this.DetectBlackBerryTablet()||this.DetectFirefoxOSTablet()||this.DetectUbuntuTablet()||this.DetectWebOSTablet())},DetectTierIphone:function(){return this.initCompleted||this.isTierIphone?this.isTierIphone:!!(this.DetectIphoneOrIpod()||this.DetectAndroidPhone()||this.DetectWindowsPhone()||this.DetectBlackBerry10Phone()||this.DetectPalmWebOS()||this.DetectBada()||this.DetectTizen()||this.DetectFirefoxOSPhone()||this.DetectSailfishPhone()||this.DetectUbuntuPhone()||this.DetectGamingHandheld())||!(!this.DetectBlackBerryWebKit()||!this.DetectBlackBerryTouch())},DetectTierRichCss:function(){return this.initCompleted||this.isTierRichCss?this.isTierRichCss:!(this.DetectTierIphone()||this.DetectKindle()||this.DetectTierTablet())&&(!!this.DetectMobileQuick()&&(!!this.DetectWebkit()||!!(this.DetectS60OssBrowser()||this.DetectBlackBerryHigh()||this.DetectWindowsMobile()||this.uagent.search(this.engineTelecaQ)>-1)))},DetectTierOtherPhones:function(){return this.initCompleted||this.isTierGenericMobile?this.isTierGenericMobile:!(this.DetectTierIphone()||this.DetectTierRichCss()||this.DetectTierTablet())&&!!this.DetectMobileLong()}};MobileEsp.InitDeviceScan();

var player = GetPlayer();
var clientIsPhone = MobileEsp.DetectTierIphone();

function loadScript(src, async = true, defer = true) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadStylesheet(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

async function insertDependencies() {
  const introJSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/intro.min.js';
  const introCSSSrc = 'https://cdn.jsdelivr.net/npm/intro.js@7.2.0/minified/introjs.min.css';

  try {
    await loadScript(introJSSrc);
    await loadStylesheet(introCSSSrc);

    if (clientIsPhone) {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaPhonesTourV3.0.0.js');
    } else {
      await loadScript('https://cdn.jsdelivr.net/gh//PapaXpan/SLTour/SLBetaTourV1.0.8.js');
    }
  } catch (error) {
    console.error('Failed to insert dependencies:', error);
  }
}

insertDependencies();


}

window.Script54 = function()
{
  // Get the current Storyline player
var player = GetPlayer();

// Function to update the Storyline variable based on window visibility
let isWindowVisible = true; // Window is initially visible (true)

// Function to update the Storyline variable based on window visibility
function updateWindowStatus() {
    isWindowVisible = !document.hidden; // Update visibility state: true if visible, false if hidden
    player.SetVar("BrowserStatus", isWindowVisible);
}

// Listen for visibility change events
document.addEventListener("visibilitychange", updateWindowStatus);



// Initialize the window status
updateWindowStatus();

// Function to check the volume status
let isMuted = false; // Volume is initially not muted (false)

// Function to check and update the volume status
function checkVolumeStatus() {
    var volumeButton = document.getElementById("volume");
    
    if (volumeButton) {
        volumeButton.addEventListener('click', function() {
            isMuted = !isMuted; // Toggle the mute state
            player.SetVar('MuteStatus', isMuted);
        });
    }
}

// Call the function to set up the volume button listener
checkVolumeStatus();

// Function to check the seekbar status via a custom button
function checkSeekStatus() {
    var seekButton = document.getElementById("seek"); // Custom element ID
    
    if (!seekButton) return;

    seekButton.addEventListener('click', function() {
        var isClicked = player.GetVar('seekBar') === "part of the content";
        
        // If not yet set, mark as viewed
        if (!isClicked) {
            player.SetVar('seekBar', "part of the content");
        }
    });
}

// Call the function
checkSeekStatus();

// Function to check the help status via a custom button
function checkHelpStatus() {
    var helpButton = document.getElementById("link-right-2"); // Custom element ID
    
    if (!helpButton) return;

    helpButton.addEventListener('click', function() {
        var isSelected = player.GetVar('HelpBtn') === "with the help button";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('HelpBtn', "with the help button");
        }
    });
}

// Call the function
checkHelpStatus();

// Function to check the Resources status via a custom button
function checkResourcesStatus() {
    var resourcesButton = document.getElementById("resources-link"); // Custom element ID
    
    if (!resourcesButton) return;
    
    resourcesButton.addEventListener('click', function() {
        var isSelected = player.GetVar('ResourcesStatus') === "with the resources tab.";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('ResourcesStatus', "with the resources tab.");
        }
    });
}
// Call the function
checkResourcesStatus();

// Function to check the Full Screen status via a custom button
function checkFullScreenStatus() {
    var FullScreenButton = document.getElementById("full-screen-toggle"); // Custom element ID
    
    if (!FullScreenButton) return;
    
    FullScreenButton.addEventListener('click', function() {
        var isSelected = player.GetVar('FullScreenStatus') === "full screen mode";
        
        // If not yet set, mark as viewed
        if (!isSelected) {
            player.SetVar('FullScreenStatus', "full screen mode");
        }
    });
}
// Call the function
checkFullScreenStatus();
}

window.Script55 = function()
{
  var tsParticles = document.createElement('script');
tsParticles.setAttribute('src', 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.0/dist/confetti.browser.min.js');
document.head.appendChild(tsParticles);
}

window.Script56 = function()
{
  var duration = 15 * 1000;
var animationEnd = Date.now() + duration;
var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

var interval = setInterval(function() {
  var timeLeft = animationEnd - Date.now();

  if (timeLeft <= 0) {
    return clearInterval(interval);
  }

  var particleCount = 50 * (timeLeft / duration);
  // since particles fall down, start a bit higher than random
  confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
  confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
}, 250);
}

window.Script57 = function()
{
  if (selectMultilanguage) {
  introTour('spanish');
} else {
  introTour('english');
}


/* comments: 

1. You can update the language parameter in the function to match your preferred language, such as 'english', 'urdu', 'arabic', 'dutch', 'spanish', 'french', 'mandarin', or 'portuguese'.

*/
}

};
