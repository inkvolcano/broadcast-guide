/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['GoPro release notes, copy in the GoPro firmware archive on GitHub','https://github.com/KonradIT/gopro-firmware-archive/blob/master/data/HERO10_Black.md']];
Quirks({checked:'23 Dec 2026',items:[
{id:'overheat',n:'Overheats and shuts down without airflow',who:'several',now:'design',ver:'Reported in September 2021',
 what:'Reviewers saw the camera overheat indoors at high settings, one of them within about 20 minutes at 2.7K and 60 fps. GoPro stated that it can record 5.3K at 60 fps for 20 minutes, and 4K at 60 fps for 25 minutes, with no airflow.',
 fix:'GoPro recommends giving the camera some airflow.',
 src:[['Notebookcheck, September 2021','https://www.notebookcheck.net/GoPro-Hero-10-Black-Company-comments-on-overheating-and-automatic-shutdown-problems-plaguing-its-latest-action-camera.564580.0.html']]},
{id:'youtube',n:'Live streaming to YouTube did not work',who:'maker',now:'fixed',ver:'Before version 1.50 (December 2022)',what:'A bug prevented live streaming to YouTube.',fix:'Update to 1.50 or later.',src},
{id:'green-reboot',n:'Screen turned green and the camera restarted',who:'maker',now:'fixed',ver:'Before version 1.42 (June 2022)',what:'This happened when the camera was paired with several devices.',fix:'Update to 1.42 or later.',src},
{id:'volta',n:'Control problems with the Volta grip',who:'maker',now:'fixed',ver:'Before version 1.42 (June 2022)',what:'GoPro fixed several control bugs that occurred when the camera was paired with the Volta.',fix:'Update to 1.42 or later.',src},
{id:'media-mod',n:'Sound level problems with the Media Mod',who:'maker',now:'fixed',ver:'Before version 1.40 (March 2022)',what:'With the Media Mod, the sound calibration was wrong and the audio meter was not shown.',fix:'Update to 1.40 or later.',src},
{id:'countdown',n:'Wrong countdown on HDMI',who:'maker',now:'fixed',ver:'Before version 1.40 (March 2022)',what:'The countdown of Scheduled Capture was wrong on the HDMI output.',fix:'Update to 1.40 or later.',src}
]})})();
