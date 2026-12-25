/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["LV5600 / LV7600 Instruction Manual", "https://www.leader.co.jp/uploads/2021/06/lv5600_lv7600_e_11_57.pdf", "May 2021, 775 pages"]], "items": [
{"id": "f1", "n": "FAN ALARM", "msg": 1, "p": [115], "do": [["The fan does not work", "Turn the instrument off and contact Leader."]], "k": "overheating"},
{"id": "f2", "n": "OVER HEAT", "msg": 1, "p": [115], "do": [["The inside is too hot", "Raise the fan speed. If that does not help, the instrument turns itself off. Then check the room and the air around it."]], "k": "temperature"},
{"id": "f3", "n": "ERROR", "msg": 1, "p": [115], "do": [["The input signal has an error", "Open the status display to see which one."]], "k": "SDI, CRC, gamut"},
{"id": "f4", "n": "The last memory feature is disabled.", "msg": 1, "p": [21], "do": [["The backup battery is empty, so your settings are not kept", "Have Leader replace the battery."]], "k": "settings lost"},
{"id": "f5", "n": "NO SIGNAL with a 6G or 12G signal", "msg": 1, "p": [38], "do": [["The signal has no Sync Bit Insertion", "Turn that on at the source."]], "k": "SDI, 4K, UHD"}]});
