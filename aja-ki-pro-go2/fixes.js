/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Ki Pro GO2 manual (PDF)", "https://www.aja.com/support/item-download/9951/AJA_Ki_Pro_GO2_Manual_v5.0r1.pdf", "version 5.0r1, March 2025"]], "items": [
{"id": "f1", "n": "WARNING Input Format Changed", "msg": 1, "p": [25], "do": [["The signal was lost or changed during a recording. The recording stops, unless the Loss of Video setting in the CONFIG menu is set to continue", ""]], "k": "signal lost record"},
{"id": "f2", "n": "WARNING No Video Input", "msg": 1, "p": [25], "do": [["There is no video at the selected input, so nothing is recorded", ""]], "k": "no signal black record"},
{"id": "f3", "n": "WARNING Dropped Frames", "msg": 1, "p": [25], "do": [["The media is too slow for the data rate", "During recording: back up your recordings and format the media."], ["", "During playback: try playing it again."]], "k": "drops stutter"},
{"id": "f4", "n": "WARNING Media Low", "msg": 1, "p": [25], "do": [["10% of the media capacity is left", ""]], "k": "disk full space"},
{"id": "f5", "n": "WARNING Media Full", "msg": 1, "p": [25], "do": [["1% of the media capacity is left. Recording goes on until the media is full", ""], ["10% of the media capacity is left", "Change the media."]], "k": "disk space"},
{"id": "f6", "n": "WARNING Media Unformatted", "msg": 1, "p": [25], "do": [["The media was never formatted, or its file system is not recognized", "Format it in the unit. This erases the media."]], "k": "disk card"},
{"id": "f7", "n": "WARNING Genlock Missing", "msg": 1, "p": [25], "do": [["Genlock is set to an input, but there is no signal on it", ""]], "k": "reference sync"},
{"id": "f8", "n": "Warning: Recording will end", "msg": 1, "p": [25], "do": [["The time set in Record Minutes Max ends in four minutes", ""]]},
{"id": "f9", "n": "Warning: Recording minutes max reached", "msg": 1, "p": [25], "do": [["The recording stopped because the set time is over", ""]], "k": "record stops"},
{"id": "f10", "n": "Warning: Recording failed", "msg": 1, "p": [25], "do": [["", "Read the message in the alarm. It says which fault it is."]]},
{"id": "f11", "n": "Warning: SMB Share Too Slow", "msg": 1, "p": [25], "do": [["The network share is too slow. A recording to it stops, and during playback picture and sound drift apart", ""]], "k": "nas network"},
{"id": "f12", "n": "Warning: SMB Share Destination Insecure", "msg": 1, "p": [25], "do": [["The share uses SMB version 1.0, which can expose names and passwords", "Use SMB 2.0 or later in the Recording Profiles menu."]], "k": "nas network"},
{"id": "f13", "n": "Warnings: SMB Storage Low, SMB Storage Full", "msg": 1, "p": [25], "do": [["The network share is 90% full", "Replace or format the media."]], "k": "nas network"},
{"id": "f14", "n": "An alarm stays on the display although the problem is solved", "p": [25], "do": [["Solved alarms are not cleared by themselves", "Hold the User Control Knob for two seconds to clear them."]], "k": "message warning"},
{"id": "f15", "n": "The STATUS button blinks", "p": [24], "do": [["An alarm is active", "Press STATUS to read it."]], "k": "light led"}]});
