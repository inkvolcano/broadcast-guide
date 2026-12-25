/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["UIO-256 User Manual", "https://products.rtsintercoms.com/download/98343", "9330-7499-000 revision F, February 2005"]], "items": [
{"id": "f1", "n": "The UIO-256 stops working", "p": [9], "do": [["", "Press the reset switch on the front panel."]], "k": "freeze hang"},
{"id": "f2", "n": "There is no power", "p": [9], "do": [["The fuse may have blown", "Take out the power cord and replace the fuse in the power module on the back."]], "k": "dead"},
{"id": "f3", "n": "The GPI outputs follow the inputs", "p": [5], "do": [["DIP switch SW1-1 is closed: that is the diagnostics mode", "Set it to OPEN."]], "k": "relay"},
{"id": "f4", "n": "The UIO-256 can't communicate with the intercom", "p": [5], "do": [["", "Set SW1-2 by the firmware: closed (Multi-Drop) for 9.2.1 or newer, open (Token Ring) for older. SW1-8 must be closed."]], "k": "dip switch"}]});
