/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["OMI Technical Manual", "https://products.rtsintercoms.com/download/99056", "F.01U.261.047 revision 05, March 2015"]], "items": [
{"id": "f1", "n": "The connection light is red", "p": [13], "do": [["The OMNEO connection is set up, but not connected", "Check the device at the other end and the network."]], "k": "led channel"},
{"id": "f2", "n": "The connection light is off", "p": [13], "do": [["The OMNEO connection is not set up", "Configure it."]], "k": "led channel"},
{"id": "f3", "n": "Light 17 is red", "p": [14], "do": [["There is an error in the back card, or it is missing", "Check the back card."]], "k": "led error"},
{"id": "f4", "n": "Light 19 is red", "p": [77], "do": [["The IP address is not in sync", ""]], "k": "led network"},
{"id": "f5", "n": "The OMI does not work, and you look for the cause", "p": [78], "do": [["", "Look at red lights 0 to 8 on page 0. They show which step of the start the card is in."], ["", "The light of the normal state blinks when the card works."]], "k": "led diagnostics boot"},
{"id": "f6", "n": "Devices in one subnet do not work together", "p": [21], "do": [["There may be more than 128 OMNEO devices in it", "Use more subnets."]], "k": "network limit"}]});
