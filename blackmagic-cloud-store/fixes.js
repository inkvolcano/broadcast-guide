/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Blackmagic Cloud Store operation manual (PDF)", "https://documents.blackmagicdesign.com/UserManuals/CloudStoreManual.pdf", "September 2026"]], "items": [
{"id": "f1", "n": "No Internet", "msg": 1, "p": [26], "do": [["", "Check that your internet connection works."]], "k": "sync cloud offline"},
{"id": "f2", "n": "You have been logged out of your online folder", "msg": 1, "p": [26], "do": [["The online folder was connected for a long time and was disconnected", "Log in again with the cloud sync settings in Blackmagic Cloud Store Setup."]], "k": "dropbox google drive sync"},
{"id": "f3", "n": "Cannot connect to online server", "msg": 1, "p": [26], "do": [["A problem with the internet connection", "Check the connection and the network settings."]], "k": "sync"},
{"id": "f4", "n": "Invalid online login information", "msg": 1, "p": [26], "do": [["The login of your online account was changed", "Log in again with Blackmagic Cloud Store Setup."]], "k": "password"},
{"id": "f5", "n": "Disk is full", "msg": 1, "p": [26], "do": [["The internal storage is full", "Delete files."]], "k": "space"},
{"id": "f6", "n": "Storage is full", "msg": 1, "p": [26], "do": [["The online account is full", "Delete files in it."]], "k": "space cloud"},
{"id": "f7", "n": "Cannot find online sync folder", "msg": 1, "p": [26], "do": [["The sync folder was deleted or renamed", ""]]},
{"id": "f8", "n": "Set to read only", "msg": 1, "p": [26], "do": [["The cloud store is in read only mode", "Turn it off in the setup utility."]], "k": "can't write save"},
{"id": "f9", "n": "Disk Error: Unable to connect to drive in USB-C DISK 1", "msg": 1, "p": [26], "do": [["The USB disk is not formatted as exFAT or HFS", "Format the disk."]]},
{"id": "f10", "n": "No Local Drive Attached", "msg": 1, "p": [26], "do": [["There is no USB drive in the Blackmagic Cloud Pod", "Connect a drive."]]},
{"id": "f11", "n": "Disk Failure: Replace disk", "msg": 1, "p": [26], "do": [["An internal disk has failed. The message names the disk", "Replace that disk."]], "k": "raid broken"},
{"id": "f12", "n": "Disk Requires Format", "msg": 1, "p": [26], "do": [["A disk was replaced in the Cloud Store Mini", "Format it with Blackmagic Cloud Store Setup."]], "k": "raid"},
{"id": "f13", "n": "Disk Requires Rebuild", "msg": 1, "p": [26], "do": [["A disk was replaced in the Cloud Store", "Rebuild the disk array with Blackmagic Cloud Store Setup."]], "k": "raid"}]});
