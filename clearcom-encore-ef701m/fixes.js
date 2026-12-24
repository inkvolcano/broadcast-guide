/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Manual: EF-701M interface instruction manual (PDF)", "https://www.clearcom.com/DownloadCenter/manuals/Encore/Clear-Com_EF-701M_Manual.pdf", "2007, part 810363Z, Rev. 1"]], "items": [
{"id": "f1", "n": "Squealing feedback, too high levels, or the call signal stays on", "p": [40], "do": [["The PL channel is not terminated", "Set the termination switches: one termination per channel."]], "k": "howl, audio"},
{"id": "f2", "n": "The level is low even after adjusting", "p": [40], "do": [["The PL channel is terminated more than once", "Check the termination switches."]], "k": "audio"},
{"id": "f3", "n": "You hear echo or a hollow sound", "p": [40], "do": [["The nulls are not right, or the network adds delay", "Adjust the null on the units, and on the stations and beltpacks."]], "k": "audio"},
{"id": "f4", "n": "The levels don't match between both ends", "p": [41], "do": [["", "Start with all levels at nominal, on the modems too. Check the Clear-Com/RTS jumper."]], "k": "audio"},
{"id": "f5", "n": "The level controls seem to work backwards", "p": [41], "do": [["The DB-15 is wired wrong", "Correct the wiring."]]},
{"id": "f6", "n": "The Data LED is off although both units are connected", "p": [42], "do": [["The wiring or the line has a fault", "Check the wiring from the DB-15 to the modem."], ["The baud rate or mode differs", "Set both EF-701M units the same. Matrix Direct Mode does not work between two EF-701M units."]]},
{"id": "f7", "n": "The Data LED blinks fast", "p": [42], "do": [["The modem at the far end has probably lost power", "Check the power of the modem."]]},
{"id": "f8", "n": "The call signal stays on at one end", "p": [43], "do": [["There is a problem in the local PL, or the DB-15 at the other end is wired wrong", "Check both."]]},
{"id": "f9", "n": "There is no sound and the green LED is off", "p": [44], "do": [["The EF-701M gets no power", "Both units must get power from their local PL system."]], "k": "power, audio"},
{"id": "f10", "n": "You can't get a good null", "p": [45], "do": [["The PL system is not stable, or there are too many EF-701M units on the channel", "Check the cables and termination, and remove units from the channel."]], "k": "echo"}]});
