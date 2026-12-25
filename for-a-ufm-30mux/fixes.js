/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["UFM-30MUX operation manual (PDF)", "https://www.for-a.com/download_file.php?id=26230&product_id=27851", "August 2013"]], "items": [
{"id": "f1", "n": "The front panel does nothing", "p": [35], "do": [["OPERATE/LOCK is on LOCK", "Set it to OPERATE."]], "k": "locked buttons"},
{"id": "f2", "n": "There is no video", "p": [35], "do": [["No SDI signal", "Check the SDI connection. The status then shows NO SIG or CRC ERR."], ["The format is not supported", "Use a supported format. The status then shows UNKNOWN."], ["The Format setting differs from the input", "Set SDI Lock to Auto, or set Format to that of the input."]], "k": "no picture"},
{"id": "f3", "n": "You can't map audio channels", "p": [35], "do": [["SDI BYPS is on Bypass", "Set it to Operate."], ["MIN DLY is ON", "Set it to OFF."], ["EMB THRU is on Through", "Set it to Embed."]], "k": "embed"},
{"id": "f4", "n": "You can't map audio per channel", "p": [35], "do": [["A channel in the group is not in sync", "Nothing to repair: the unit then maps the whole group. An \"a\" in the SDI Sync or AES Sync status shows such a channel."]], "k": "asynchronous"},
{"id": "f5", "n": "The sound is strange or noisy", "p": [35], "do": [["Asynchronous or non-PCM audio is assigned per channel", "Assign it per group."]], "k": "distorted"},
{"id": "f6", "n": "AES 7/8 does not come out", "p": [35], "do": [["The AES/LTC switch is on LTC", "Set it to AES."]], "k": "audio missing"},
{"id": "f7", "n": "The LTC time code does not come out", "p": [35], "do": [["The AES/LTC switch is on AES", "Set it to LTC."], ["LTC MUX is on Through", "Set it to MUX."]], "k": "timecode missing"},
{"id": "f8", "n": "OP ERR", "msg": 1, "p": [14], "do": [["The option board does not fit this unit", "Turn off the frame and take the option board out."]], "k": "error"}]});
