/* AK-HC5000 camera menu. Source: operating instructions VQT5M26A-10(E), p. 38-73. Structure, options and factory settings follow the manual; explanations are our own words. */
window.UC_MENUS=[
{"n":"DISPLAY SETUP","p":41,"what":"Everything you see in the viewfinder.","subs":[
{"n":"MARKER","p":41,"items":[
{"n":"FOCUS ASSIST SW","p":41,"what":"Turns focus assist on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"FOCUS ASSIST MODE","p":41,"what":"Decides how focus assist ends: when you press the switch again, or by itself after a set time.","opts":"SW, INSTANT","def":"SW"},
{"n":"CANCEL TIME","p":41,"what":"How long focus assist stays on when the mode is INSTANT.","at":"FOCUS ASSIST MODE","opts":"1sec, 3sec, 5sec, 10sec, 20sec","def":"5sec"},
{"n":"FOCUS ASSIST","p":41,"what":"The kinds of focus assist are set in the lines below."},
{"n":"IN RED SW","p":41,"what":"Turns IN RED on or off.","at":"FOCUS ASSIST","opts":"OFF, ON","def":"OFF"},
{"n":"IN RED COLOR","p":41,"what":"The colour for IN RED.","at":"FOCUS ASSIST","opts":"RED, GREEN, BLUE, WHITE","def":"RED"},
{"n":"SQUARE SW","p":41,"what":"Turns SQUARE on or off.","at":"FOCUS ASSIST","opts":"OFF, ON","def":"OFF"},
{"n":"SQUARE COLOR","p":41,"what":"The colour for the SQUARE.","at":"FOCUS ASSIST","opts":"RED, GREEN","def":"GREEN"},
{"n":"BAR SW","p":41,"what":"Turns BAR on or off.","at":"FOCUS ASSIST","opts":"OFF, ON","def":"OFF"},
{"n":"MAG SW","p":41,"what":"Turns magnification on or off.","at":"FOCUS ASSIST","opts":"OFF, ON","def":"OFF"},
{"n":"ZEBRA","p":41,"what":"Turns luminance zebra on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"ZEBRA1 LEVEL","p":41,"what":"The level of the luminance zebra 1.","at":"ZEBRA","opts":"0%…109%","def":"80%"},
{"n":"ZEBRA2 LEVEL","p":41,"what":"The level of the luminance zebra 2.","at":"ZEBRA","opts":"0%…109%","def":"100%"},
{"n":"ZEBRA PATTERN","p":41,"what":"The pattern of the luminance zebra.","at":"ZEBRA","opts":"1, 1+2, SPOT","def":"1"},
{"n":"FRAME LEVEL SWITCH","p":41,"what":"Turns on the level shown outside the frame marker.","opts":"OFF, ON","def":"OFF"},
{"n":"FRAME LEVEL","p":41,"what":"How strong the level outside the frame marker is.","at":"FRAME LEVEL SWITCH","opts":"0…31","def":"31"},
{"n":"FRAME MARK SWITCH","p":41,"what":"Shows or hides the frame marker.","opts":"OFF, ON","def":"OFF"},
{"n":"FRAME SIG","p":41,"what":"The aspect ratio of the frame marker.","opts":"4:3, 13:9, 14:9, 15:9, 16:9, CINEMA, VISTA","def":"4:3"},
{"n":"SAFETY MARK1 SWITCH","p":41,"what":"Shows or hides the safety marker 1.","opts":"OFF, ON","def":"OFF"},
{"n":"SAFETY MARK1","p":41,"what":"The aspect ratio of safety marker 1.","opts":"16:9, 15:9, 14:9, 13:9, 4:3","def":"16:9"},
{"n":"SAFETY AREA1","p":41,"what":"The size of safety area 1.","opts":"80%…100%","def":"80%"},
{"n":"SAFETY MARK2 SWITCH","p":42,"what":"Shows or hides the safety marker 2.","opts":"OFF, ON","def":"OFF"},
{"n":"SAFETY MARK2","p":42,"what":"The aspect ratio of safety marker 2.","opts":"16:9, 15:9, 14:9, 13:9, 4:3","def":"4:3"},
{"n":"SAFETY AREA2","p":42,"what":"The size of safety marker 2.","opts":"80%…100%","def":"93%"},
{"n":"EFFECTIVE AREA MARK","p":42,"what":"Shows or hides the effective area marker.","opts":"OFF, ON","def":"OFF"},
{"n":"PF LENS AREA MARK","p":42,"what":"Shows or hides the auto focus area marker of the PF lens.","opts":"OFF, AUTO","def":"OFF"},
{"n":"CENTER MARK","p":42,"what":"Shows or hides the centre marker.","opts":"OFF, ON","def":"OFF"},
{"n":"CENTER MARK SELECT","p":42,"what":"The size of the centre marker.","at":"CENTER MARK","opts":"1…8","def":"1"},
{"n":"LINE WIDTH","p":42,"what":"The thickness of the centre marker frame.","at":"CENTER MARK","opts":"1…3","def":"2"},
{"n":"MARKER LEVEL","p":42,"what":"Brightness of the markers and the text on screen.","opts":"50%…100%","def":"100%"},
{"n":"USER BOX","p":42,"what":"Shows or hides the user box.","opts":"OFF, ON","def":"OFF"},
{"n":"MEMORY SELECT","p":42,"what":"Which user box memory you are setting up.","at":"USER BOX","opts":"1, 2, 3","def":"1"},
{"n":"H POSITION","p":42,"what":"The horizontal position of the user box.","at":"USER BOX","opts":"−50…50","def":"0"},
{"n":"H OFFSET","p":42,"what":"Fine adjustment of the horizontal offset of the user box.","at":"USER BOX","opts":"−10…10","def":"0"},
{"n":"V POSITION","p":42,"what":"The vertical position of the user box.","at":"USER BOX","opts":"−50…50","def":"0"},
{"n":"V OFFSET","p":42,"what":"Fine adjustment of the vertical offset of the user box.","at":"USER BOX","opts":"−10…10","def":"0"},
{"n":"WIDTH","p":42,"what":"The width of the user box.","at":"USER BOX","opts":"0…100","def":"50"},
{"n":"HEIGHT","p":42,"what":"The height of the user box.","at":"USER BOX","opts":"0…100","def":"50"},
{"n":"BOX/CROSS","p":42,"what":"The shape of the user box.","at":"USER BOX","opts":"BOX, CROSS","def":"BOX"},
{"n":"EFFECT MEMORY1","p":42,"what":"Turns this user box memory on or off.","at":"USER BOX","opts":"OFF, ON","def":"OFF"},
{"n":"EFFECT MEMORY2","p":42,"what":"Turns this user box memory on or off.","at":"USER BOX","opts":"OFF, ON","def":"OFF"},
{"n":"EFFECT MEMORY3","p":42,"what":"Turns this user box memory on or off.","at":"USER BOX","opts":"OFF, ON","def":"OFF"}
]},
{"n":"VIEW FINDER DETAIL","p":42,"items":[
{"n":"VIEW FINDER DETAIL","p":42,"what":"The details of the viewfinder.","opts":"0…23","def":"7"},
{"n":"ZOOM LINK","p":42,"what":"Lets the viewfinder detail follow the zoom.","opts":"OFF, ON","def":"OFF"},
{"n":"ZOOM LINK LEVEL","p":43,"what":"How much detail is used when it follows the zoom.","opts":"1…5","def":"3"},
{"n":"HD PEAK FREQUENCY","p":43,"what":"The peak frequency of the return signal.","at":"RETURN SIGNAL","opts":"LOW, MID, HIGH","def":"LOW"},
{"n":"HD OFFSET GAIN","p":43,"what":"The detail offset gain of the return signal.","at":"RETURN SIGNAL","opts":"0…5","def":"0"},
{"n":"HD CRISP","p":43,"what":"The detail crisp level of the return signal.","at":"RETURN SIGNAL","opts":"0…63","def":"0"}
]},
{"n":"VIEW FINDER DISPLAY","p":43,"items":[
{"n":"F NUMBER","p":43,"what":"Shows or hides the iris (F value).","opts":"OFF, ON","def":"OFF","warn":"Only shown with a lens that sends its position to the camera."},
{"n":"ZOOM","p":43,"what":"Shows or hides the zoom position.","opts":"OFF, ON","def":"OFF","warn":"Only shown with a lens that sends its position to the camera."},
{"n":"FOCUS","p":43,"what":"Shows or hides the focus position.","opts":"OFF, ON","def":"OFF","warn":"Only shown with a lens that sends its position to the camera."},
{"n":"FOCUS CONDITION","p":43,"what":"Shows or hides the focus information.","opts":"OFF, ON","def":"OFF"},
{"n":"EXTENDER","p":43,"what":"Shows or hides the extender.","opts":"OFF, ON","def":"OFF"},
{"n":"FILTER","p":43,"what":"Shows or hides the filter position.","opts":"OFF, ON","def":"OFF"},
{"n":"MASTER GAIN","p":43,"what":"Shows or hides the master gain.","opts":"OFF, ON","def":"OFF"},
{"n":"OFFSET GAIN","p":43,"what":"Shows or hides the offset gain.","opts":"OFF, ON","def":"OFF"},
{"n":"SHUTTER","p":43,"what":"Shows or hides the electronic shutter.","opts":"OFF, ON","def":"OFF"},
{"n":"AUDIO LEVEL","p":43,"what":"Shows or hides the audio level (level meter).","opts":"OFF, ON","def":"OFF"},
{"n":"DIGITAL EXTENDER","p":43,"what":"Shows or hides the digital extender.","opts":"OFF, ON","def":"OFF"},
{"n":"WHITE CHANNEL","p":43,"what":"Shows or hides the white balance memory.","opts":"OFF, ON","def":"OFF"},
{"n":"DRS","p":43,"what":"Shows or hides the dynamic range stretcher.","opts":"OFF, ON","def":"OFF"},
{"n":"CAC","p":43,"what":"Shows or hides the chromatic aberration compensation (CAC).","opts":"OFF, ON","def":"OFF"},
{"n":"OPT LEVEL","p":43,"what":"Shows how strong the optical signal arriving at the camera is.","opts":"OFF, ON","def":"OFF"},
{"n":"RETURN SELECT","p":43,"what":"Shows or hides the return ID.","opts":"OFF, ON","def":"OFF"},
{"n":"STATUS","p":43,"what":"Shows a message when you select a function.","opts":"OFF, ON","def":"OFF"},
{"n":"STATUS(AUTO)","p":43,"what":"Shows a message when automatic white balance, black balance or setup starts or stops.","opts":"OFF, ON","def":"OFF"},
{"n":"SENSOR RATE","p":44,"what":"Shows or hides the sensor imaging rate.","opts":"OFF, ON","def":"OFF"},
{"n":"VOLTAGE","p":44,"what":"Shows or hides the power supply.","opts":"OFF, ON","def":"OFF"},
{"n":"SYSTEM MODE","p":44,"what":"Shows or hides the system frequency/resolution.","opts":"OFF, ON","def":"OFF"},
{"n":"FAN OFF","p":44,"what":"Shows when the fan is off.","opts":"OFF, ON","def":"OFF"},
{"n":"MONI OUT SIGNAL","p":44,"what":"Shows or hides the monitor output signal type.","opts":"OFF, ON","def":"OFF"},
{"n":"COLOR TEMP","p":44,"what":"Shows or hides the colour temperature.","opts":"OFF, ON","def":"OFF"},
{"n":"FBC","p":44,"what":"Shows or hides the flash band compensation.","opts":"OFF, ON","def":"OFF"},
{"n":"SHOOTING MODE","p":44,"what":"Shows or hides the sensitivity mode.","opts":"OFF, ON","def":"OFF"},
{"n":"LEVEL GAUGE","p":44,"what":"Shows or hides the level gauge, which shows how far the camera is tilted.","opts":"OFF, ON","def":"OFF"},
{"n":"MAG","p":44,"what":"Shows when the focus assist magnifier is on.","opts":"OFF, ON","def":"ON"},
{"n":"MENU DISP WARNING","p":44,"what":"Shows or hides the menu warning.","opts":"OFF, ON","def":"ON"},
{"n":"F DROP ADJUST","p":44,"what":"Shows or hides the F drop.","opts":"OFF, ON","def":"OFF"},
{"n":"HDR","p":44,"what":"Shows or hides the HDR status.","opts":"OFF, ON","def":"OFF"},
{"n":"CHARACTER SIZE","p":44,"what":"Chooses the character size for display on the viewfinder.","opts":"LARGE, SMALL","def":"SMALL"},
{"n":"DISPLAY TYPE","p":44,"what":"Normal viewfinder display, or display with a black frame.","opts":"NORMAL, FRAME","def":"NORMAL"}
]},
{"n":"MODE CHECK IND","p":44,"items":[
{"n":"AUDIO","p":44,"what":"Shows or hides the AUDIO page in the mode check.","opts":"OFF, ON","def":"ON"},
{"n":"USER SW STATUS","p":44,"what":"Shows or hides the USER SW STATUS page in the mode check.","opts":"OFF, ON","def":"ON"},
{"n":"!LED","p":44,"what":"Shows or hides the !LED page in the mode check.","opts":"OFF, ON","def":"ON"},
{"n":"SDI OUT","p":44,"what":"Shows or hides the SDI OUT page in the mode check.","opts":"OFF, ON","def":"ON"},
{"n":"CAC","p":44,"what":"Shows or hides the CAC page in the mode check.","opts":"OFF, ON","def":"ON"}
]},
{"n":"!LED","p":44,"note":"For each line set to ON, the !LED lamp in the viewfinder lights when that state occurs.","items":[
{"n":"GAMMA OFF","p":44,"what":"Lights the !LED lamp when gamma is disabled.","opts":"OFF, ON","def":"OFF"},
{"n":"SHUTTER","p":45,"what":"Lights the !LED lamp when the electronic shutter is enabled.","opts":"OFF, ON","def":"OFF"},
{"n":"EXTENDER","p":45,"what":"Lights the !LED lamp when the lens extender is enabled.","opts":"OFF, ON","def":"OFF"},
{"n":"FAN OFF","p":45,"what":"Lights the !LED lamp when the fan is off.","opts":"OFF, ON","def":"OFF"},
{"n":"MASTER GAIN","p":45,"what":"Lights the !LED lamp when the gain is other than 0 dB.","opts":"OFF, ON","def":"OFF"},
{"n":"BLACK GAMMA","p":45,"what":"Lights the !LED lamp when the black gamma is enabled.","opts":"OFF, ON","def":"OFF"},
{"n":"!LED MODE","p":45,"what":"Uses the !LED lamp of the front viewfinder as a yellow tally.","opts":"NORMAL, YELLOW TALLY","def":"NORMAL"}
]}
]},
{"n":"SWITCH MODE","p":45,"what":"What the switches do, with gain, iris, balance and shutter settings.","subs":[
{"n":"USER SWITCH","p":45,"items":[
{"n":"GRIP RET","p":45,"what":"What the grip RET switch does.","opts":"A, B, C, PTT","def":"A"},
{"n":"GRIP PTT","p":45,"what":"What the grip PTT switch does.","opts":"PTT, A, B, C","def":"PTT"},
{"n":"LENS VTR","p":45,"what":"What the VTR switch on the handy lens does.","opts":"A, B, C, PTT, D.EXT, INH","def":"B"},
{"n":"LENS RET1","p":45,"what":"What the RET1 switch on the standard lens does.","opts":"A, B, C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, LVL G RESET","def":"A"},
{"n":"LENS RET2","p":45,"what":"What the RET2 switch on the standard lens does.","opts":"A, B, C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, LVL G RESET","def":"B"},
{"n":"EXTERNAL RET1","p":45,"what":"What external return control switch 1 does.","opts":"A, B, C, D.EXT","def":"A"},
{"n":"EXTERNAL RET2","p":45,"what":"What external return control switch 2 does.","opts":"A, B, C, D.EXT","def":"B"},
{"n":"EXTERNAL RET3","p":45,"what":"What external return control switch 3 does.","opts":"A, B, C, D.EXT","def":"B"},
{"n":"USER SWITCH1","p":45,"what":"What the USER 1 switch does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, D.EXT, C.TEMP, ASSIST, CALL, LVL G RESET","def":"RETURN A"},
{"n":"USER SWITCH2","p":45,"what":"What the USER 2 switch does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, D.EXT, C.TEMP, ASSIST, CALL, LVL G RESET","def":"PTT"},
{"n":"USER SWITCH3","p":45,"what":"What the USER 3 switch does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, D.EXT, C.TEMP, ASSIST, CALL, LVL G RESET","def":"PTT"},
{"n":"USER SWITCH4","p":45,"what":"What the USER 4 switch does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, D.EXT, C.TEMP, ASSIST, CALL, LVL G RESET","def":"PTT"},
{"n":"USER B/U SWITCH1","p":45,"what":"What user switch 1 on the Build-up Unit does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, LVL G RESET","def":"LENS EXT"},
{"n":"USER B/U SWITCH2","p":46,"what":"What user switch 2 on the Build-up Unit does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, LVL G RESET","def":"CENTER"},
{"n":"USER B/U SWITCH3","p":46,"what":"What user switch 3 on the Build-up Unit does.","opts":"RETURN A, RETURN B, RETURN C, PTT, DISP, MARK OFF, LENS EXT, D.EXT, C.TEMP, CENTER, ASSIST, LVL G RESET","def":"PTT"}
]},
{"n":"GAIN SETTING","p":46,"items":[
{"n":"LOW GAIN","p":46,"what":"Gain used when the GAIN switch is at L.","opts":"−6dB…36dB; with SHOOTING MODE NORMAL: −3dB…36dB","def":"0dB","v":"−3dB…36dB"},
{"n":"OFFSET LOW GAIN","p":46,"what":"Fine step added to LOW GAIN.","opts":"−2.9dB…+2.9dB (0.1 dB step)","def":"0.0dB"},
{"n":"MID GAIN","p":46,"what":"Gain used when the GAIN switch is at M.","opts":"−6dB…36dB; with SHOOTING MODE NORMAL: −3dB…36dB","def":"9dB","v":"−3dB…36dB"},
{"n":"OFFSET MID GAIN","p":46,"what":"Fine step added to MID GAIN.","opts":"−2.9dB…+2.9dB (0.1 dB step)","def":"0.0dB"},
{"n":"HIGH GAIN","p":46,"what":"Gain used when the GAIN switch is at H.","opts":"−6dB…36dB; with SHOOTING MODE NORMAL: −3dB…36dB","def":"18dB","v":"−3dB…36dB"},
{"n":"OFFSET HIGH GAIN","p":46,"what":"Fine step added to HIGH GAIN.","opts":"−2.9dB…+2.9dB (0.1 dB step)","def":"0.0dB"}
]},
{"n":"IRIS","p":46,"items":[
{"n":"AUTO IRIS","p":46,"what":"Turns auto iris mode on or off.","opts":"OFF, ON","def":"ON (when the camera is used standalone), OFF (others)","d0":"ON"},
{"n":"WINDOW SELECT","p":46,"what":"Which part of the picture auto iris measures. The manual shows the four windows as drawings.","opts":"1, 2, 3, 4","def":"1"},
{"n":"IRIS LEVEL","p":46,"what":"The brightness auto iris aims for.","opts":"0…100","def":"50"},
{"n":"PEAK RATIO","p":46,"what":"How auto iris weighs the brightest parts against the average.","opts":"0…100","def":"50"},
{"n":"IRIS RANGE","p":46,"what":"How far the iris joystick can fine-tune the auto iris level.","opts":"NORMAL, (3/4), (2/4), (1/4)","def":"NORMAL"},
{"n":"IRIS SPEED","p":46,"what":"How fast auto iris reacts.","opts":"1…25","def":"15"},
{"n":"IRIS GAIN","p":46,"what":"Sets auto iris speed from the lens (LENS) or from this menu (CAM). The manual recommends LENS for normal use.","opts":"LENS, CAM","def":"LENS"},
{"n":"LENS EXT COMP SW","p":46,"what":"Compensates the automatic level when the lens extender is in use.","opts":"OFF, ON","def":"OFF"},
{"n":"EXTENDER1","p":47,"what":"The magnification of lens extender 1.","opts":"NONE, 0.1…9.9","def":"2.0"},
{"n":"LENS EXT COMP LEVEL","p":47,"what":"The iris compensation level when lens extender 1 is enabled.","opts":"−100…+100","def":"0"},
{"n":"EXTENDER2","p":47,"what":"The magnification of lens extender 2.","opts":"NONE, 0.1…9.9","def":"NONE"},
{"n":"LENS EXT COMP LEVEL","p":47,"what":"The iris compensation level when lens extender 2 is enabled.","opts":"−100…+100","def":"0"},
{"n":"EXTENDER3","p":47,"what":"The magnification of lens extender 3.","opts":"NONE, 0.1…9.9","def":"NONE"},
{"n":"LENS EXT COMP LEVEL","p":47,"what":"The iris compensation level when lens extender 3 is enabled.","opts":"−100…+100","def":"0"},
{"n":"EXTENDER4","p":47,"what":"The magnification of lens extender 4.","opts":"NONE, 0.1…9.9","def":"NONE"},
{"n":"LENS EXT COMP LEVEL","p":47,"what":"The iris compensation level when lens extender 4 is enabled.","opts":"−100…+100","def":"0"}
]},
{"n":"FBC SETTING","p":47,"items":[
{"n":"FBC","p":47,"what":"Turns flash band compensation on or off.","opts":"OFF, ON","def":"OFF"}
]},
{"n":"W/B BAL SETTING","p":47,"items":[
{"n":"W/B BAL SW","p":47,"what":"When the white balance switch works. NORMAL: only when the camera is used on its own. ALWAYS: at all times.","opts":"NORMAL, ALWAYS","def":"NORMAL"},
{"n":"ABB SW MODE","p":47,"what":"What the black balance side of the switch does.","opts":"NORMAL, PTT","def":"NORMAL"},
{"n":"ABB SET MODE","p":47,"what":"How automatic black balance works. The manual does not explain the two modes.","opts":"MODE1, MODE2","def":"MODE1","warn":"Not available in HDR mode."},
{"n":"AWB SET MODE","p":47,"what":"How automatic white balance works. The manual does not explain the two modes.","opts":"MODE1, MODE2","def":"MODE1"},
{"n":"SHOCKLESS WB SW","p":47,"what":"Makes the picture change smoothly when the colour temperature changes.","opts":"OFF, ON","def":"OFF"},
{"n":"SHOCKLESS WB SPEED","p":47,"what":"How fast that smooth change is.","at":"SHOCKLESS WB SW","opts":"1…5","def":"4"}
]},
{"n":"SHUTTER SPEED","p":47,"items":[
{"n":"SHUTTER SW","p":47,"what":"Turns the electronic shutter on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"SHUTTER MODE","p":47,"what":"Uses either the fixed SHUTTER SPEED or the SYNCHRO SCAN frequency.","opts":"SHUTTER, SYNCHRO","def":"SHUTTER"},
{"n":"SHUTTER SPEED","p":48,"what":"The fixed speed used when SHUTTER MODE is SHUTTER.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"1/100"},
{"n":"SYNCHRO SCAN","p":48,"what":"The frequency used when SHUTTER MODE is SYNCHRO.","opts":"59.94i/59.94p mode: 61.7Hz…6130Hz; 29.97p mode: 30.9Hz…2600Hz; 23.98p mode: 24.7Hz…2880Hz; 50i/50p mode: 51.5Hz…6250Hz; 25p mode: 25.7Hz…3130Hz; 240fps mode: 240Hz…6130Hz; 200fps mode: 200Hz…6250Hz","v":"61.7Hz…6130Hz","def":"61.7Hz"}
]},
{"n":"SHUTTER SELECT","p":48,"items":[
{"n":"SHUTTER OFF BY ROP","p":48,"what":"Allows or blocks the shutter mode from the ROP.","opts":"ENABLE, DISABLE","def":"DISABLE"},
{"n":"POSITION1","p":48,"what":"The shutter speed of POSITION1.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/100; 50i/50p mode: 1/60; 29.97p mode: 1/60; 25p mode: 1/50; 23.98p mode: 1/48; 200fps/240fps mode: 1/250","d0":"1/100"},
{"n":"POSITION2","p":49,"what":"The shutter speed of POSITION2.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/120; 50i/50p mode: 1/100; 29.97p mode: 1/120; 25p mode: 1/100; 23.98p mode: 1/120; 200fps/240fps mode: 1/250","d0":"1/120"},
{"n":"POSITION3","p":49,"what":"The shutter speed of POSITION3.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/125; 50i/50p mode: 1/125; 29.97p mode: 1/125; 25p mode: 1/125; 23.98p mode: 1/125; 200fps/240fps mode: 1/250","d0":"1/125"},
{"n":"POSITION4","p":49,"what":"The shutter speed of POSITION4.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/250; 50i/50p mode: 1/250; 29.97p mode: 1/250; 25p mode: 1/250; 23.98p mode: 1/250; 200fps/240fps mode: 1/250","d0":"1/250"},
{"n":"POSITION5","p":49,"what":"The shutter speed of POSITION5.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/500; 50i/50p mode: 1/500; 29.97p mode: 1/500; 25p mode: 1/500; 23.98p mode: 1/500; 200fps/240fps mode: 1/250","d0":"1/500"},
{"n":"POSITION6","p":50,"what":"The shutter speed of POSITION6.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/1000; 50i/50p mode: 1/1000; 29.97p mode: 1/1000; 25p mode: 1/1000; 23.98p mode: 1/1000; 200fps/240fps mode: 1/250","d0":"1/1000"},
{"n":"POSITION7","p":50,"what":"The shutter speed of POSITION7.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/1500; 50i/50p mode: 1/1500; 29.97p mode: 1/1500; 25p mode: 1/1500; 23.98p mode: 1/1500; 200fps/240fps mode: 1/250","d0":"1/1500"},
{"n":"POSITION8","p":50,"what":"The shutter speed of POSITION8.","opts":"59.94i/59.94p mode: 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 50i/50p mode: 1/60, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 29.97p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 25p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 23.98p mode: 1/48, 1/50, 1/60, 1/96, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000; 200fps/240fps mode: 1/250, 1/500, 1/1000, 1/1500, 1/2000","v":"1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/1500, 1/2000","def":"59.94i/59.94p mode: 1/2000; 50i/50p mode: 1/2000; 29.97p mode: 1/2000; 25p mode: 1/2000; 23.98p mode: 1/2000; 200fps/240fps mode: 1/250","d0":"1/2000"}
]},
{"n":"SHUTTER POSITION","p":50,"items":[
{"n":"POSITION1","p":50,"what":"Turns POSITION1 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION2","p":50,"what":"Turns POSITION2 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION3","p":50,"what":"Turns POSITION3 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION4","p":50,"what":"Turns POSITION4 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION5","p":51,"what":"Turns POSITION5 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION6","p":51,"what":"Turns POSITION6 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION7","p":51,"what":"Turns POSITION7 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"POSITION8","p":51,"what":"Turns POSITION8 settings of the shutter position on or off.","opts":"OFF, ON","def":"ON"},
{"n":"SHUTTER SELECT BY ROP","p":51,"what":"SELECT makes the ROP follow the POSITION1 to POSITION8 choices.","opts":"FULL, SELECT","def":"SELECT"}
]}
]},
{"n":"RETURN SETTING","p":51,"what":"The return switch and the names of the return pictures.","subs":[
{"n":"","p":51,"items":[
{"n":"RETURN MODE","p":51,"what":"How the RET switch behaves. The manual does not explain the three modes.","opts":"NORM, TOGGLE, BOX","def":"NORM"},
{"n":"RETURN C","p":51,"what":"Which return picture is return C.","at":"RETURN SELECT","opts":"RETURN1, RETURN2, RETURN3, RETURN4","def":"RETURN1"},
{"n":"RETURN1 ID","p":51,"what":"The name of return video 1, up to 5 characters.","def":"RET1."},
{"n":"RETURN2 ID","p":51,"what":"The name of return video 2, up to 5 characters.","def":"RET2."},
{"n":"RETURN3 ID","p":51,"what":"The name of return video 3, up to 5 characters.","def":"RET3."},
{"n":"RETURN4 ID","p":51,"what":"The name of return video 4, up to 5 characters.","def":"RET4."}
]}
]},
{"n":"INTERCOM SETTING","p":51,"what":"Levels and mixing for the headsets.","subs":[
{"n":"INTERCOM1","p":51,"items":[
{"n":"MIC TYPE","p":51,"what":"Chooses the type of the intercom 1 microphone.","at":"INCOM1 TALK SETTING","opts":"DYN, ECM, CBN","def":"DYN"},
{"n":"MIC POWER","p":51,"what":"The on/off for the power supply to the intercom 1 microphone.","at":"INCOM1 TALK SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"MIC GAIN","p":51,"what":"The volume of the intercom 1 microphone.","at":"INCOM1 TALK SETTING","opts":"−12dB…12dB","def":"0dB"},
{"n":"SIDE TONE","p":51,"what":"The volume of the intercom 1 microphone side tone.","at":"INCOM1 TALK SETTING","opts":"OFF, −36dB…0dB (3 dB step)","def":"−6dB"},
{"n":"INCOM1 TO CCU","p":51,"what":"Choose whether to transmit the intercom 1 microphone audio to the CCU.","at":"INCOM1 TALK SETTING","opts":"OFF, ON","def":"ON"},
{"n":"OUTPUT GAIN","p":51,"what":"The gain of the intercom 1 audio output.","at":"INCOM1 RECEIVE SETTING","opts":"NORMAL, BOOST","def":"NORMAL"},
{"n":"OUTPUT CH","p":51,"what":"How the two intercom channels are placed on the output.","at":"INCOM1 RECEIVE SETTING","opts":"CH1/CH2, CH2/CH1","def":"CH1/CH2"},
{"n":"PGM1 MIX","p":51,"what":"Adds PGM1 to the intercom 1 CH1 output.","at":"INCOM1 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":51,"what":"Adds PGM2 to the intercom 1 CH1 output.","at":"INCOM1 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"CRANE INCOM MIX","p":51,"what":"Adds crane intercom to the intercom 1 CH1 output.","at":"INCOM1 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"INCOM2 MIX / CLEAR COM MIX","p":52,"what":"Adds intercom 2 (or Clear-Com) to the intercom 1 CH1 output.","at":"INCOM1 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"ENG MIX","p":52,"what":"Adds ENG to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"PROD MIX","p":52,"what":"Adds PROD to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"PGM1 MIX","p":52,"what":"Adds PGM1 to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":52,"what":"Adds PGM2 to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"CRANE INCOM MIX","p":52,"what":"Adds crane intercom to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"INCOM2 MIX / CLEAR COM MIX","p":52,"what":"Adds intercom 2 (or Clear-Com) to the intercom 1 CH2 output.","at":"INCOM1 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"}
]},
{"n":"INTERCOM2","p":52,"note":"Not shown when Clear-Com is connected.","items":[
{"n":"MIC TYPE","p":52,"what":"Chooses the type of the intercom 2 microphone.","at":"INCOM2 TALK SETTING","opts":"DYN, ECM, CBN","def":"DYN"},
{"n":"MIC POWER","p":52,"what":"The on/off for the power supply to the intercom 2 microphone.","at":"INCOM2 TALK SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"MIC GAIN","p":52,"what":"The volume of the intercom 2 microphone.","at":"INCOM2 TALK SETTING","opts":"−12dB…+12dB","def":"0dB"},
{"n":"SIDE TONE","p":52,"what":"The volume of the intercom 2 microphone side tone.","at":"INCOM2 TALK SETTING","opts":"OFF, −36dB…0dB","def":"−6dB"},
{"n":"INCOM2 TO CCU","p":52,"what":"Choose whether to transmit the intercom 2 microphone audio to the CCU.","at":"INCOM2 TALK SETTING","opts":"OFF, ON","def":"ON"},
{"n":"OUTPUT GAIN","p":52,"what":"The gain of the intercom 2 audio output.","at":"INCOM2 RECEIVE SETTING","opts":"NORMAL, BOOST","def":"NORMAL"},
{"n":"OUTPUT CH","p":52,"what":"How the two intercom channels are placed on the output.","at":"INCOM2 RECEIVE SETTING","opts":"CH1/CH2, CH2/CH1","def":"CH1/CH2"},
{"n":"PGM1 MIX","p":52,"what":"Adds PGM1 to the intercom 2 CH1 output.","at":"INCOM2 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":52,"what":"Adds PGM2 to the intercom 2 CH1 output.","at":"INCOM2 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"CRANE INCOM MIX","p":52,"what":"Adds crane intercom to the intercom 2 CH1 output.","at":"INCOM2 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"INCOM1 MIX","p":52,"what":"Adds intercom 1 to the intercom 2 CH1 output.","at":"INCOM2 RECEIVE CH1 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"ENG MIX","p":52,"what":"Adds ENG to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"PROD MIX","p":52,"what":"Adds PROD to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"PGM1 MIX","p":52,"what":"Adds PGM1 to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":53,"what":"Adds PGM2 to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"ON"},
{"n":"CRANE INCOM MIX","p":53,"what":"Adds crane intercom to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"INCOM1 MIX","p":53,"what":"Adds intercom 1 to the intercom 2 CH2 output.","at":"INCOM2 RECEIVE CH2 SETTING","opts":"OFF, ON","def":"OFF"}
]},
{"n":"STANDBY INTERCOM","p":53,"items":[
{"n":"INPUT LEVEL","p":53,"what":"The input signal level of the stand-by intercom.","at":"STBY INCOM SETTING","opts":"−36dB…+12dB","def":"0dB"},
{"n":"OUTPUT LEVEL","p":53,"what":"The output signal level of the stand-by intercom.","at":"STBY INCOM SETTING","opts":"−36dB…+12dB","def":"0dB"},
{"n":"CANCEL LEVEL","p":53,"what":"The input/output cancel signal level of the stand-by intercom.","at":"STBY INCOM SETTING","opts":"−20.0dB…+20.0dB (0.5 dB step)","def":"0.0dB"},
{"n":"STBY INCOM ON/OFF","p":53,"what":"Turns stand-by intercom on or off.","at":"STBY INCOM SETTING","opts":"OFF, ON","def":"ON"}
]},
{"n":"CRANE INTERCOM","p":53,"items":[
{"n":"INPUT LEVEL","p":53,"what":"The input volume of the crane intercom (connected to the EXT I/O terminal).","at":"CRANE INCOM SETTING","opts":"−36dB…+12dB","def":"0dB"},
{"n":"OUTPUT LEVEL","p":53,"what":"The output volume of the crane intercom (connected to the EXT I/O terminal).","at":"CRANE INCOM SETTING","opts":"−36dB…+12dB","def":"0dB"},
{"n":"SIDE TONE","p":53,"what":"The side tone volume of the crane intercom (connected to the EXT I/O terminal).","at":"CRANE INCOM SETTING","opts":"OFF, −36dB…0dB (3 dB step)","def":"−6dB"},
{"n":"ENG/PROD","p":53,"what":"Which line the crane intercom sound is on.","at":"CRANE INCOM SETTING","opts":"ENG, PROD, BOTH","def":"ENG"},
{"n":"CRANE TO CCU","p":53,"what":"Choose whether to output the crane intercom audio to the CCU.","at":"CRANE INCOM SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"PGM1 MIX","p":53,"what":"Adds PGM1 to the crane intercom output.","at":"CRANE INCOM OUTPUT SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":53,"what":"Adds PGM2 to the crane intercom output.","at":"CRANE INCOM OUTPUT SETTING","opts":"OFF, ON","def":"ON"},
{"n":"INCOM1 MIX","p":53,"what":"Adds intercom 1 to the crane intercom output.","at":"CRANE INCOM OUTPUT SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"INCOM2 MIX / CLEAR COM MIX","p":53,"what":"Adds intercom 2 (or Clear-Com) to the crane intercom output.","at":"CRANE INCOM OUTPUT SETTING","opts":"OFF, ON","def":"OFF"}
]},
{"n":"CLEAR COM","p":53,"note":"Not shown when intercom 2 is connected.","items":[
{"n":"INPUT LEVEL","p":53,"what":"The input volume of Clear-Com.","at":"CLEAR COM SETTING","opts":"−36dB…+12dB","def":"0dB"},
{"n":"CANCEL LEVEL","p":53,"what":"The input/output cancel signal level of Clear-Com.","at":"CLEAR COM SETTING","opts":"−20.0dB…+20.0dB (0.5 dB step)","def":"0.0dB"},
{"n":"SIDE TONE","p":53,"what":"The side tone volume of Clear-Com.","at":"CLEAR COM SETTING","opts":"OFF, −36dB…0dB (3 dB step)","def":"−6dB"},
{"n":"CLEAR COM TO CCU","p":54,"what":"Choose whether to output the Clear-Com audio to the CCU.","at":"CLEAR COM SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM1 MIX","p":54,"what":"Adds PGM1 to the Clear-Com output.","at":"CLEAR COM OUTPUT SETTING","opts":"OFF, ON","def":"ON"},
{"n":"PGM2 MIX","p":54,"what":"Adds PGM2 to the Clear-Com output.","at":"CLEAR COM OUTPUT SETTING","opts":"OFF, ON","def":"ON"},
{"n":"INCOM1 MIX","p":54,"what":"Adds intercom 1 to the Clear-Com output.","at":"CLEAR COM OUTPUT SETTING","opts":"OFF, ON","def":"OFF"},
{"n":"CRANE INCOM MIX","p":54,"what":"Adds crane intercom to the Clear-Com output.","at":"CLEAR COM OUTPUT SETTING","opts":"OFF, ON","def":"OFF"}
]},
{"n":"EAR PHONES SETTING","p":54,"items":[
{"n":"LCH OUTPUT SELECT","p":54,"what":"The audio signal output to the L channel of the earphones.","opts":"INCOM1(CH1), INCOM2(CH1) (for Clear-Com option: CLEAR COM), INCOM1/2 MIX(CH1) (for Clear-Com option: INCOM1(CH1)/CLEAR COM MIX), PGM1, PGM2, PGM1/PGM2 MIX, MIC1, OFF","def":"INCOM1(CH1)"},
{"n":"RCH OUTPUT SELECT","p":54,"what":"The audio signal output to the R channel of the earphones.","opts":"INCOM1(CH2), INCOM2(CH2) (for Clear-Com option: CLEAR COM), INCOM1/2 MIX(CH2) (for Clear-Com option: INCOM1(CH2)/CLEAR COM MIX), PGM1, PGM2, PGM1/PGM2 MIX, MIC2, OFF","def":"INCOM1(CH2)"},
{"n":"LCH MONITOR LEVEL","p":54,"what":"The monitor output level for the L channel of the earphones.","opts":"−40dB…+12dB","def":"0dB"},
{"n":"RCH MONITOR LEVEL","p":54,"what":"The monitor output level for the R channel of the earphones.","opts":"−40dB…+12dB","def":"0dB"}
]},
{"n":"PGM OUTPUT","p":54,"items":[
{"n":"PGM OUTPUT SELECT","p":54,"what":"Which sound goes to the PGM OUT connector.","opts":"PGM1, PGM2, PGM1/PGM2, ENG, PROD, ENG/PROD, CRANE","def":"PGM1","warn":"Only available with the PGM option."},
{"n":"PGM OUTPUT LEVEL","p":54,"what":"Level of the PGM OUT connector.","opts":"−36dB…+12dB","def":"0dB","warn":"Only available with the PGM option."}
]},
{"n":"LEVEL/PGM1/PGM2 VR SETTING","p":54,"items":[
{"n":"INTERCOM1 PGM1 VR","p":54,"what":"The audio signal to be controlled by the PGM1 dial of INTERCOM1.","opts":"ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM2 (for Clear-Com option: CLEAR COM)","def":"PGM1"},
{"n":"INTERCOM1 PGM2 VR","p":54,"what":"The audio signal to be controlled by the PGM2 dial of INTERCOM1.","opts":"ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM2 (for Clear-Com option: CLEAR COM)","def":"PGM2"},
{"n":"INTERCOM2 PGM1 VR","p":54,"what":"The audio signal to be controlled by the PGM1 dial of INTERCOM2.","opts":"ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM1","def":"PGM1"},
{"n":"INTERCOM2 PGM2 VR","p":54,"what":"The audio signal to be controlled by the PGM2 dial of INTERCOM2.","opts":"ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM1","def":"PGM2"},
{"n":"VR MIN MODE","p":54,"what":"What happens at the lowest dial position: silence (MUTE) or the lowest level (MIN GAIN).","opts":"MUTE, MIN GAIN","def":"MUTE"},
{"n":"B/U INTERCOM LEVEL","p":54,"what":"Which intercom sound the intercom level on the Build-up Unit sets.","opts":"OFF, INCOM1, INCOM2 (for Clear-Com option: CLEAR COM), INCOM1/INCOM2 (for Clear-Com option: INCOM1/CLEAR COM)","def":"OFF"}
]},
{"n":"OPT INTERCOM INPUT SETTING","p":55,"items":[
{"n":"OPT ENG INPUT LEVEL","p":55,"what":"The input level of the ENG audio signal sent from the CCU to the camera.","opts":"−36dB…+12dB","def":"0dB"},
{"n":"OPT PROD INPUT LEVEL","p":55,"what":"The input level of the PROD audio signal sent from the CCU to the camera.","opts":"−36dB…+12dB","def":"0dB"},
{"n":"OPT PGM1 INPUT LEVEL","p":55,"what":"The input level of the PGM1 audio signal sent from the CCU to the camera.","opts":"−36dB…+12dB","def":"0dB"},
{"n":"OPT PGM2 INPUT LEVEL","p":55,"what":"The input level of the PGM2 audio signal sent from the CCU to the camera.","opts":"−36dB…+12dB","def":"0dB"}
]}
]},
{"n":"MIC SETTING","p":55,"what":"Microphone and line levels.","subs":[
{"n":"","p":55,"items":[
{"n":"MIC1 GAIN","p":55,"what":"The gain when there is a microphone input to the MIC 1 terminal.","opts":"60dB, 40dB, 20dB","def":"60dB"},
{"n":"MIC1 LINE INPUT LEVEL","p":55,"what":"The input level when there is a line input to the MIC 1 terminal.","opts":"0dB, +4dB","def":"0dB"},
{"n":"MIC1 AMP","p":55,"what":"The level of the input to the MIC 1 terminal.","opts":"−20dB…+20dB","def":"0dB"},
{"n":"MIC2 GAIN","p":55,"what":"The gain when there is a microphone input to the MIC 2 terminal.","opts":"60dB, 40dB, 20dB","def":"60dB"},
{"n":"MIC2 LINE INPUT LEVEL","p":55,"what":"The input level when there is a line input to the MIC 2 terminal.","opts":"0dB, +4dB","def":"0dB"},
{"n":"MIC2 AMP","p":55,"what":"The level of the input to the MIC 2 terminal.","opts":"−20dB…+20dB","def":"0dB"},
{"n":"MIC2 INPUT SELECT","p":55,"what":"Which signal feeds microphone channel 2. Only available with the PGM option.","opts":"FRONT MIC, OFF","def":"OFF"},
{"n":"FRONT MIC POWER","p":55,"what":"48 V phantom power for the microphone on the front MIC connector.","opts":"ON, OFF","def":"OFF"}
]}
]},
{"n":"PAINT","p":55,"what":"The look of the picture.","subs":[
{"n":"PAINT SWITCH","p":55,"items":[
{"n":"BLACK SHADING","p":55,"what":"Turns black shading (saw-toothed waveform or parabolic waveform) on or off.","opts":"OFF, ON","def":"ON"},
{"n":"WHITE SHADING","p":55,"what":"Turns white shading (saw-toothed waveform or parabolic waveform) on or off.","opts":"OFF, ON","def":"ON"},
{"n":"FLARE","p":55,"what":"Turns flare on or off.","opts":"OFF, ON","def":"ON"},
{"n":"GAMMA","p":55,"what":"Turns gamma on or off.","opts":"OFF, ON","def":"ON"},
{"n":"BLACK GAMMA","p":55,"what":"Turns black gamma on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"KNEE","p":55,"what":"Turns knee on or off.","opts":"OFF, ON","def":"ON"},
{"n":"WHITE CLIP","p":55,"what":"Turns white clips on or off.","opts":"OFF, ON","def":"ON"},
{"n":"DRS SW","p":56,"what":"Dynamic range stretcher on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"DETAIL","p":56,"what":"Turns detail on or off.","opts":"OFF, ON","def":"ON"},
{"n":"SKIN TONE DETAIL","p":56,"what":"Turns skin tone detail on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"MATRIX","p":56,"what":"Turns matrix (linear matrix/12-axis colour correction) on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"LINEAR MATRIX","p":56,"what":"Turns linear matrix on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"COLOR CORRECT","p":56,"what":"Turns 12-axis colour correction on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"PRESET MATRIX","p":56,"what":"The preset matrix.","opts":"NORM, EBU, NTSC","def":"NORM"}
]},
{"n":"BLACK SHADING","p":56,"items":[
{"n":"CORRECT","p":56,"what":"Turns black shading (saw-toothed waveform or parabolic waveform) correction on or off.","opts":"OFF, ON","def":"ON"},
{"n":"H SAW R","p":56,"what":"Black shading for red from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H SAW G","p":56,"what":"Black shading for green from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H SAW B","p":56,"what":"Black shading for blue from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA R","p":56,"what":"Black shading for red from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA G","p":56,"what":"Black shading for green from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA B","p":56,"what":"Black shading for blue from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW R","p":56,"what":"Black shading for red from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW G","p":56,"what":"Black shading for green from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW B","p":56,"what":"Black shading for blue from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA R","p":56,"what":"Black shading for red from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA G","p":56,"what":"Black shading for green from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA B","p":56,"what":"Black shading for blue from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"}
]},
{"n":"PEDESTAL","p":56,"items":[
{"n":"MASTER PEDESTAL","p":56,"what":"The overall black level.","opts":"relative value display: −99…99; absolute value display: −5.6%…58.4%","v":"−99…99","def":"0 / 0%","d0":"0"},
{"n":"R PEDESTAL","p":57,"what":"Red correction added to the master pedestal.","opts":"−800…+800","def":"0"},
{"n":"G PEDESTAL","p":57,"what":"Green correction added to the master pedestal.","opts":"−800…+800","def":"0"},
{"n":"B PEDESTAL","p":57,"what":"Blue correction added to the master pedestal.","opts":"−800…+800","def":"0"},
{"n":"PEDESTAL OFFSET","p":57,"what":"ON keeps your red, green and blue pedestal values after an automatic black balance. OFF sets them back to 0.","opts":"ON, OFF","def":"OFF"},
{"n":"MASTER PEDESTAL ABS DISP SWITCH","p":57,"what":"Shows MASTER PEDESTAL as an absolute value (ON) or a relative value (OFF).","opts":"ON, OFF","def":"OFF","warn":"Not available in HDR mode."},
{"n":"MASTER PEDESTAL RANGE","p":57,"what":"WIDE doubles how far the master pedestal can move.","opts":"NORMAL, WIDE","def":"NORMAL"}
]},
{"n":"CHROMA","p":57,"items":[
{"n":"CHROMA LEVEL SWITCH","p":57,"what":"Turns the colour strength adjustment on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"CHROMA LEVEL","p":57,"what":"How strong the colours are.","opts":"−100%…+40%","def":"0%"}
]},
{"n":"COLOR TEMP SETTING","p":57,"items":[
{"n":"COLOR TEMP PRE SWITCH","p":57,"what":"Turns colour temperature adjustment on or off.","at":"COLOR TEMP PRESET","opts":"OFF, ON","def":"OFF"},
{"n":"COLOR TEMP","p":57,"what":"Colour temperature used when COLOR TEMP PRE SWITCH is ON.","at":"COLOR TEMP PRESET","opts":"CC filter 3200K: 2000K…15000K; CC filter 4300K: 2300K…99999K; CC filter 6300K: 2700K…99999K","def":"3200K","v":"2000K…15000K"},
{"n":"R GAIN","p":57,"what":"Red correction added to the colour temperature.","at":"COLOR TEMP PRESET","opts":"−400…+400","def":"0"},
{"n":"B GAIN","p":57,"what":"Blue correction added to the colour temperature.","at":"COLOR TEMP PRESET","opts":"−400…+400","def":"0"},
{"n":"G AXIS","p":57,"what":"Green correction added to the colour temperature.","at":"COLOR TEMP PRESET","opts":"−400…+400","def":"0"},
{"n":"COLOR TEMP ACH/ BCH","p":57,"what":"Colour temperature for the A and B positions of the WHITE BAL switch. With the camera on a system, only A can be set."},
{"n":"COLOR TEMP ACH","p":57,"what":"Colour temperature used when the WHITE BAL switch is A.","at":"COLOR TEMP ACH/ BCH","opts":"CC filter 3200K: 2000K…15000K; CC filter 4300K: 2300K…99999K; CC filter 6300K: 2700K…99999K","def":"3200K","v":"2000K…15000K"},
{"n":"R GAIN ACH","p":57,"what":"Red correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"B GAIN ACH","p":57,"what":"Blue correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"G AXIS ACH","p":57,"what":"Green correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"COLOR TEMP BCH","p":58,"what":"Colour temperature used when the WHITE BAL switch is B.","at":"COLOR TEMP ACH/ BCH","opts":"CC filter 3200K: 2000K…15000K; CC filter 4300K: 2300K…99999K; CC filter 6300K: 2700K…99999K","def":"3200K","v":"2000K…15000K"},
{"n":"R GAIN BCH","p":58,"what":"Red correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"B GAIN BCH","p":58,"what":"Blue correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"G AXIS BCH","p":58,"what":"Green correction added to the colour temperature.","at":"COLOR TEMP ACH/ BCH","opts":"−400…+400","def":"0"},
{"n":"COLOR TEMP","p":58,"what":"The colour temperature a user button set to C.TEMP calls up.","at":"COLOR TEMP USER SW","opts":"CC filter 3200K: 2000K…15000K; CC filter 4300K: 2300K…99999K; CC filter 6300K: 2700K…99999K","def":"3200K","v":"2000K…15000K"},
{"n":"R GAIN","p":58,"what":"Red correction added to the colour temperature.","at":"COLOR TEMP USER SW","opts":"−400…+400","def":"0"},
{"n":"B GAIN","p":58,"what":"Blue correction added to the colour temperature.","at":"COLOR TEMP USER SW","opts":"−400…+400","def":"0"},
{"n":"G AXIS","p":58,"what":"Green correction added to the colour temperature.","at":"COLOR TEMP USER SW","opts":"−400…+400","def":"0"}
]},
{"n":"RGB GAIN CONTROL SETTING","p":58,"items":[
{"n":"RGB GAIN ABS DISP SWITCH","p":58,"what":"Shows the A and B gains as absolute values.","opts":"OFF, ON","def":"OFF"},
{"n":"G GAIN REL CONTROL SWITCH","p":58,"what":"Turns relative control of the green gain on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"R GAIN","p":58,"what":"The preset value of red gain.","at":"RGB GAIN PRESET","opts":"−1000…+1000","def":"0"},
{"n":"G GAIN","p":58,"what":"The preset value of green gain.","at":"RGB GAIN PRESET","opts":"−1000…+1000","def":"0"},
{"n":"B GAIN","p":58,"what":"The preset value of blue gain.","at":"RGB GAIN PRESET","opts":"−1000…+1000","def":"0"},
{"n":"RGB GAIN ACH/BCH","p":58,"what":"Red, green and blue gain for white balance A and B. With a CCU connected, only the A values can be set."},
{"n":"R GAIN ACH","p":58,"what":"Red correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"G GAIN ACH","p":58,"what":"Green correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"B GAIN ACH","p":58,"what":"Blue correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"GAIN OFFSET ACH","p":58,"what":"ON keeps the A gains during an automatic white balance. OFF sets them back to 0.","at":"RGB GAIN ACH/BCH","opts":"ON, OFF","def":"OFF"},
{"n":"R GAIN BCH","p":58,"what":"Red correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"G GAIN BCH","p":58,"what":"Green correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"B GAIN BCH","p":58,"what":"Blue correction added to the gain.","at":"RGB GAIN ACH/BCH","opts":"−1000…+1000","def":"0"},
{"n":"GAIN OFFSET BCH","p":59,"what":"ON keeps the B gains during an automatic white balance. OFF sets them back to 0.","at":"RGB GAIN ACH/BCH","opts":"ON, OFF","def":"OFF"}
]},
{"n":"WHITE SHADING","p":59,"items":[
{"n":"CORRECT","p":59,"what":"Turns white shading (saw-toothed waveform or parabolic waveform) correction on or off.","opts":"OFF, ON","def":"ON"},
{"n":"H SAW R","p":59,"what":"White shading for red from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H SAW G","p":59,"what":"White shading for green from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H SAW B","p":59,"what":"White shading for blue from side to side, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA R","p":59,"what":"White shading for red from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA G","p":59,"what":"White shading for green from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"H PARA B","p":59,"what":"White shading for blue from side to side, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW R","p":59,"what":"White shading for red from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW G","p":59,"what":"White shading for green from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V SAW B","p":59,"what":"White shading for blue from top to bottom, with a sawtooth correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA R","p":59,"what":"White shading for red from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA G","p":59,"what":"White shading for green from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"},
{"n":"V PARA B","p":59,"what":"White shading for blue from top to bottom, with a parabolic correction curve.","opts":"−100…+100","def":"0"}
]},
{"n":"FLARE","p":59,"items":[
{"n":"FLARE","p":59,"what":"Turns flare correction on or off.","opts":"OFF, ON","def":"ON"},
{"n":"MASTER FLARE","p":59,"what":"The master flare.","opts":"−100…+100","def":"0"},
{"n":"R FLARE","p":59,"what":"Red flare.","opts":"−100…+100","def":"0"},
{"n":"G FLARE","p":59,"what":"Green flare.","opts":"−100…+100","def":"0"},
{"n":"B FLARE","p":59,"what":"Blue flare.","opts":"−100…+100","def":"0"}
]},
{"n":"GAMMA/BLACK GAMMA","p":60,"items":[
{"n":"GAMMA","p":60,"what":"Turns gamma correction on or off.","opts":"OFF, ON","def":"ON","warn":"Not available in HDR mode."},
{"n":"GAMMA MODE SELECT","p":60,"what":"The type of gamma curve.","opts":"HD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM REC, VIDEO REC","def":"HD"},
{"n":"MASTER GAMMA","p":60,"what":"The overall shape of the gamma curve.","opts":"with GAMMA MODE SELECT HD: 0.150…0.750 (0.0020 step); with GAMMA MODE SELECT FILMLIKE1/FILMLIKE2/FILMLIKE3: 0.3000…0.7500 (0.0025 step); with GAMMA MODE SELECT FILM REC/VIDEO REC: 0.150…0.750 (0.0020 step); with MAIN MENU→PAINT→DRS→DRS ON: 0.150…0.750 (0.0020 step)","v":"0.150…0.750 (0.0020 step)","def":"0.450"},
{"n":"R GAMMA","p":60,"what":"Gamma characteristic for red, relative to the master gamma.","opts":"−75…+75","def":"0"},
{"n":"B GAMMA","p":60,"what":"Gamma characteristic for blue, relative to the master gamma.","opts":"−75…+75","def":"0"},
{"n":"BLACK STRETCH LEVEL","p":60,"what":"Where the gamma stretch sits. Only with FILM REC.","opts":"0%…30%","def":"0%"},
{"n":"DYNAMIC LEVEL","p":60,"what":"The dynamic range. Only with FILM REC.","opts":"200%, 300%, 400%, 500%","def":"500%"},
{"n":"KNEE POINT","p":60,"what":"The knee point. Only with VIDEO REC.","opts":"30…90","def":"30"},
{"n":"KNEE SLOPE","p":60,"what":"The knee slope. Only with VIDEO REC.","opts":"150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%, 550%, 600%","def":"150%"},
{"n":"BLACK GAMMA","p":60,"what":"Turns black gamma on or off.","opts":"OFF, ON","def":"OFF","warn":"Not available while DRS is on."},
{"n":"MASTER BLACK GAMMA","p":60,"what":"The gamma curve close to black.","opts":"−48…+48","def":"0"},
{"n":"R BLACK GAMMA","p":60,"what":"Red gamma close to black, relative to the master.","opts":"−20…+20","def":"0"},
{"n":"B BLACK GAMMA","p":60,"what":"Blue gamma close to black, relative to the master.","opts":"−20…+20","def":"0"},
{"n":"INITIAL GAMMA","p":60,"what":"How steep the gamma curve starts.","opts":"with GAMMA MODE SELECT HD: 4.0/4.5/5.0; with GAMMA MODE SELECT FILMLIKE1/FILMLIKE2/FILMLIKE3: 4.5 (fixed); with GAMMA MODE SELECT FILM REC/VIDEO REC: 4.5 (fixed)","v":"4.0/4.5/5.0","def":"4.5"}
]},
{"n":"KNEE","p":61,"items":[
{"n":"KNEE","p":61,"what":"Turns knee on or off.","opts":"OFF, ON","def":"ON","warn":"Not available in HDR mode."},
{"n":"KNEE MASTER POINT","p":61,"what":"The level where the knee starts.","at":"KNEE","opts":"080.00%…110.00% (0.25% step)","def":"95.00%"},
{"n":"KNEE R POINT","p":61,"what":"Knee point for red, relative to KNEE MASTER POINT.","at":"KNEE","opts":"−25.00…25.00% (0.25% step)","def":"0.00%"},
{"n":"KNEE B POINT","p":61,"what":"Knee point for blue, relative to KNEE MASTER POINT.","at":"KNEE","opts":"−25.00…25.00% (0.25% step)","def":"0.00%"},
{"n":"KNEE MASTER SLOPE","p":61,"what":"How steep the knee is.","at":"KNEE","opts":"00…199","def":"130"},
{"n":"KNEE R SLOPE","p":61,"what":"Knee slope for red, relative to KNEE MASTER SLOPE.","at":"KNEE","opts":"−99…+99","def":"0"},
{"n":"KNEE B SLOPE","p":61,"what":"Knee slope for blue, relative to KNEE MASTER SLOPE.","at":"KNEE","opts":"−99…+99","def":"0"}
]},
{"n":"WHITE CLIP","p":61,"items":[
{"n":"WHITE CLIP","p":61,"what":"Turns white clip on or off.","opts":"OFF, ON","def":"ON","warn":"Not available in HDR mode."},
{"n":"MASTER WHITE CLIP LEVEL","p":61,"what":"The level where white is cut off.","opts":"80%…109%","def":"109%"},
{"n":"R WHITE CLIP LEVEL","p":61,"what":"Red clip level, relative to MASTER WHITE CLIP LEVEL.","opts":"−15%…+15%","def":"0%"},
{"n":"B WHITE CLIP LEVEL","p":61,"what":"Blue clip level, relative to MASTER WHITE CLIP LEVEL.","opts":"−15%…+15%","def":"0%"},
{"n":"HI-COLOR","p":61,"what":"Improves colours in very bright areas.","opts":"OFF, ON","def":"OFF"},
{"n":"HI-COLOR LEVEL","p":61,"what":"How far HI-COLOR extends the colour range.","opts":"1…32","def":"32"}
]},
{"n":"DRS","p":61,"items":[
{"n":"DRS","p":61,"what":"Dynamic range stretcher. ON adjusts the contrast automatically.","opts":"OFF, ON","def":"OFF","warn":"Not available in HDR mode."},
{"n":"EFFECT DEPTH","p":61,"what":"How strongly DRS compresses bright areas. Higher is stronger.","opts":"1…5","def":"5"}
]},
{"n":"DETAIL SETTING","p":61,"items":[
{"n":"DETAIL","p":61,"what":"Turns all detail functions on or off.","opts":"OFF, ON","def":"ON"},
{"n":"MASTER DETAIL","p":61,"what":"The overall amount of detail.","opts":"−31…+31","def":"0"},
{"n":"H DETAIL LEVEL","p":61,"what":"The correction level of the horizontal detail.","opts":"00…63","def":"15"},
{"n":"V DETAIL LEVEL","p":62,"what":"The correction level of the vertical detail.","opts":"00…63","def":"20"},
{"n":"PEAK FREQUENCY","p":62,"what":"The peak frequency of the horizontal detail.","opts":"12.4MHz, 12.5MHz, 12.7MHz, 12.9MHz, 13.0MHz, 13.3MHz, 13.6MHz, 13.9MHz, 14.2MHz, 14.6MHz, 15.0MHz, 15.5MHz, 16.1MHz, 16.7MHz, 17.3MHz, 18.3MHz, 18.6MHz, 18.8MHz, 19.0MHz, 19.2MHz, 19.5MHz, 19.9MHz, 20.3MHz, 20.9MHz, 21.5MHz, 22.4MHz, 23.6MHz, 25.4MHz, 28.6MHz, 37.1MHz","def":"19.0MHz"},
{"n":"V DETAIL FREQUENCY","p":62,"what":"The vertical detail frequency.","opts":"00…31","def":"18"},
{"n":"CRISP","p":62,"what":"How much noise is removed from the detail signal.","opts":"00…63","def":"0"},
{"n":"DETAIL GAIN(+)","p":62,"what":"The detail level in the + (upward) direction.","opts":"−31…+31","def":"0"},
{"n":"DETAIL GAIN(−)","p":62,"what":"The detail level in the − (downward) direction.","opts":"−31…+31","def":"0"},
{"n":"DETAIL CLIP+","p":62,"what":"Limits detail to reduce the glare that too much of it causes.","opts":"00…63","def":"0"},
{"n":"DETAIL CLIP−","p":62,"what":"Sets how far the undershoot at detail edges goes.","opts":"00…63","def":"0"},
{"n":"DETAIL SOURCE","p":62,"what":"The mix of red, green and blue that detail is made from.","opts":"(G+R)/2, (G+B)/2, (2G+B+R)/4, (3G+R)/4, R, G","def":"(G+R)/2"},
{"n":"KNEE APERTURE LEVEL","p":62,"what":"The knee aperture level.","opts":"00…39","def":"5","warn":"Not available in HDR mode."},
{"n":"DETAIL KNEE","p":62,"what":"Detail in the knee area.","opts":"00…15","def":"0"},
{"n":"LEVEL DEPENDENT SWITCH","p":62,"what":"Turns off detail in dark areas.","opts":"OFF, ON","def":"OFF","warn":"Not available in HDR mode."},
{"n":"LEVEL DEPENDENT","p":62,"what":"The level at which dark-area detail is removed.","opts":"00…15","def":"8"},
{"n":"DARK DETAIL SWITCH","p":62,"what":"Emphasises detail in dark areas.","opts":"OFF, ON","def":"OFF","warn":"Not available in HDR mode."},
{"n":"DARK DETAIL","p":62,"what":"How much dark-area detail is emphasised.","opts":"00…7","def":"3"}
]},
{"n":"SKIN TONE DETAIL SETTING","p":62,"items":[
{"n":"SKIN TONE DETAIL","p":62,"what":"Turns skin tone detail on or off.","opts":"OFF, ON","def":"OFF","warn":"Not available while DETAIL is off."},
{"n":"SKIN GET","p":62,"what":"YES reads the colour under the cursor and uses it as the skin tone.","opts":"NO, YES"},
{"n":"MEMORY SELECT","p":62,"what":"Which skin tone table you are working on.","at":"SKIN GET","opts":"A, B, C","def":"A"},
{"n":"CURSOR","p":62,"what":"Shows the box cursor in the picture.","at":"SKIN GET","opts":"OFF, ON","def":"OFF"},
{"n":"H POSITION","p":62,"what":"The horizontal position of the cursor.","at":"SKIN GET","opts":"0%…100% (0.25% step)","def":"50%"},
{"n":"V POSITION","p":62,"what":"The vertical position of the cursor.","at":"SKIN GET","opts":"0%…100% (0.25% step)","def":"50%"},
{"n":"ZEBRA","p":63,"what":"Turns zebra display on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"ZEBRA EFFECT MEMORY","p":63,"what":"Which skin tone tables the zebra shows.","at":"ZEBRA","opts":"A, B, C, A+B, A+C, B+C, A+B+C","def":"A+B+C"},
{"n":"SKIN TONE EFFECT MEMORY","p":63,"what":"Which skin tone tables the effect uses.","opts":"A, B, C, A+B, A+C, B+C, A+B+C","def":"A+B+C"},
{"n":"SKIN TONE CRISP","p":63,"what":"How much detail the skin tone area gets.","opts":"−63…+63","def":"+63"},
{"n":"I CENTER","p":63,"what":"Centre of the skin tone area on the I axis.","opts":"0…255","def":"33"},
{"n":"I WIDTH","p":63,"what":"Width of the skin tone area on the I axis.","opts":"0…255","def":"10"},
{"n":"Q WIDTH","p":63,"what":"Width of the skin tone area on the Q axis.","opts":"0…255","def":"28"},
{"n":"Q PHASE","p":63,"what":"Rotates the skin tone area relative to the Q axis.","opts":"0…359","def":"89"}
]},
{"n":"LINEAR MATRIX","p":63,"items":[
{"n":"PRESET MATRIX","p":63,"what":"The preset matrix.","opts":"NORM, EBU, NTSC","def":"NORM"},
{"n":"MATRIX","p":63,"what":"Turns matrix on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"LINEAR MATRIX","p":63,"what":"Turns linear matrix on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"LINEAR TABLE","p":63,"what":"Chooses the table for linear matrix.","at":"LINEAR MATRIX","opts":"A, B","def":"A"},
{"n":"COLOR CORRECT","p":63,"what":"Turns 12-axis colour correction on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"COLOR CORRECT TABLE","p":63,"what":"Chooses the table for colour correction.","at":"COLOR CORRECT","opts":"A, B","def":"A"},
{"n":"MATRIX (R-G)_N","p":63,"what":"Red and green matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (R-G)_P","p":63,"what":"Red and green matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (R-B)_N","p":63,"what":"Red and blue matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (R-B)_P","p":63,"what":"Red and blue matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (G-R)_N","p":63,"what":"Green and red matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (G-R)_P","p":63,"what":"Green and red matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (G-B)_N","p":64,"what":"Green and blue matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (G-B)_P","p":64,"what":"Green and blue matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (B-R)_N","p":64,"what":"Blue and red matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (B-R)_P","p":64,"what":"Blue and red matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (B-G)_N","p":64,"what":"Blue and green matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."},
{"n":"MATRIX (B-G)_P","p":64,"what":"Blue and green matrix. The camera has separate _N and _P settings.","opts":"−31…+31","def":"0","warn":"Not available while MATRIX is off."}
]},
{"n":"COLOR CORRECTION","p":64,"items":[
{"n":"PRESET MATRIX","p":64,"what":"The preset matrix.","opts":"NORM, EBU, NTSC","def":"NORM"},
{"n":"MATRIX","p":64,"what":"Turns matrix on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"LINEAR MATRIX","p":64,"what":"Turns linear matrix on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"LINEAR TABLE","p":64,"what":"Chooses the table for linear matrix.","at":"LINEAR MATRIX","opts":"A, B","def":"A"},
{"n":"COLOR CORRECT","p":64,"what":"Turns 12-axis colour correction on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"COLOR CORRECT TABLE","p":64,"what":"Chooses the table for colour correction.","at":"COLOR CORRECT","opts":"A, B","def":"A"},
{"n":"G SAT","p":64,"what":"Colour strength of green.","opts":"−127…+126","def":"0"},
{"n":"G_CY SAT","p":64,"what":"Colour strength of the colours between green and cyan.","opts":"−127…+126","def":"0"},
{"n":"CY SAT","p":64,"what":"Colour strength of cyan.","opts":"−127…+126","def":"0"},
{"n":"CY_B SAT","p":64,"what":"Colour strength of the colours between cyan and blue.","opts":"−127…+126","def":"0"},
{"n":"B SAT","p":64,"what":"Colour strength of blue.","opts":"−127…+126","def":"0"},
{"n":"B_MG SAT","p":64,"what":"Colour strength of the colours between blue and magenta.","opts":"−127…+126","def":"0"},
{"n":"MG_SAT","p":64,"what":"Colour strength of magenta.","opts":"−127…+126","def":"0"},
{"n":"MG_R SAT","p":64,"what":"Colour strength of the colours between magenta and red.","opts":"−127…+126","def":"0"},
{"n":"R SAT","p":64,"what":"Colour strength of red.","opts":"−127…+126","def":"0"},
{"n":"R_YE SAT","p":65,"what":"Colour strength of the colours between red and yellow.","opts":"−127…+126","def":"0"},
{"n":"YE SAT","p":65,"what":"Colour strength of yellow.","opts":"−127…+126","def":"0"},
{"n":"YE_G SAT","p":65,"what":"Colour strength of the colours between yellow and green.","opts":"−127…+126","def":"0"},
{"n":"G PHASE","p":65,"what":"Hue of green.","opts":"−127…+127","def":"0"},
{"n":"G_CY PHASE","p":65,"what":"Hue of the colours between green and cyan.","opts":"−127…+127","def":"0"},
{"n":"CY PHASE","p":65,"what":"Hue of cyan.","opts":"−127…+127","def":"0"},
{"n":"CY_B PHASE","p":65,"what":"Hue of the colours between cyan and blue.","opts":"−127…+127","def":"0"},
{"n":"B PHASE","p":65,"what":"Hue of blue.","opts":"−127…+127","def":"0"},
{"n":"B_MG PHASE","p":65,"what":"Hue of the colours between blue and magenta.","opts":"−127…+127","def":"0"},
{"n":"MG_PHASE","p":65,"what":"Hue of magenta.","opts":"−127…+127","def":"0"},
{"n":"MG_R PHASE","p":65,"what":"Hue of the colours between magenta and red.","opts":"−127…+127","def":"0"},
{"n":"R PHASE","p":65,"what":"Hue of red.","opts":"−127…+127","def":"0"},
{"n":"R_YE PHASE","p":65,"what":"Hue of the colours between red and yellow.","opts":"−127…+127","def":"0"},
{"n":"YE PHASE","p":65,"what":"Hue of yellow.","opts":"−127…+127","def":"0"},
{"n":"YE_G PHASE","p":65,"what":"Hue of the colours between yellow and green.","opts":"−127…+127","def":"0"},
{"n":"COLOR CORRECTION GET","p":65,"what":"YES reads the colour under the cursor and jumps to the setting for that colour.","opts":"NO, YES"},
{"n":"CURSOR","p":65,"what":"Shows the box cursor in the picture.","at":"COLOR CORRECTION GET","opts":"OFF, ON","def":"OFF"},
{"n":"H POSITION","p":65,"what":"The horizontal position of the cursor.","at":"COLOR CORRECTION GET","opts":"0%…100% (0.25% step)","def":"50%"},
{"n":"V POSITION","p":65,"what":"The vertical position of the cursor.","at":"COLOR CORRECTION GET","opts":"0%…100% (0.25% step)","def":"50%"}
]},
{"n":"SKIN CORRECTION","p":65,"items":[
{"n":"SKIN AREA SW","p":65,"what":"Turns fine colour adjustment of the skin tone area on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"SKIN AREA TABLE","p":65,"what":"Chooses the table for the skin tone area.","opts":"A, B","def":"A"},
{"n":"SKIN AREA HUE","p":65,"what":"Fine adjustment of the hue of the skin tone area.","opts":"−127…+127","def":"0"},
{"n":"SKIN AREA TONE","p":65,"what":"Fine adjustment of the tone of the skin tone area.","opts":"−127…+126","def":"0"}
]},
{"n":"DNR","p":66,"items":[
{"n":"DNR SW","p":66,"what":"Turns noise reduction on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"DNR LEVEL","p":66,"what":"The level of noise reduction.","opts":"1…5","def":"3"}
]},
{"n":"SCENE FILE","p":66,"items":[
{"n":"MODE","p":66,"what":"Chooses the operation mode.","opts":"LOAD, STORE","def":"LOAD"},
{"n":"FILE NO.","p":66,"what":"The number of the file.","opts":"with MODE LOAD: OFF, 1…8; with MODE STORE: 1…8","v":"OFF, 1…8","def":"1"},
{"n":"FILE NAME","p":66,"what":"A name for the file, up to 15 characters.","def":"SCENE1"},
{"n":"EXECUTE","p":66,"what":"YES carries out the action set above.","opts":"NO, YES"}
]},
{"n":"ROP CONTROL","p":66,"items":[
{"n":"CONTROL ROTATION MODE","p":66,"what":"Rotation mode of the ROP controls. The manual does not explain the two modes.","opts":"MODE1, MODE2","def":"MODE2"}
]}
]},
{"n":"HDR-PAINT","p":66,"what":"Picture settings used with HDR.","subs":[
{"n":"","p":66,"items":[
{"n":"HLG MODE","p":66,"what":"HLG with fixed (FIX) or adjustable (VAR) settings.","opts":"FIX, VAR","def":"FIX"},
{"n":"SDR CONVERT MODE","p":66,"what":"Conversion to SDR with fixed (FIX) or adjustable (VAR) settings.","opts":"FIX, VAR","def":"FIX"}
]},
{"n":"GAMMA/BLACK GAMMA","p":66,"note":"Only when HLG MODE is VAR.","items":[
{"n":"BLACK GAMMA SW","p":66,"what":"Turns black gamma on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"MASTER BLACK GAMMA","p":66,"what":"The gamma curve close to black.","opts":"−32…+32","def":"0"},
{"n":"R BLACK GAMMA","p":66,"what":"Red gamma close to black, relative to the master.","opts":"−32…+32","def":"0"},
{"n":"B BLACK GAMMA","p":66,"what":"Blue gamma close to black, relative to the master.","opts":"−32…+32","def":"0"}
]},
{"n":"KNEE","p":66,"note":"Only when HLG MODE is VAR.","items":[
{"n":"KNEE SW","p":66,"what":"Turns knee on or off.","opts":"OFF, ON","def":"ON"},
{"n":"KNEE POINT","p":67,"what":"The knee point position.","at":"KNEE SW","opts":"60.00…100.00 (0.25 step)","def":"80.00"},
{"n":"KNEE SLOPE","p":67,"what":"The knee slope.","at":"KNEE SW","opts":"00…199","def":"130"}
]},
{"n":"SDR CONVERT","p":67,"note":"Only when SDR CONVERT MODE is VAR.","items":[
{"n":"GAIN","p":67,"what":"Gain of the SDR picture.","opts":"−12, −9, −6, −3, 0","def":"−6"},
{"n":"CLIP","p":67,"what":"Where the SDR picture is clipped.","opts":"LOW, MID, HIGH","def":"HIGH"}
]}
]},
{"n":"SYSTEM MODE","p":67,"what":"Format, colour, HDR and sensor settings.","subs":[
{"n":"","p":67,"items":[
{"n":"FORMAT","p":67,"what":"The resolution and frame rate the whole camera runs at. Not available for a short while after power-on, while the camera starts.","opts":"1080/59.94p, 1080/50p, 1080/29.97p, 1080/25p, 1080/23.98p, 1080/59.94p-240fps, 1080/50p-200fps","def":"1080/59.94p"},
{"n":"HDR SW","p":67,"what":"High dynamic range on or off.","opts":"OFF, ON","def":"OFF"},
{"n":"COLORIMETRY","p":67,"what":"Which standard is used to convert the picture to luminance and colour.","opts":"BT.709, BT.2020","def":"BT.709","warn":"Only while HDR SW is ON. While it is OFF, the setting is off and becomes BT.709.","at":"HDR SW"},
{"n":"SHOOTING MODE","p":67,"what":"NORMAL sensitivity or high sensitivity.","opts":"NORMAL, HIGH SENS","def":"NORMAL"},
{"n":"CABLE CONNECTION","p":67,"what":"The type of cable between the camera and the CCU. Set FIBER when the camera runs on external DC power together with a CCU.","opts":"HYBRID, FIBER","def":"HYBRID"}
]}
]},
{"n":"IN/OUT SELECT","p":67,"what":"What the connectors carry, plus tally and genlock.","subs":[
{"n":"","p":67,"items":[
{"n":"CALL TALLY","p":67,"what":"Which rear tally lamps light on a call: none, red (R), up tally (T) or both.","opts":"OFF, R, T, R&T","def":"OFF"},
{"n":"TALLY GUARD","p":67,"what":"Controls automatic white balance, black balance and setup while the tally is lit.","opts":"OFF, ON","def":"OFF"},
{"n":"HD-SDI1 OUT","p":67,"what":"The video output from the HD SDI1 terminal.","opts":"CAM, HD PROMPT","def":"CAM"},
{"n":"HD-SDI1 OUTPUT FORMAT","p":67,"what":"The signal format of the video output from the HD SDI1 terminal.","opts":"1080i, 1080P, 720P","def":"1080i"},
{"n":"HD-SDI1 OUTPUT ITEM","p":67,"what":"What text appears on HD SDI1: only the menu, or everything shown in the viewfinder.","opts":"MENU ONLY, STATUS","def":"MENU ONLY"},
{"n":"HD-SDI1 CHAR","p":67,"what":"Choose whether to superimpose characters on images output from the HD SDI1 terminal.","opts":"OFF, ON","def":"OFF","warn":"Not available when the output format is 720P."},
{"n":"HD-SDI1 CHAR SIZE","p":68,"what":"The size of the characters superimposed on images output from the HD SDI1 terminal.","opts":"LARGE, SMALL","def":"SMALL"},
{"n":"HD-SDI1 3G-SDI","p":68,"what":"The output format when the video output from the HD SDI1 terminal is in 3G format.","opts":"LEVEL-A, LEVEL-B","def":"LEVEL-A"},
{"n":"HD-SDI2 OUT","p":68,"what":"The video output from the HD SDI2 terminal.","opts":"CAM, VF, RET, RET1, RET2, RET3, RET4","def":"VF"},
{"n":"HD-SDI2 OUTPUT FORMAT","p":68,"what":"The signal format of the video output from the HD SDI2 terminal.","opts":"1080i, 1080P, 720P","def":"1080i","warn":"Selectable only when HD-SDI2 OUT is CAM."},
{"n":"HD-SDI2 OUTPUT ITEM","p":68,"what":"What text appears on HD SDI2: only the menu, or everything shown in the viewfinder.","opts":"MENU ONLY, STATUS","def":"MENU ONLY"},
{"n":"HD-SDI2 CHAR","p":68,"what":"Choose whether to superimpose characters on images output from the HD SDI2 terminal.","opts":"OFF, ON","def":"OFF","warn":"Not available when the output format is 720P."},
{"n":"HD-SDI2 CHAR SIZE","p":68,"what":"The size of the characters superimposed on images output from the HD SDI2 terminal.","opts":"LARGE, SMALL","def":"SMALL"},
{"n":"HD-SDI2 3G-SDI","p":68,"what":"The output format when the video output from the HD SDI2 terminal is in 3G format.","opts":"LEVEL-A, LEVEL-B","def":"LEVEL-A"},
{"n":"HD-SDI2 POWER","p":68,"what":"SAVE turns off the power of the HD SDI2 output.","opts":"ACTIVE, SAVE","def":"ACTIVE"},
{"n":"AUX I/O","p":68,"what":"Uses AUX as the prompter 2 output or as the HD trunk input.","opts":"PMT2 OUT, HD TRUNK","def":"PMT2 OUT"},
{"n":"VF OUT","p":68,"what":"Which signal the VF connector sends to the viewfinder.","warn":"The manual prints ENC as the factory setting, although ENC is not in its own list of choices.","opts":"Y/C, R, G, B, NAM","def":"ENC"},
{"n":"TRUNK1","p":68,"what":"The serial interface standard of the TRUNK terminal.","opts":"RS422, RS232C","def":"RS422"},
{"n":"TRUNK2","p":68,"what":"The serial interface standard of the TRUNK terminal.","opts":"RS422, RS232C","def":"RS422"},
{"n":"BACK LIGHT","p":68,"what":"Brightness of the backlight.","opts":"1…70","def":"20"},
{"n":"LAN","p":68,"what":"What the LAN connector is used for.","opts":"TRUNK, PC","def":"PC"},
{"n":"B/U LENS","p":68,"what":"The lens type on the Build-up Unit.","opts":"PORTABLE, BOX","def":"BOX"},
{"n":"T-BAR CONNECT","p":68,"what":"Tells the camera whether a T-BAR unit is connected.","opts":"OFF, ON","def":"OFF"},
{"n":"LENS I/F","p":68,"what":"How the lens communicates with the camera.","opts":"ANALOG, SERIAL","def":"SERIAL"},
{"n":"CAM ID CHARACTER","p":68,"what":"The name of the camera.","at":"DISPLAY STATUS/BAR OSD"},
{"n":"H PHASE-COARSE","p":68,"what":"Coarse adjustment of the horizontal sync phase.","at":"GEN-LOCK","opts":"−5…+5","def":"0"},
{"n":"H PHASE-FINE","p":68,"what":"Fine adjustment of the horizontal sync phase.","at":"GEN-LOCK","opts":"−100…+100","def":"0"}
]}
]},
{"n":"AUTO SET UP","p":69,"what":"Automatic adjustment of gamma, black balance and white balance in one go. Not available in HDR mode.","subs":[
{"n":"","p":69,"items":[
{"n":"FILTER","p":69,"what":"Which ND filter automatic setup uses.","opts":"REF, CURRENT","def":"REF"},
{"n":"SETUP MODE","p":69,"what":"Full or easy automatic setup.","opts":"FULL, EASY","def":"FULL"},
{"n":"REFERENCE FILE","p":69,"what":"The file automatic setup uses as its target.","opts":"FACTORY, USER1, USER2, USER3, REF1, REF2, REF3","def":"FACTORY"},
{"n":"MASTER PEDESTAL TARGET","p":69,"what":"The master pedestal automatic setup aims for.","opts":"0.0%…7.5%","def":"3.0%"},
{"n":"AUTO SET UP EXECUTE","p":69,"what":"YES carries out the action set above.","opts":"NO, YES"}
]}
]},
{"n":"NETWORK SETUP","p":69,"what":"Network addresses and ports. Not available for a short while after power-on, while the camera starts.","subs":[
{"n":"","p":69,"items":[
{"n":"IP ADDRESS","p":69,"what":"The IP address.","def":"192.168.0.30"},
{"n":"SUBNET MASK","p":69,"what":"The subnet mask.","def":"255.255.255.0"},
{"n":"DEFAULT GATEWAY","p":69,"what":"The default gateway.","def":"192.168.0.1"},
{"n":"HTTP PORT","p":69,"what":"The port you use to reach the camera from a web browser.","opts":"1…65535","def":"80"},
{"n":"ROP PORT","p":69,"what":"The port for the ROP.","opts":"49152, 49200…49299","def":"49152"},
{"n":"SET EXCUTE","p":69,"what":"YES carries out the action set above.","opts":"NO, YES"},
{"n":"MAC ADDRESS","p":69,"what":"Shows the MAC address. It cannot be changed."}
]}
]},
{"n":"FILE","p":69,"what":"Save and load settings, in the camera or on an SD card.","subs":[
{"n":"SD CARD","p":69,"note":"Not available for a short while after power-on, while the camera starts.","items":[
{"n":"MODE","p":69,"what":"Chooses the operation mode.","opts":"FORMAT, LOAD, STORE","def":"LOAD"},
{"n":"FILE SEL","p":69,"what":"Which kind of file you are saving or loading.","opts":"ALL, ALL SCENE, ALL USER, ALL LENS, SCENE, USER, LENS","def":"SCENE"},
{"n":"FILE NO.","p":69,"what":"The number of the file.","opts":"Scene file: CURRENT, 1…8; User file: 1…3; Lens file: 1…32","v":"CURRENT, 1…8","def":"1"},
{"n":"FILE NAME","p":69,"what":"A name for the file, up to 15 characters.","def":"SCENE1"},
{"n":"SD FILE NO.","p":69,"what":"The number of the file on the SD card.","opts":"1…100","def":"1"},
{"n":"EXECUTE","p":69,"what":"YES carries out the action set above.","opts":"NO, YES"}
]},
{"n":"SCENE FILE","p":70,"items":[
{"n":"MODE","p":70,"what":"Chooses the operation mode.","opts":"LOAD, STORE","def":"LOAD"},
{"n":"FILE NO.","p":70,"what":"The number of the file.","opts":"with MODE LOAD: OFF, 1…8; with MODE STORE: 1…8","v":"OFF, 1…8","def":"with MODE LOAD: OFF; with MODE STORE: 1","d0":"OFF"},
{"n":"FILE NAME","p":70,"what":"A name for the file, up to 15 characters.","def":"SCENE1"},
{"n":"EXECUTE","p":70,"what":"YES carries out the action set above.","opts":"NO, YES"}
]},
{"n":"USER FILE","p":70,"items":[
{"n":"MODE","p":70,"what":"Chooses the operation mode.","opts":"LOAD, STORE","def":"LOAD"},
{"n":"FILE NO.","p":70,"what":"The number of the file.","opts":"1, 2, 3","def":"1"},
{"n":"FILE NAME","p":70,"what":"A name for the file, up to 15 characters.","def":"USER1"},
{"n":"EXECUTE","p":70,"what":"YES carries out the action set above.","opts":"NO, YES"}
]},
{"n":"REFERENCE FILE","p":70,"items":[
{"n":"MODE","p":70,"what":"Chooses the operation mode.","opts":"LOAD, STORE","def":"LOAD"},
{"n":"FILE NO.","p":70,"what":"The number of the file.","opts":"1, 2, 3","def":"1"},
{"n":"FILE NAME","p":70,"what":"A name for the file, up to 15 characters.","def":"REFERENCE1"},
{"n":"EXECUTE","p":70,"what":"YES carries out the action set above.","opts":"NO, YES"}
]},
{"n":"CAC FILE","p":70,"note":"Not available for a short while after power-on, while the camera starts.","items":[
{"n":"CARD FILE SELECT","p":70,"what":"The CAC file on the SD card.","opts":"1…100","def":"1"},
{"n":"READ","p":70,"what":"Loads the CAC file.","opts":"NO, YES"},
{"n":"DELETE","p":70,"what":"Deletes the CAC file from the SD card.","opts":"NO, YES"}
]}
]},
{"n":"MAINTENANCE","p":70,"what":"Lens files, black shading, fan, clock, resets and firmware update.","subs":[
{"n":"CAC ADJUST","p":70,"note":"Not available for a short while after power-on, while the camera starts.","items":[
{"n":"CAC CONTROL","p":70,"what":"Corrects the colour fringes of the lens (chromatic aberration compensation).","opts":"OFF, ON","def":"ON"},
{"n":"CAC FILE DELETE","p":71,"what":"Deletes the chosen CAC file.","opts":"YES, NO"},
{"n":"CAC FILE NUMBER","p":71,"what":"The CAC file to use.","opts":"1…32","def":"1"}
]},
{"n":"LENS FILE ADJUST","p":71,"items":[
{"n":"LENS FILE SW","p":71,"what":"Turns the lens file on or off.","at":"LENS FILE ADJUST","opts":"OFF, ON","def":"OFF"},
{"n":"LENS FILE MODE","p":71,"what":"Chooses the operation mode.","at":"LENS FILE ADJUST","opts":"LOAD, STORE, CANCEL","def":"LOAD"},
{"n":"FILE NO.","p":71,"what":"The number of the file.","at":"LENS FILE ADJUST","opts":"with LENS FILE MODE LOAD: 1…32; with LENS FILE MODE STORE: 1…32","v":"1…32","def":"1"},
{"n":"FILE NAME","p":71,"what":"A name for the file, up to 15 characters.","at":"LENS FILE ADJUST","def":"LENS FILE 1"},
{"n":"EXECUTE","p":71,"what":"YES carries out the action set above.","at":"LENS FILE ADJUST","opts":"NO, YES"},
{"n":"FLARE R","p":71,"what":"Red flare stored in the chosen lens file.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"FLARE G","p":71,"what":"Green flare stored in the chosen lens file.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"FLARE B","p":71,"what":"Blue flare stored in the chosen lens file.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"GAIN R","p":71,"what":"Red gain stored in the chosen lens file.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"GAIN B","p":71,"what":"Blue gain stored in the chosen lens file.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H SAW R","p":71,"what":"White shading for red from side to side, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H SAW G","p":71,"what":"White shading for green from side to side, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H SAW B","p":71,"what":"White shading for blue from side to side, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H PARA R","p":71,"what":"White shading for red from side to side, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H PARA G","p":71,"what":"White shading for green from side to side, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W H PARA B","p":71,"what":"White shading for blue from side to side, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V SAW R","p":71,"what":"White shading for red from top to bottom, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V SAW G","p":71,"what":"White shading for green from top to bottom, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V SAW B","p":71,"what":"White shading for blue from top to bottom, with a sawtooth correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V PARA R","p":71,"what":"White shading for red from top to bottom, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V PARA G","p":71,"what":"White shading for green from top to bottom, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"W V PARA B","p":72,"what":"White shading for blue from top to bottom, with a parabolic correction curve.","at":"LENS FILE ADJUST","opts":"−100…+100","def":"0"},
{"n":"EXTENDER1","p":72,"what":"The magnification of lens extender 1.","at":"LENS FILE ADJUST","opts":"NONE, 0.1…9.9","def":"2.0"},
{"n":"EXTENDER2","p":72,"what":"The magnification of lens extender 2.","at":"LENS FILE ADJUST","opts":"NONE, 0.1…9.9","def":"NONE"},
{"n":"EXTENDER3","p":72,"what":"The magnification of lens extender 3.","at":"LENS FILE ADJUST","opts":"NONE, 0.1…9.9","def":"NONE"},
{"n":"EXTENDER4","p":72,"what":"The magnification of lens extender 4.","at":"LENS FILE ADJUST","opts":"NONE, 0.1…9.9","def":"NONE"}
]},
{"n":"F DROP ADJUST","p":72,"items":[
{"n":"F DROP RANGE","p":72,"what":"The value the camera uses to decide that the lens has F drop.","opts":"1…40","def":"10"}
]},
{"n":"BLACK SHADING","p":72,"items":[
{"n":"CORRECT","p":72,"what":"Turns automatic black shading correction on or off.","opts":"OFF, ON","def":"ON"},
{"n":"DETECTION","p":72,"what":"YES runs the automatic black shading correction.","opts":"NO, YES"},
{"n":"SAVE","p":72,"what":"YES: save the auto correction data.","opts":"NO, YES"},
{"n":"CLEAR","p":72,"what":"YES: clear the auto correction data.","opts":"NO, YES"}
]},
{"n":"FAN SETTING","p":72,"items":[
{"n":"FAN MODE","p":72,"what":"How hard the cooling fan works.","at":"FAN","opts":"NORMAL, SILENT, POWERFUL, OFF","def":"NORMAL"}
]},
{"n":"B/U LIGHT ADJUST","p":72,"items":[
{"n":"BOX SW(PUSH SW)","p":72,"what":"Brightness of the push switches of the Build-up Unit.","opts":"1…10","def":"5"},
{"n":"LED(POWER)","p":72,"what":"Brightness of the POWER lamp of the Build-up Unit.","opts":"1…10","def":"5"},
{"n":"LED(ND/CC)","p":72,"what":"Brightness of the ND and CC lamps of the Build-up Unit.","opts":"1…10","def":"5"},
{"n":"CAM NO.(REAR)","p":72,"what":"Brightness of the camera number on the rear of the Build-up Unit.","opts":"1…10","def":"5"},
{"n":"CAM NO.(FRONT)","p":72,"what":"Brightness of the camera number on the front of the Build-up Unit.","opts":"1…10","def":"5"}
]},
{"n":"DATE/TIME","p":72,"items":[
{"n":"PRESENT","p":72,"what":"Shows the present date and time."},
{"n":"DATE YY","p":73,"what":"The year.","opts":"15…99","def":"16"},
{"n":"DATE MM","p":73,"what":"The month.","opts":"01…12","def":"01"},
{"n":"DATE DD","p":73,"what":"The day.","opts":"01…31","def":"01"},
{"n":"TIME HH","p":73,"what":"The hour.","opts":"00…23","def":"00"},
{"n":"TIME MM","p":73,"what":"The minute.","opts":"00…59","def":"00"},
{"n":"SET EXECUTE","p":73,"what":"YES: save the configured details.","opts":"NO, YES"},
{"n":"RESET","p":73,"what":"YES: reset the settings.","opts":"NO, YES"}
]},
{"n":"INITIALIZE","p":73,"note":"Not available for a short while after power-on, while the camera starts.","items":[
{"n":"MENU INITIALIZE","p":73,"what":"Sets the main menu back to the factory settings.","opts":"YES, NO"},
{"n":"READ USER ALL DATA","p":73,"what":"Sets the main menu, scene files and user files back to the factory settings.","opts":"YES, NO"},
{"n":"READ FACTORY ALL DATA","p":73,"what":"As READ USER ALL DATA, and also resets values adjusted at the factory.","opts":"YES, NO"}
]},
{"n":"UPDATE","p":73,"items":[
{"n":"UPDATE","p":73,"what":"Installs new firmware from the update file on the SD card. The busy lamp and back tally lamp flash while it runs.","opts":"YES, NO","def":"NO"}
]}
]},
{"n":"DIAGNOSTIC","p":73,"what":"Firmware versions and hours of use.","subs":[
{"n":"VERSION","p":73,"items":[
{"n":"CAM MAIN","p":73,"what":"Shows the software version of the camera."},
{"n":"NETWORK","p":73,"what":"Shows the version of the network software."},
{"n":"ROM TABLE","p":73,"what":"Shows the version of the camera table."},
{"n":"CAM FPGA","p":73,"what":"Shows the FPGA version of the camera."},
{"n":"AVIO FPGA","p":73,"what":"Shows the version of AVIO FPGA."},
{"n":"INCOM FPGA","p":73,"what":"Shows the FPGA version of the intercom."},
{"n":"B/U","p":73,"what":"Shows the software version of the Build-up Unit. Only shown while the unit is connected."}
]},
{"n":"HOUR METER","p":73,"items":[
{"n":"HEAD","p":73,"what":"How long the camera has been switched on in total.","opts":"0000000…1193046"}
]}
]}
];
