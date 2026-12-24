/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Manual: FreeSpeak Edge for Eclipse HX, user guide (PDF)", "https://www.clearcom.com/DownloadCenter/manuals/FreeSpeakEdge_Eclipse_v4.1/FreeSpeakEdge_Eclipse_UserGuide-PUB-00281B.pdf", "21 May 2026"]], "items": [
{"id": "f1", "n": "The transceiver shows a red or amber light and has no audio", "msg": 1, "p": [20, 21], "do": [["The wireless region (WRR) in the intercom system differs from the fixed region of the transceiver", "Set the same region in EHX: Matrix, Configuration, Preferences, Wireless beltpacks. The monitoring screen of EHX shows the error."]], "k": "led no sound beltpack"},
{"id": "f2", "n": "Transceiver: both lights flash red", "msg": 1, "p": [82], "do": [["The software upgrade failed", ""]], "k": "led firmware"},
{"id": "f3", "n": "Transceiver: light 1 flashes red fast", "msg": 1, "p": [82], "do": [["The transceiver is too hot", ""]], "k": "led overheat"},
{"id": "f4", "n": "Transceiver: light 1 flashes light blue fast", "msg": 1, "p": [82], "do": [["The transceiver is too cold", ""]], "k": "led"},
{"id": "f5", "n": "Transceiver: light 2 flashes red fast", "msg": 1, "p": [82], "do": [["Hardware fault", ""]], "k": "led"},
{"id": "f6", "n": "Transceiver: light 2 gives a double red flash", "msg": 1, "p": [82], "do": [["Radar was detected in the radio channel", ""]], "k": "led dfs"},
{"id": "f7", "n": "Transceiver: light 1 flashes white", "msg": 1, "p": [81], "do": [["There is no connection with the Eclipse matrix. At start-up this can take up to 2 minutes", ""]], "k": "led offline"},
{"id": "f8", "n": "The transceiver must go back to its default settings", "p": [83], "do": [["", "Hold the Mode button for at least 12 seconds until the light turns red. It can take up to 5 minutes. The IP addresses go back to DHCP and stored diagnostics are deleted."]], "k": "reset"}]});
