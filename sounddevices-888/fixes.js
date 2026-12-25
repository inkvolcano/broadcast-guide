/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["888 User Guide (PDF)", "https://cdn.sounddevices.com/wp-content/uploads/2023/02/888-v9.20-User-Guide.pdf", "firmware 9.20, February 2023"]], "items": [
{"id": "f1", "n": "The ring of the power switch is red", "p": [6], "do": [["The power is almost empty and the unit will switch off soon", "Connect another power source or change the battery."]], "k": "led light battery"},
{"id": "f2", "n": "The ring of the power switch is yellow", "p": [6], "do": [["This is not a fault. Flashing: the unit is off and charges its L-mount batteries. Steady: the batteries are full", ""]], "k": "led light charging"},
{"id": "f3", "n": "The ring of the power switch is blue", "p": [6], "do": [["This is not a fault. Flashing: the unit is off and keeps the timecode. Steady: it is starting up", ""]], "k": "led light"},
{"id": "f4", "n": "The Menu button flashes red", "p": [6], "do": [["The headphone signal is clipping", "Lower the headphone level."]], "k": "led distortion"},
{"id": "f5", "n": "The ring LEDs keep flashing yellow after you choose a sync source", "p": [41], "do": [["The chosen sync source is not found", "Check the sync signal. Locking can take up to 30 seconds."]], "k": "wordclock ltc timecode"},
{"id": "f6", "n": "No Takes Found", "msg": 1, "p": [47], "do": [["The selected folder has no audio files, so no sound report is made", "Choose another folder."]]}]});
