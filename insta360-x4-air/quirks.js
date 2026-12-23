/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var B='https://onlinemanual.insta360.com/',
G=['Insta360 support, Gesture Control',B+'x4air/en-us/operating-tutorials/capture-preview/shooting-function/gesture-control'],
Q=['Insta360 support, QuickCapture',B+'x4air/en-us/operating-tutorials/capture-preview/shooting-function/quickcapture'],
O=['Insta360 support, camera will not turn on',B+'x5/en-us/troubleshooting/cannot-turn-on/not-turn-on'],
F=['Insta360 support, firmware update failure',B+'x4/en-us/troubleshooting/firmware-update-issue/firmware-update-failed'],
H=['Insta360 support, heating',B+'x4air/en-us/troubleshooting/heating/over-heating'];
Quirks({checked:'23 Dec 2026',items:[
{id:'audio-error',n:'Recording stops with "Audio data anomaly"',who:'maker',now:'fixed',ver:'Before firmware 1.2.2, in the cold',
 what:'This message could appear at low temperatures and stop the recording.',fix:'Update to 1.2.2 or later.',src:[['Insta360 support, camera stops recording',B+'x5/en-us/troubleshooting/recording-issue/stop-recording']]},
{id:'cold',n:'May not start in the cold',who:'maker',now:'part',ver:'Below 0 °C',
 what:'The camera can fail to turn on, or freeze while starting, when it is below 0 °C (32 °F).',
 fix:'Insta360 says to update to the latest firmware and check again.',src:[O]},
{id:'black-screen',n:'Black screen after the first update',who:'maker',now:'open',ver:'After activation and firmware update',
 what:'The screen can stay black while the indicator light is magenta or purple. Insta360 says a power interruption during the update may cause this kind of start problem.',
 fix:'Charge with the original cable for 20 minutes and press the power button. Next, take the battery out and put it back, or update the firmware from the memory card. Insta360 offers repair if that does not help.',src:[F,O]},
{id:'gesture-remote',n:'No Gesture Control with the GPS Preview Remote',who:'maker',now:'design',ver:'Several modes',
 what:'With this remote connected, Gesture Control does not work in, for example, 360 video at 8K and 6K, and single-lens video at 4K or 2.7K with 48 to 60 frames per second.',
 fix:'See the full list of modes on the support page.',src:[G]},
{id:'gesture-audio',n:'360 Audio switches Gesture Control off',who:'maker',now:'design',ver:'360 video at 8K, or at 4K with 48 or 50 frames per second',
 what:'Gesture Control is not available in these modes while 360 Audio is on.',fix:'Turn 360 Audio off if you want to use gestures.',src:[G]},
{id:'quick-audio',n:'No 360 Audio with QuickCapture in 8K',who:'maker',now:'design',ver:'8K with QuickCapture',
 what:'360 Audio is not supported when you start an 8K recording with QuickCapture.',fix:'Insta360 advises Wind Reduction or another audio mode.',src:[Q]},
{id:'quick-lens',n:'Lens switch waits after QuickCapture',who:'maker',now:'design',ver:'Single-lens mode at 4K or 1080p, 60 frames per second',
 what:'You cannot switch between the front and rear lens in the first 6 seconds after QuickCapture starts.',fix:'Wait 6 seconds.',src:[Q]},
{id:'heat',n:'Can stop recording when hot',who:'maker',now:'design',ver:'Long 8K recordings, hot places',
 what:'Insta360 says that long 8K recordings make an overheating warning more likely. Using the camera while it charges adds heat.',
 fix:'Keep air moving around the camera. Lower the resolution or frame rate.',src:[H]}
]});
})();
