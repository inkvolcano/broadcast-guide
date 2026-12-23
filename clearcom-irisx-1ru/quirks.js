/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var E=['Clear-Com, Eclipse HX 13.1.0 release notes','https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v13.1/EclipseHX_v13.1.0A_ReleaseNote-PUB-00241A.pdf'],
W='https://clear-com.atlassian.net/wiki/spaces/SF/pages/';
Quirks({checked:'23 Dec 2026',items:[
{id:'cert',n:'"Error while trying to get certificate"',who:'maker',now:'fixed',ver:'After a firmware update; Clear-Com writes "Iris panel"',
 what:'The web page of the panel can show this error when you try to set the IP address.',
 fix:'Update to 6.82.79 or later. Or clear the settings on the panel with LOCAL MENU, IP SETUP, CLEAR, YES. You can also set the IP address in the panel menu.',src:[['Clear-Com support, certificate error',W+'3929604100/Matrix+Iris+panel+CCM+showing+error+while+trying+to+get+certificate']]},
{id:'upgrade-order',n:'Another panel update can break the update',who:'maker',now:'open',ver:'Eclipse HX 13.1.0, updates from the matrix',
 what:'If you start the update of another type of panel while a V-Series, Iris or IrisX panel is updating, the running update breaks.',fix:'Update these panels last.',src:[E]},
{id:'usb-upgrade',n:'Update from the matrix only works over AES67',who:'maker',now:'design',ver:'Eclipse HX 13.1.0; written for the V-Series Iris',
 what:'Panels with another kind of connection to the matrix cannot be updated from the central software.',fix:'Update them with a USB stick, in the front or the rear port.',src:[E]},
{id:'aes-wait',n:'Stuck on "Waiting for AES67"',who:'maker',now:'fixed',ver:'Before Eclipse HX 13.1.0; written for the V-Series Iris',
 what:'The panel could stay on this message and not recover. It could also get stuck while blinking purple.',fix:'Update to the panel firmware of Eclipse HX 13.1.0 or later.',src:[E]},
{id:'led-stuck',n:'Lights stayed on after a reconnect',who:'maker',now:'fixed',ver:'Before Eclipse HX 13.1.0; written for the V-Series Iris',
 what:'After the panel lost the matrix and connected again, it could still show old lights.',fix:'Update to the panel firmware of Eclipse HX 13.1.0 or later.',src:[E]},
{id:'colors',n:'Some key colors were wrong',who:'maker',now:'fixed',ver:'Before Eclipse HX 13.1.0',
 what:'Some of the color codes for the Iris and IrisX panels were incorrect.',fix:'Update to Eclipse HX 13.1.0 or later.',src:[E]},
{id:'blank-offline',n:'Blank screen when the connection drops',who:'maker',now:'open',ver:'Eclipse HX 13.1.0, over an E-IPA card; written for the V-Series Iris',
 what:'Sometimes the panel does not show its offline screen when the connection is lost.',src:[E]},
{id:'dim-labels',n:'Some labels are dimmer than others',who:'maker',now:'design',ver:'Eclipse HX 13.0 and later',
 what:'The label of a panel, beltpack or role that is offline is dim. It gets bright when the device connects.',src:[['Clear-Com support, online and offline labels',W+'2922709034/Online+and+Offline+Label+Display+Feature+on+V-Iris+and+Iris-X']]}
]});
})();
