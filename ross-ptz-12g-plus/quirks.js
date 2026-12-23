/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var R=['Ross Video, PTZ-12G+ release notes 1.0c (2025)','https://documentation.rossvideo.com/files/Manuals/Camera%20Motion%20Systems/PTZ/PTZ-12G%2B/Release_Notes_for_PTZ_12G_Plus.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'genlock',n:'Genlock did not work',who:'maker',now:'fixed',ver:'1.0b (sync input switched off); fixed in 1.0c',
 what:'In 1.0b Ross switched off genlock and hid its phase settings, because they did not work. An external sync signal then had no effect.',
 fix:'Update to 1.0c. This needs both the camera firmware and the FPGA firmware.',src:[R]},
{id:'sdi-delay',n:'SDI picture came 30 seconds late',who:'maker',now:'fixed',ver:'Before 1.0c',
 what:'When the camera was switched on without a network cable, SDI output started after a delay of 30 seconds.',
 fix:'Update to 1.0c.',src:[R]},
{id:'ndi-1080i',n:'High bandwidth NDI and 1080i',who:'maker',now:'fixed',ver:'Before 1.0c',
 what:'High bandwidth NDI might not work in 1080i.',fix:'Update to 1.0c.',src:[R]},
{id:'af-back',n:'Autofocus went to the background',who:'maker',now:'fixed',ver:'Before 1.0b',
 what:'Autofocus could pick background objects with crisp crossing lines instead of the subject. Ross changed the standard sensitivity and iris limit.',
 fix:'Update to 1.0b or later. For people, Ross advises Smart Auto Focus on, AF Sensitivity Low and AF Frame Center.',src:[R]},
{id:'empty-preset',n:'Recalling an empty preset zoomed in',who:'maker',now:'fixed',ver:'Before 1.0b',
 what:'The camera zoomed in when you recalled a preset that was never stored. It now zooms out and goes to the home position.',
 fix:'Update to 1.0b or later.',src:[R]},
{id:'iris-freeze',n:'Iris changes could freeze the camera',who:'maker',now:'fixed',ver:'Before 1.0b',
 what:'Changing the iris setting could freeze the system for 5 seconds.',fix:'Update to 1.0b or later.',src:[R]},
{id:'ndi-drop',n:'NDI dropped just after power-on',who:'maker',now:'fixed',ver:'Before 1.0b',
 what:'High bandwidth NDI could disconnect for 5 seconds within 3 minutes of switching on.',fix:'Update to 1.0b or later.',src:[R]},
{id:'backlight',n:'Backlight button did not change exposure',who:'maker',now:'fixed',ver:'Before 1.0b',
 what:'Exposure did not go up or down when the backlight button was used.',fix:'Update to 1.0b or later.',src:[R]}
]});
})();
