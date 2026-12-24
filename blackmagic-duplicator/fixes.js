/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Duplicator 4K manual (PDF)", "https://documents.blackmagicdesign.com/UserManuals/DuplicatorManual.pdf", "February 2019"]], "items": [
{"id": "f1", "n": "A card slot light flashes red quickly", "msg": 1, "p": [11], "do": [["Frames are dropped: the SD card is too slow", "Lower the data rate, or use a faster card."]], "k": "led indicator slow"},
{"id": "f2", "n": "A card slot light flashes red slowly", "msg": 1, "p": [11], "do": [["The card has less than 3 minutes left", ""]], "k": "led indicator full"},
{"id": "f3", "n": "A card slot light is yellow", "msg": 1, "p": [11], "do": [["The card is full, locked, not formatted, or bad", "Slide the lock switch to unlock."], ["", "Lower the data rate, format the card, or use another or faster card."]], "k": "led indicator write-protected"}]});
