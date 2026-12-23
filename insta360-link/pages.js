/* p in the other files is a page name: q3 is page 3 of the PDF Quickstart Guide, the others are web pages of the maker. */
const LPP=(()=>{const B='https://onlinemanual.insta360.com/',PDF='https://res.insta360.com/static/infr_base/f2c4d6306346406c8629e704805caf59/Insta360Link.pdf';const L={"hardware":["Hardware Specs","link/en-us/specs/hardware"],
 "computer":["Compatibility","link/en-us/specs/compatibility"],
 "connect":["Connecting External Devices","link/en-us/operating-tutorials/camera-connect/connect"],
 "gesture":["Gesture Control","link/en-us/operating-tutorials/function-mode/gesture-control"],
 "privacy":["Privacy Mode","link/en-us/operating-tutorials/function-mode/privacy-mode"],
 "whiteboard":["Whiteboard Mode","link/en-us/operating-tutorials/function-mode/whiteboard-mode"],
 "serial":["How to Find Serial Number","link/en-us/operating-tutorials/serial-no/serial-no"],
 "reset":["Factory Reset","link/en-us/operating-tutorials/step/factory-reset"],
 "firmware":["Check and Update Firmware Version","link/en-us/operating-tutorials/step/firmwareupdate"],
 "logs":["How to Retrieve Logs","link/en-us/operating-tutorials/step/obtain-log"],
 "live":["Live Streaming Tutorial","link/en-us/operating-tutorials/reframe-live/live-tutorial-cameraconfiguration-tutorial"],
 "obs":["OBS Connection Tutorial","link/en-us/operating-tutorials/reframe-live/obs"],
 "portrait":["Switching to Portrait Mode","link/en-us/operating-tutorials/reframe-live/portrait-mode"],
 "red":["Solid Red Indicator Light","link/en-us/troubleshooting/indicator-light/red-light"],
 "quality":["Poor Image Quality","link/en-us/troubleshooting/recording/poor-image-quality"],
 "silent":["No Sound in Recorded Videos","link/en-us/troubleshooting/recording/silent"],
 "gimbal":["Gimbal Reset","link/en-us/operating-tutorials/step/gimbal-reset"],
 "tracking":["AI Tracking","link/en-us/operating-tutorials/track/ai-track"],
 "audio":["Audio & Microphone","link2/en-us/operating-tutorials/audio/audio-microphone"],
 "inuse":["Unable to Add Camera in Other Software","link/en-us/troubleshooting/connect/thirdparty-software"]};
const q=p=>/^q\d+$/.test(p)&&p.slice(1);
return {url:p=>q(p)?PDF+'#page='+q(p):B+(L[p]||L.hardware)[1],label:p=>q(p)?'Quickstart Guide, page '+q(p):(L[p]||[p])[0],list:L}})();
