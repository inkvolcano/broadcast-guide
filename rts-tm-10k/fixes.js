/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["TM-10K Gen 2 High Capacity Trunkmaster User Manual", "https://products.rtsintercoms.com/download/100643", "F.01U.401.756, March 2022"]], "items": [
{"id": "f1", "n": "There is no video on the monitor", "p": [11], "do": [["The monitor was connected after the start", "Connect it first, then turn the TM-10K on."]], "k": "black screen"},
{"id": "f2", "n": "You hear an alarm", "p": [11, 12], "do": [["A power supply has failed or has no power. Its light flashes red", "Check its power cord. Press the power light button to stop the sound."]], "k": "beep led psu"},
{"id": "f3", "n": "The light on the back flashes green", "p": [12], "do": [["The power supply has power, but the computer is off", "Turn it on."]], "k": "led"},
{"id": "f4", "n": "The update stops with a message", "p": [36], "do": [["There is more than one .tar.xz file on the USB stick", "Leave only one in the main folder."], ["The USB stick is encrypted. That is not supported", "Use another one."]], "k": "upgrade software usb"},
{"id": "f5", "n": "Names of other intercoms are missing", "p": [10], "do": [["The system gets more alphas than it can store", "Receive alphas from fewer intercoms."]], "k": "labels"},
{"id": "f6", "n": "The firmware can't be installed", "p": [22], "do": [["There is no valid license file", "Install the license first."]], "k": "upgrade"}]});
