/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Blackmagic Video Assist manual (PDF)", "https://documents.blackmagicdesign.com/UserManuals/BlackmagicVideoAssistManual.pdf", "November 2025"]], "items": [
{"id": "f1", "n": "Temperature alert in the top bar", "msg": 1, "p": [16, 17], "do": [["The unit is warmer than about 46 °C", "Lower the brightness of the screen, or use auto dim, which does this by itself."]], "k": "overheat hot"},
{"id": "f2", "n": "Frames are dropped during recording", "p": [33], "do": [["The card is too slow for this format", "Use a faster card. With \"If Card Drops Frame\" you choose if the recording stops or you only get an alert."]], "k": "slow sd"},
{"id": "f3", "n": "Alert: no internal recording", "msg": 1, "p": [45], "do": [["The camera sends RAW over HDMI. Then the Video Assist does not record it inside", ""]], "k": "message"},
{"id": "f4", "n": "The SDI output option is off", "p": [45], "do": [["The frame rate can't be used for it, such as 50i or 59.94i", ""]], "k": "no output picture"}]});
