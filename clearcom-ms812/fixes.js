/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["MS-812 Programmable Main Station manual (PDF)", "https://www.clearcom.com/DownloadCenter/manuals/Partyline/manual_pl_ms812.pdf", "1990 and 1991"]], "items": [
{"id": "f1", "n": "BUTTON INACTIVE", "msg": 1, "p": [46], "do": [["The button has no function at the moment", ""], ["The line driver module for that channel is not installed", ""], ["An ISO system is not connected, or the preset has nothing assigned", ""]], "k": "beep error"},
{"id": "f2", "n": "BUTTON LOCKED", "msg": 1, "p": [46], "do": [["The key is locked on or off in the programming", ""]], "k": "beep error"},
{"id": "f3", "n": "The button lights are weak or off", "p": [73], "do": [["", "Turn up the LAMP BRIGHTNESS trim."], ["Only one is weak", "Replace that lamp."]], "k": "dim led"},
{"id": "f4", "n": "You hear a beep when you press a button", "p": [73], "do": [["The button has no function yet", "Program it."], ["The line driver module for that button is missing", ""]], "k": "tone"},
{"id": "f5", "n": "There are no beeps in the headphones", "p": [73], "do": [["This is normal", ""], ["If the speaker gives no beep", "Check the BEEP TONE trim."]], "k": "tone"},
{"id": "f6", "n": "The speaker is silent or soft", "p": [73], "do": [["", "Check the SPEAKER ON button, the INTERCOM volume and the MUTE LEVEL trim."]], "k": "no sound"},
{"id": "f7", "n": "Your own voice is too soft in the headphones", "p": [73], "do": [["", "Check SIDETONE LEVEL."]], "k": "sidetone"},
{"id": "f8", "n": "The system feeds back when you talk", "p": [73], "do": [["The line is not terminated right", "Check the termination."], ["", "Adjust the NULL control of the line driver, with no local sidetone on."]], "k": "sidetone howl"},
{"id": "f9", "n": "Channels are soft or not equally loud", "p": [73], "do": [["The line is not terminated right", "Check the termination."]], "k": "volume level"},
{"id": "f10", "n": "You hear other channels", "p": [73], "do": [["The wiring of the system is wrong", "Check it."]], "k": "crosstalk"}]});
