/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["DR-05X Reference Manual (PDF)", "https://tascam.com/wp-content/uploads/downloads/products/tascam/dr-05x/e_dr-05x_rm_vf.pdf", "0223.MA-2806F"]], "items": [
{"id": "f1", "n": "File Protected", "msg": 1, "p": [59], "do": [["The file is read-only and can't be erased", ""]], "k": "delete"},
{"id": "f2", "n": "No Card", "msg": 1, "p": [59], "do": [["There is no card in the unit", "Insert a card."]], "k": "sd microsd"},
{"id": "f3", "n": "No PB File", "msg": 1, "p": [59], "do": [["There is no file that can be played, or the file is damaged", ""]], "k": "playback"},
{"id": "f4", "n": "No MUSIC File", "msg": 1, "p": [59], "do": [["There is no playback file, so you can't divide or overdub", ""]]},
{"id": "f5", "n": "Cannot overdub! See REC setting", "msg": 1, "p": [59], "do": [["You can't make an MP3 while overdubbing a 96 kHz WAV file", "Set the recording format to WAV."]]},
{"id": "f6", "n": "Current File MP3", "msg": 1, "p": [59], "do": [["MP3 files can't be divided", ""]]},
{"id": "f7", "n": "Device Error, File Error, Player Error, Writing Failed, Can't Save Data, Not Continued or System Err", "msg": 1, "p": [59], "do": [["", "Switch the unit off and on."], ["It doesn't switch off", "Take out the batteries, and disconnect the power adapter and the USB cable."], ["It comes back often", "Contact your dealer or TASCAM support."]], "k": "sys rom err system error"},
{"id": "f8", "n": "The unit does not switch on", "p": [60], "do": [["The batteries are empty or in wrong", "Check them."], ["The HOLD switch is on", "Slide it off."]], "k": "no power dead"},
{"id": "f9", "n": "The unit switches itself off", "p": [60], "do": [["Automatic power saving is on (30 minutes)", "Set it to OFF."]], "k": "power"},
{"id": "f10", "n": "The card is not recognized", "p": [60], "do": [["", "Push the card in completely."]], "k": "sd microsd"},
{"id": "f11", "n": "No sound", "p": [60], "do": [["The volume is too low", "Turn it up, also on the monitoring system."], ["The speaker is off, or headphones are connected; the speaker is also silent while recording and overdubbing", "Check the speaker setting and unplug the headphones."]], "k": "audio silent"},
{"id": "f12", "n": "You can't record", "p": [60], "do": [["The REC light blinks: the unit is only in standby", "Press record again until it stays lit."], ["", "Check the space left on the card."]], "k": "recording"},
{"id": "f13", "n": "The recording is too soft or distorted", "p": [60], "do": [["", "Check the input level."]], "k": "quiet low clip"},
{"id": "f14", "n": "The computer does not recognize the unit", "p": [60], "do": [["", "Choose the USB function in the menu of the unit."], ["The USB cable is for charging only", "Use a cable that carries data."], ["", "Don't use a USB hub, and check that your operating system is supported."]], "k": "usb pc mac"},
{"id": "f15", "n": "The sound skips or is noisy as a USB audio interface", "p": [60], "do": [["You use Windows", "Set the performance options to \"Adjust for best performance\" and the power options to \"High performance\"."], ["", "Use TASCAM's ASIO driver."]], "k": "clicks dropouts pc"},
{"id": "f16", "n": "The menu is in the wrong language", "p": [60], "do": [["", "Switch the unit off, then press the power (HOME) button while you hold MENU; the language menu opens."]], "k": "reset"}]});
