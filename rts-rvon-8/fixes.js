/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["RVON-8 User Manual", "https://products.rtsintercoms.com/download/98288", "9350-7756-000 revision T, February 2009"]], "items": [
{"id": "f1", "n": "You forgot the Telnet user name or password", "p": [11], "do": [["", "Reset them with the DIP switch on this page."]], "k": "login"},
{"id": "f2", "n": "The flash program is damaged", "p": [11], "do": [["", "Close DIP switch 7. The card then runs the boot download program that is sent with it."]], "k": "firmware corrupt start"},
{"id": "f3", "n": "There are gaps in the sound", "p": [13], "do": [["Packets get lost", "Use a smaller packet size for shorter gaps. It needs more bandwidth."]], "k": "network dropouts"}]});
