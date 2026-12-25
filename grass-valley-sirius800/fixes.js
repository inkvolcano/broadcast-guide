/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Sirius 800 User Manual", "https://cdn-docs.av-iq.com/other/Sirius_800_User%20Manual.pdf", "Snell, Issue 5 Rev 2, 2014"]], "items": [
{"id": "f1", "n": "The Fault Present indicator on the door screen is red", "p": [65], "do": [["A crosspoint has a fault now", "Look at which card has failed and replace it."]], "k": "error alarm"},
{"id": "f2", "n": "The Fail Found indicator is red but Fault Present is green", "p": [65], "do": [["There was a fault that is gone now", ""]], "k": "error history"},
{"id": "f3", "n": "A crosspoint card is shown in yellow", "p": [68], "do": [["This crosspoint card has failed. The router moves the route to the redundant card, or only warns you, as set in Workbench", "Replace the card."]], "k": "error"},
{"id": "f4", "n": "The router is no longer redundant after a repair", "p": [150], "do": [["The routes still run through the redundant crosspoint", "Move them back to the main one yourself."]], "k": "backup"}]});
