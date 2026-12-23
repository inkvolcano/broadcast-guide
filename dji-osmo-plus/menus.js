/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set, act = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{"n":"Power switch","c":"power","items":[
 {"id": "p-on", "n": "Pull down and let go: on", "p": 10, "what": "Turns the Osmo+ on. Hold it steady and upright while it starts.", "at": "Off", "need": "off", "set": {"on": true, "sys": "init"}},
 {"id": "p-sleep", "n": "Pull down and let go: sleep or wake", "p": [10, 12], "what": "Goes into or out of sleep mode. The system status light glows on and off: green with a high battery level, red with a low one.", "at": "On", "need": "on", "act": "sleep"},
 {"id": "p-off", "n": "Pull down and hold 1.5 seconds: off", "p": 10, "what": "Turns the Osmo+ off.", "at": "On", "need": "on", "set": {"on": false}},
 {"id": "p-wifi", "n": "Hold the trigger, pull the switch, let go of both: Wi-Fi on or off", "p": 13, "what": "Turns the Wi-Fi of the Osmo+ off, or on again.", "at": "On", "need": "on", "act": "wifi"},
 {"id": "p-reset", "n": "Hold trigger and shutter, pull the switch until green blinks: reset Wi-Fi", "p": 13, "what": "Puts the network name, password and frequency back to the default. Let go of the power switch before the trigger.", "at": "On or off", "set": {"on": true, "sys": "init"}}]},
{"n":"Trigger and joystick","c":"trigger","items":[
 {"id": "t-lock", "n": "Trigger, hold: Lock Mode", "p": 12, "what": "The camera keeps pointing the same way, whatever you do with the handle, until you let go.", "at": "On", "need": "on", "set": {"sys": "lock"}},
 {"id": "t-2", "n": "Trigger, tap twice: center", "p": 12, "what": "Brings the camera back to the center.", "at": "On", "need": "on", "set": {"sys": "ok"}},
 {"id": "t-3", "n": "Trigger, tap three times: selfie", "p": 12, "what": "Selfie Mode: the camera turns around and points at you. Works in Upright and Underslung Mode.", "at": "On", "need": "on", "set": {"sys": "ok"}},
 {"id": "t-zoom", "n": "Trigger, hold, and joystick up or down: zoom", "p": 12, "what": "Zooms in and out.", "at": "On", "need": "on", "set": {"sys": "lock"}},
 {"id": "j-move", "n": "Joystick, move: tilt and pan", "p": 11, "what": "Up and down tilts the camera, left and right pans it. In Flashlight Mode left and right does nothing (page 14).", "at": "On", "need": "on", "set": {"sys": "ok"}}]},
{"n":"Shutter and record buttons","c":"shutter","items":[
 {"id": "s-1", "n": "Shutter button, press: photo", "p": 11, "what": "Takes a photo with the settings of the DJI GO app.", "at": "On", "need": "on", "set": {"cam": "photo"}},
 {"id": "s-hold", "n": "Shutter button, hold: burst", "p": 11, "what": "Keeps taking photos.", "at": "On", "need": "on", "set": {"cam": "burst"}},
 {"id": "r-1", "n": "Record button, press: start or stop recording", "p": 11, "what": "Starts recording video. Press it again to stop. The camera status light blinks slowly in red while it records.", "at": "On", "need": "on", "set": {"cam": "rec"}}]},
{"n":"Lights","c":"status","items":[
 {"id": "l-cam", "n": "Camera status light", "p": 11, "what": "Shows what the camera is doing.", "at": "Left edge of the panel", "pick": "cam", "vals": [["off", "Works normally"], ["photo", "Taking a photo"], ["timer", "Self-timer"], ["burst", "Burst"], ["done", "Firmware upgrade done"], ["rec", "Recording"], ["up", "Upgrading firmware"], ["mount", "Camera not mounted properly, upgrade failed, or system error"], ["err", "Camera error"], ["busy", "Micro SD card busy"], ["sderr", "Micro SD card error"]]},
 {"id": "l-sys", "n": "System status light", "p": 12, "what": "Shows how the Osmo+ itself is doing.", "at": "Right edge of the panel", "pick": "sys", "vals": [["init", "Starting up, or waking"], ["sleep", "Sleep mode, battery high"], ["sleeplow", "Sleep mode, battery low"], ["lock", "Lock Mode"], ["low", "Battery low"], ["crit", "Battery very low"], ["fail", "Not a DJI battery"]]}]},
{"n":"Camera view in DJI GO","c":"v-info","view":true,"items":[
 {"id": "v-info", "n": "Information bar", "p": 17, "what": "Shows the settings of the camera, the battery level and the strength of the Wi-Fi signal."},
 {"id": "v-focus", "n": "Auto Focus or Metering Mode", "p": 17, "what": "Tap to change between Auto Focus and Metering Mode."},
 {"id": "v-toggle", "n": "Photo or video", "p": 17, "what": "Slide it to change between photo and video mode."},
 {"id": "v-mode", "n": "Photo or video settings", "p": 17, "what": "Choose the photo or video mode. A timelapse stored as JPEG and video needs an interval of at least 2 seconds. Without the video, 1 second is possible.", "opts": "Single: normal, delayed by 5 or 10 seconds, HDR. Multiple: 3, 5 or 7 frames, or AEB with 3 or 5 frames at 0.7 EV. Panorama: Forward (180°), Auto (360°), Selfie (180°), Manual (up to 8 photos), 9-Shot. Interval: 5, 10 or 30 seconds. Timelapse: Regular, or Motion with up to 5 camera positions. Video: Auto, Slow Motion (1080p, 100 fps)"},
 {"id": "v-shutter", "n": "Shutter/Record button", "p": 18, "what": "Takes a photo in photo mode, and records video in video mode."},
 {"id": "v-param", "n": "Camera parameters", "p": 18, "what": "Choose the shooting mode, ISO, shutter speed and exposure value."},
 {"id": "v-play", "n": "Playback", "p": 18, "what": "Shows the photos and videos on the micro SD card."},
 {"id": "v-zoom", "n": "Zoom button", "p": 18, "what": "Tap T to zoom in and W to zoom out."},
 {"id": "v-rec", "n": "Recording status bar", "p": 18, "what": "Shows how long you have been recording, how much time is left, and the level of the microphone."},
 {"id": "v-set", "n": "Settings", "p": 18, "what": "Settings of the camera, the gimbal and the app. See the last tab."},
 {"id": "v-gim", "n": "Gimbal functions", "p": 19, "what": "Center the camera, Lock Mode and Selfie Mode, and the settings for how the gimbal moves. See the last tab."},
 {"id": "v-cam", "n": "Camera quick settings", "p": 20, "what": "A shorter way to the video resolution, photo format, photo color, white balance, style (sharpness, saturation, contrast) and the level of the microphone."},
 {"id": "v-home", "n": "Home", "p": 20, "what": "Goes to the home screen of the app."},
 {"id": "v-drag", "n": "Point the camera on the screen", "p": 20, "what": "Hold a finger on the picture until a blue circle appears. Drag the circle, and the camera turns with it. DJI calls this Drag Focus."}]},
{"n":"Settings in DJI GO","c":"v-set","view":true,"hot":"v-set","items":[
 {"id": "g-cap", "n": "Camera: Video Caption", "p": 18, "what": "Makes an .srt file next to the video, with the information that was on the screen."},
 {"id": "g-tl", "n": "Camera: Timelapse Format", "p": 18, "what": "JPEG+Video keeps the photos of a timelapse as well as the video."},
 {"id": "g-af", "n": "Camera: Anti-Flicker", "p": 18, "what": "Choose the mains frequency of your country, so that lights do not flicker in the picture."},
 {"id": "g-idx", "n": "Camera: File Index Mode", "p": 18, "what": "How files are numbered on a card.", "opts": "Reset: from the lowest free number. Continuous: on from the last file"},
 {"id": "g-prof", "n": "Gimbal: Profiles", "p": 18, "what": "How quickly the gimbal reacts.", "opts": "Fast, Medium, Slow, or your own in C1 and C2"},
 {"id": "g-smooth", "n": "Gimbal: SmoothTrack Settings", "p": [18, 19], "what": "Set for pan and tilt separately. Speed: how fast the camera catches up with the handle. Deadband: a larger one means you have to move the handle further before the camera follows. Acceleration: how closely the camera follows.", "opts": "Speed, Deadband, Acceleration"},
 {"id": "g-joy", "n": "Gimbal: Joystick Settings", "p": 19, "what": "Smoothing: how gently the gimbal stops, where a small value makes it stop abruptly. Speed: how fast the joystick moves the camera. Control Direction: with Free, you can tilt and pan at the same time.", "opts": "Smoothing, Speed, Control Direction, Invert Left/Right, Invert Up/Down"},
 {"id": "g-hor", "n": "Gimbal: Horizontal Calibration", "p": 19, "what": "Use this when the horizon is not level. You set a positive or negative value."},
 {"id": "g-auto", "n": "Gimbal: Auto Calibration", "p": 19, "what": "Use this when the picture drifts. Hold the Osmo+ still and upright."},
 {"id": "g-reset", "n": "Gimbal: Reset Gimbal", "p": 19, "what": "Puts the gimbal settings back to the default."},
 {"id": "g-gen", "n": "General Settings", "p": 19, "what": "Change the Wi-Fi password and clear the video cache."},
 {"id": "g-live", "n": "Livestream", "p": 19, "what": "Livestreams to YouTube Live."},
 {"id": "g-scene", "n": "Scene Mode", "p": 19, "what": "Sets how fast the camera follows the handle. Sport Mode is faster, Walk Mode is slower.", "opts": "Sport Mode, Walk Mode", "hot": "v-gim"},
 {"id": "g-tilt", "n": "Tilt Axis Lock", "p": 19, "what": "Keeps the tilt at the angle it has now.", "hot": "v-gim"},
 {"id": "g-zst", "n": "Zoom Adjusted SmoothTrack", "p": [19, 20], "what": "Changes the speed of SmoothTrack with the zoom.", "hot": "v-gim"},
 {"id": "g-focus", "n": "Focus when Gimbal stops", "p": 20, "what": "Focuses again when the gimbal has stopped moving.", "hot": "v-gim"},
 {"id": "g-att", "n": "Set Gimbal Attitude", "p": 20, "what": "Sets the tilt and pan angle by hand.", "hot": "v-gim"}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
