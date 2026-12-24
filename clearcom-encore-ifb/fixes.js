/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Manual: Clear-Com IFB system manual (PDF)", "https://www.clearcom.com/DownloadCenter/manuals/Encore/Clear-Com_IFB_System_Manual.pdf", "399G165 Rev. A, 26 February 2016"]], "items": [
{"id": "f1", "n": "A button does not light or is too dim", "p": [20], "do": [["There is no power or too little", "Check the power supply of the PIC-4744. Increase the power, or use fewer stations per cable."]], "k": "power"},
{"id": "f2", "n": "A button does not light amber at any station", "p": [20], "do": [["The IFB line is overloaded or has a short circuit", "Find and replace the faulty module, or repair the cable."]]},
{"id": "f3", "n": "A button stays amber after you release it", "p": [20], "do": [["The IFB line is not terminated", "Check the connections to the PIC-4744."]]},
{"id": "f4", "n": "An AX-704 gives no cue", "p": [20], "do": [["The MA-704 does not work, or the extension bus is loose", "Connect the MA-704 to a PIC-4744 and check the bus to the AX-704."]], "k": "audio"},
{"id": "f5", "n": "The program sound hums or buzzes", "p": [20], "do": [["The source is not balanced", "Connect one of the inputs to common for a single-ended source."]], "k": "noise"},
{"id": "f6", "n": "The interrupt is always on", "p": [20], "do": [["Pins 2 and 3 of that module are shorted", "Find and repair the cable."]]}]});
