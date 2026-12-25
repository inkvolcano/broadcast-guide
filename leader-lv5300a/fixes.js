/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["LV5300A, LV5350 and LV7300 Instruction Manual by Leader (openings of the LV5600, p. 59)", "https://www.leader.co.jp/uploads/2023/11/lv5300a_5350_7300_e.pdf", ""]], "items": [
{"id": "f1", "n": "FAN ALARM", "msg": 1, "p": [97], "do": [["The fan does not work", "Turn the instrument off and contact Leader."]], "k": "overheating"},
{"id": "f2", "n": "OVER HEAT", "msg": 1, "p": [97], "do": [["The inside is too hot", "Raise the fan speed. If that does not help, the instrument turns itself off. Then check the room and the air around it."]], "k": "temperature"},
{"id": "f3", "n": "ERROR", "msg": 1, "p": [97], "do": [["The input signal has an error", "Open the status display to see which one."]], "k": "SDI, CRC, gamut"},
{"id": "f4", "n": "A USB stick is not recognized", "p": [82], "do": [["Not every stick works", "Restart the instrument and try another stick."]], "k": "USB memory, screenshot"},
{"id": "f5", "n": "The last memory feature is disabled.", "msg": 1, "p": [22], "do": [["The backup battery is empty, so your settings are not kept", "Have Leader replace the battery."]], "k": "settings lost"},
{"id": "f6", "n": "NO SIGNAL with a 6G or 12G signal", "msg": 1, "p": [34], "do": [["The signal has no Sync Bit Insertion", "Turn that on at the source."]], "k": "SDI, 4K, UHD"}]});
