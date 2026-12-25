/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["LV 5333 Instruction Manual", "https://www.leader.co.jp/uploads/2018/03/lv5333_e_2_18.pdf", "version 2.18, 244 pages"]], "items": [
{"id": "f1", "n": "NO_SIGNAL", "msg": 1, "p": [43], "do": [["There is no video signal at the input", "Check the cable, the source and the chosen input."]], "k": "no picture, SDI"},
{"id": "f2", "n": "FAN WORKING START SOON.", "msg": 1, "p": [43], "do": [["The inside has reached 40 °C", "Do nothing. The fan starts after one minute."]], "k": "temperature"},
{"id": "f3", "n": "POWER OFF START SOON.", "msg": 1, "p": [43], "do": [["The inside is too hot, 85 °C or more", "Stop now and let it cool down. It turns itself off after one minute."]], "k": "overheating"},
{"id": "f4", "n": "The message ends in \"stops.\"", "msg": 1, "p": [43], "do": [["The inside is hotter than 80 °C", "Give it more air. If it comes back in a normal room, contact Leader."]], "k": "overheating, temperature"},
{"id": "f5", "n": "FAN ALARM", "msg": 1, "p": [43], "do": [["The fan does not work", "Turn the instrument off and contact Leader."]], "k": "overheating"},
{"id": "f6", "n": "A USB stick is not recognized", "p": [37], "do": [["Not every stick works", "Restart the instrument and try another stick."]], "k": "USB memory, screenshot"},
{"id": "f7", "n": "BACKUP DATA LOST", "msg": 1, "p": [29], "do": [["The backup battery is empty, so the instrument starts with the default settings", "Have Leader replace the battery."]], "k": "settings lost"}]});
