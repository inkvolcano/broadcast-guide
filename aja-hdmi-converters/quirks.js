/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
function N(y,v,f){return ['AJA, Mini-Config '+v+' release notes','https://www.aja.com/pdf/'+y+'/'+(f||'AJA_Mini-Config_Release_Notes_v'+v+'.pdf')];}
var n250=N(2020,'2.25.0'),n264=N(2022,'2.26.4'),n265=N(2023,'2.26.5'),n266=N(2023,'2.26.6'),n267=N(2023,'2.26.7'),
n269=N(2024,'2.26.9','AJA_Mini-Config_Release_Notes_v2.26.9_r1.pdf'),n2610=N(2024,'2.26.10'),n2612=N(2024,'2.26.12','AJA_Mini-Config_v2.26.12_Release_Notes.pdf'),
n2613=N(2025,'2.26.13','AJA_Mini-Config_v2.26.13_Release_Notes.pdf'),n271=N(2026,'2.27.1');
function up(v){return 'Update the converter with Mini-Config '+v+' or later.';}
Quirks({checked:'23 Dec 2026',items:[
{id:'new-units',n:'Newer units need newer Mini-Config',m:['ha12','hip','hif'],who:'maker',now:'design',ver:'HA5-12G from assembly 108012-R4, Hi5-Plus from 109763-R1, Hi5-Fiber from 109959-R0',
 what:'These units do not work with older Mini-Config software. The HA5-12G and the Hi5-Plus need 2.26.7 or later, the Hi5-Fiber needs 2.26.9 or later.',fix:'Look at "Assembly" on the Info tab, and use a new enough Mini-Config.',src:[n267,n269]},
/* Hi5-12G */
{id:'hi12-1080i',n:'1080i source came out as 1080p',m:['hi12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.27.1 (2026)',
 what:'The HDMI output was sometimes set to 1080p when the converter locked to a 1080i source again.',fix:up('2.27.1'),src:[n271]},
{id:'hi12-audio',n:'Audio went wrong after input changes',m:['hi12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.7 and 2.26.9',
 what:'After a number of input changes the embedded audio could get corrupted. Normal PCM audio could also stay away after a switch back from non-PCM audio.',fix:up('2.26.9'),src:[n267,n269]},
{id:'hi12-dolbye',n:'No picture with Dolby E on the input',m:['hi12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.9 (2024)',
 what:'The video output did not work when the input carried Dolby E.',fix:up('2.26.9'),src:[n269]},
{id:'hi12-hotplug',n:'Slow or no HDMI after power-up',m:['hi12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.9 (2024)',
 what:'After a power cycle the converter could take long to lock, or did not see the HDMI screen.',fix:up('2.26.9'),src:[n269]},
{id:'hi12-sd',n:'SD video did not lock properly',m:['hi12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.12 (2024)',
 what:'The converter did not lock properly to SD video.',fix:up('2.26.12'),src:[n2612]},
/* Both SDI to HDMI 4K */
{id:'avi-colour',n:'Wrong picture on some screens',m:['hi12','hi4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.4 (2022)',
 what:'Some monitors and projectors read the HDMI signal as 8-bit RGB or showed an incorrect picture.',fix:up('2.26.4'),src:[n264]},
/* Hi5-4K-Plus */
{id:'hi4k-117',n:'Version 1.17 has HDR and auto setting faults',m:['hi4k'],who:'maker',now:'fixed',ver:'Firmware 1.17 (Mini-Config 2.26.12), fixed in 1.18 (Mini-Config 2.26.13)',
 what:'Version 1.17 did not send HDR metadata properly, and some auto settings did not work properly. AJA went back to the 1.16 firmware to solve the auto settings.',fix:up('2.26.13'),src:[n2613]},
{id:'hi4k-audio',n:'Audio lost after power-up or replugging HDMI',m:['hi4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.6 (2023)',
 what:'Audio was lost when you powered up the unit, or took the HDMI cable out and put it back, while a signal came in.',fix:up('2.26.6'),src:[n266]},
{id:'hi4k-nohdmi',n:'No HDMI after an input change, or no power-up',m:['hi4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.25.0 (2020)',
 what:'The HDMI output could stay off after a change of input source or format. The unit could also fail to power up when an input signal was already there.',fix:up('2.25.0'),src:[n250]},
{id:'hi4k-range',n:'RGB range stuck on Full',m:['hi4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.5 (2023)',
 what:'The RGB range stayed on Full, even with Output RGB Range set to SMPTE.',fix:up('2.26.5'),src:[n265]},
/* HA5-12G */
{id:'ha12-gpu',n:'SDI output reset now and then with some graphics cards',m:['ha12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.27.1 (2026)',
 what:'Some graphics cards made the SDI output reset from time to time.',fix:up('2.27.1'),src:[n271]},
{id:'ha12-mute',n:'No audio after a frame rate or genlock change',m:['ha12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.13 (2025)',
 what:'The audio output was muted when you used the Frame Rate option to change between fractional and whole rates, or set genlock to Free Run.',fix:up('2.26.13'),src:[n2613]},
{id:'ha12-acquire',n:'HDMI input did not lock, or noise when it locked again',m:['ha12'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.9 (2024)',
 what:'The converter could fail to pick up the HDMI signal. When it locked to a new format, there could be a clear noise in the audio.',fix:up('2.26.9'),src:[n269]},
/* HA5-4K */
{id:'ha4k-60',n:'4K 59.94p and 60p did not work',m:['ha4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.7 (2023)',
 what:'AJA lists a fault where 4K at 59.94p and 60p did not work.',fix:up('2.26.7'),src:[n267]},
{id:'ha4k-preset',n:'3G-SDI Mode did not come back from a preset',m:['ha4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.27.1 (2026)',
 what:'With 3G-SDI Mode on 2x 1.5G-SDI, a preset or a return to factory settings did not restore this setting.',fix:up('2.27.1'),src:[n271]},
{id:'ha4k-lock',n:'Some HDMI signals did not lock',m:['ha4k'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.4 (2022)',
 what:'The converter stopped looking for the input signal before it could lock to some signals.',fix:up('2.26.4'),src:[n264]},
/* HA5-Plus, HA5-Fiber */
{id:'clip',n:'Super blacks and super whites were clipped',m:['hap','haf'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.10 (2024)',
 what:'The converter limited YCbCr video to legal levels, which cut off super blacks and super whites.',fix:up('2.26.10'),src:[n2610]},
{id:'hap-audio',n:'Audio channels swapped or out of phase',m:['hap'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.5 (2023)',
 what:'Neighbouring audio channels could go out of phase, and embedded analog audio channels were swapped.',fix:up('2.26.5'),src:[n265]},
/* Hi5-Plus, Hi5-Fiber */
{id:'psf-long',n:'PsF and audio stopped after a long time without input',m:['hip','hif'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.26.13 (2025)',
 what:'After a power cycle and a long time without an input signal, PsF inputs and audio did not work.',fix:up('2.26.13'),src:[n2613]},
{id:'hip-shift',n:'Picture shifted sideways',m:['hip'],who:'maker',now:'fixed',ver:'Fixed in Mini-Config 2.25.0 (2020)',
 what:'The picture could shift horizontally, mostly with 720p 4:4:4 formats.',fix:up('2.25.0'),src:[n250]}
]});
})();
