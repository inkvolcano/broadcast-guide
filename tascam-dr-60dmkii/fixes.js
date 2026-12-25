/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["DR-60DMKII Reference Manual (PDF)", "https://tascam.com/wp-content/uploads/downloads/products/old/864/e_dr-60dmk2_rm_va.pdf", "Version A"]], "items": [
{"id": "f1", "n": "The unit does not switch on", "p": [84], "do": [["The batteries are empty or in wrong", "Check them."], ["The HOLD switch is on", "Slide it off."]], "k": "no power dead"},
{"id": "f2", "n": "The unit switches itself off", "p": [84], "do": [["Automatic power saving is on (30 minutes)", "Set it to OFF."]], "k": "power"},
{"id": "f3", "n": "The card is not recognized", "p": [84], "do": [["", "Push the card in completely."]], "k": "sd microsd"},
{"id": "f4", "n": "No sound", "p": [84], "do": [["The volume is too low", "Turn it up, also on the monitoring system."]], "k": "audio silent"},
{"id": "f5", "n": "The recording is too soft or distorted", "p": [85], "do": [["", "Check the input level."]], "k": "quiet low clip"},
{"id": "f6", "n": "The input level is low", "p": [85], "do": [["", "Turn up the input level, and check the output level of the connected device."]], "k": "quiet"},
{"id": "f7", "n": "The files don't appear on the computer", "p": [85], "do": [["", "Connect the USB port directly, without a hub."], ["", "Stop the recording."]], "k": "usb pc"},
{"id": "f8", "n": "You can't erase a file", "p": [85], "do": [["The file is write-protected (read-only)", "Remove the protection."]], "k": "delete"},
{"id": "f9", "n": "The unit does not react", "p": [84], "do": [["The HOLD switch is on", "Slide it off."], ["The unit is connected to a computer by USB", "Disconnect it."]], "k": "frozen hang stuck"},
{"id": "f10", "n": "Device Error, File Error, Player Error, Writing Failed, Can't Save Data, Not Continued or System Err", "msg": 1, "p": [83], "do": [["", "Switch the unit off and on."], ["It doesn't switch off", "Take out the batteries, and disconnect the power adapter and the USB cable."], ["It comes back often", "Contact your dealer or TASCAM support."]], "k": "sys rom err system error"},
{"id": "f11", "n": "WAV files do not play", "p": [84], "do": [["The unit does not support the sampling frequency", "Check the file."], ["The HOLD switch is on", "Slide it off."]], "k": "playback"},
{"id": "f12", "n": "Recording does not work", "p": [84], "do": [["The input settings or the connection are wrong", "Check them."], ["The input level is too low", "Turn it up."], ["The card is full, or has the largest number of files", "Delete files."]], "k": "can't record"},
{"id": "f13", "n": "The recording is distorted", "p": [85], "do": [["The input level is too high", "Turn it down."]], "k": "clipping"},
{"id": "f14", "n": "The playback sounds strange", "p": [85], "do": [["The playback equalizer or the level align function is on", "Turn it off."]], "k": "unnatural"}]});
